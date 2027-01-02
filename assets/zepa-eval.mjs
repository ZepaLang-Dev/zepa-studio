// zepa-eval.mjs — Zepa Studio subset-preview evaluator.
//
// IMPORTANT (honesty rule): this is NOT the Zepa compiler and there is no
// WASM build of Zepa in V1. It is a small, dependency-free interpreter for a
// documented subset of Zepa, written so the browser playground can run
// beginner examples. Syntax outside the subset fails with a line-numbered
// error instead of pretending to succeed. Important code must always be
// checked with the real Zepa compiler.
//
// Supported subset (syntax verified against the live Zepa docs/examples):
//   - comments:            # ...
//   - variables:           let name = "Zepa"
//                          let scores: list<number> = [80, 45, 90]
//                          (type annotations are parsed but NOT checked)
//   - reassignment:        count = count + 1   (variable must already exist)
//   - output:              say "Hello, " + name      (no parentheses needed)
//   - functions:           fn add(a: number, b: number) -> number:
//                              return a + b
//                          (recursion and closures work; depth is capped)
//   - conditionals:        if score >= 80: ... else: ...   (nested if/else;
//                          `elif` is NOT supported in this subset preview
//                          and errors clearly; it works in the real
//                          Zepa/WASM evaluator)
//   - loops:               for person in people: ...   (list, or string chars)
//                          while count < 3: ...        (break / continue work)
//   - literals:            numbers, "strings" / 'strings', true, false,
//                          lists [1, 2, 3], maps {"alice": 90}
//   - indexing:            items[0], scores["alice"]
//   - operators:           + - * / %  == != < <= > >=  and or not
//                          (+ concatenates two strings; string + number errors)
//   - builtins:            len, append (returns a NEW list), join, json,
//                          type, assert, contains, keys
//                          (no other builtins; e.g. str() is undefined here)
//
// Deliberate subset limits (all error with a 1-based line number):
//   - class / import / try / match / etc. are unsupported in this preview
//   - one statement per line; list/map literals must fit on one line
//   - conditions (if / while / assert / and / or / not) must be booleans
//   - block scope: a `let` inside if/for/while is not visible after the block
//   - caps: 100000 total loop iterations, 500 nested calls, 10000 say lines
//
// How `say` formats values (pinned by tests):
//   - strings: raw text            say "hi"        -> hi
//   - numbers: plain, no ".0"      say 10 / 2      -> 5
//                                  say 10 / 4      -> 2.5
//              (non-integers are rounded to 12 significant digits, so
//               0.1 + 0.2 prints 0.3 and 1 / 3 prints 0.333333333333)
//   - booleans: true / false
//   - lists:   JSON-like, strings double-quoted   [80, 45, 90], ["a", "b"]
//   - maps:    JSON-like                          {"alice": 90}
//   - a function value cannot be printed; a call with no return value
//     cannot be used as a value (both are line-numbered errors)
//
// API:
//   runZepa(source) -> { output: string[],
//                        error: null | { line: number, message: string } }
//   Parse errors run nothing (output is []). Runtime errors keep the output
//   lines printed before the error.

export const LIMITS = Object.freeze({
  maxLoopIterations: 100000,
  maxCallDepth: 500,
  maxOutputLines: 10000,
});

const NO_VALUE = Symbol("zepa-no-value");

class ZepaError extends Error {
  constructor(line, message) {
    super(message);
    this.line = line;
  }
}
class ReturnSignal {
  constructor(value) { this.value = value; }
}
class BreakSignal {}
class ContinueSignal {}

function fail(line, message) {
  throw new ZepaError(line, message);
}
function unsupported(line, what) {
  fail(line, `${what} is not supported in this preview`);
}

// ---------------------------------------------------------------------------
// Values
// ---------------------------------------------------------------------------

function typeName(value) {
  if (value === NO_VALUE) return "no value";
  if (typeof value === "number") return "number";
  if (typeof value === "string") return "string";
  if (typeof value === "boolean") return "boolean";
  if (Array.isArray(value)) return "list";
  if (value instanceof Map) return "map";
  if (value && value.__zepaFunction) return "function";
  return "unknown";
}

function formatNumber(n) {
  if (Object.is(n, -0)) return "0";
  if (Number.isInteger(n)) return String(n);
  return String(parseFloat(n.toPrecision(12)));
}

// Top-level formatting for `say`. Nested strings (inside list/map) are quoted.
function formatValue(value, line, nested = false) {
  switch (typeName(value)) {
    case "string": return nested ? JSON.stringify(value) : value;
    case "number": return formatNumber(value);
    case "boolean": return value ? "true" : "false";
    case "list":
      return "[" + value.map((v) => formatValue(v, line, true)).join(", ") + "]";
    case "map": {
      const parts = [];
      for (const [k, v] of value) {
        const key = typeof k === "string" ? JSON.stringify(k) : formatNumber(k);
        parts.push(`${key}: ${formatValue(v, line, true)}`);
      }
      return "{" + parts.join(", ") + "}";
    }
    case "function":
      fail(line, "cannot print a function value in this preview");
      break;
    default:
      fail(line, "this expression does not produce a value");
  }
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => deepEqual(v, b[i]));
  }
  if (a instanceof Map && b instanceof Map) {
    if (a.size !== b.size) return false;
    for (const [k, v] of a) {
      if (!b.has(k) || !deepEqual(v, b.get(k))) return false;
    }
    return true;
  }
  return false;
}

function toJsonValue(value, line) {
  switch (typeName(value)) {
    case "string":
    case "number":
    case "boolean":
      return value;
    case "list":
      return value.map((v) => toJsonValue(v, line));
    case "map": {
      const obj = {};
      for (const [k, v] of value) obj[String(k)] = toJsonValue(v, line);
      return obj;
    }
    default:
      fail(line, `json() cannot convert a ${typeName(value)} in this preview`);
  }
}

function requireValue(value, line) {
  if (value === NO_VALUE) {
    fail(line, "this expression does not produce a value (did the function forget to return?)");
  }
  return value;
}

function requireBoolean(value, line, where) {
  requireValue(value, line);
  if (typeof value !== "boolean") {
    fail(line, `${where} needs true or false, but got a ${typeName(value)}`);
  }
  return value;
}

// ---------------------------------------------------------------------------
// Lexer (per line: this subset is one statement per line)
// ---------------------------------------------------------------------------

const KEYWORDS = new Set([
  "let", "say", "fn", "if", "else", "for", "in", "while",
  "return", "break", "continue", "true", "false", "and", "or", "not",
]);

// Statement-start words from the wider language / other languages that this
// preview deliberately does not implement. They get a clear message instead
// of a confusing parse error.
const UNSUPPORTED_STATEMENTS = new Set([
  "class", "import", "try", "except", "catch", "finally", "elif", "match",
  "switch", "case", "struct", "enum", "interface", "trait", "impl", "use",
  "from", "export", "async", "await", "throw", "raise", "new", "do",
  "repeat", "until", "var", "const", "pub", "private", "public", "static",
  "extends", "implements", "pass", "with", "yield", "defer", "go", "spawn",
  "module", "namespace", "when", "unless", "foreach",
]);

function stripComment(raw) {
  let quote = null;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "#") {
      return raw.slice(0, i);
    }
  }
  return raw;
}

function indentOf(text) {
  let col = 0;
  for (const ch of text) {
    if (ch === " ") col += 1;
    else if (ch === "\t") col += 4 - (col % 4);
    else break;
  }
  return col;
}

const ESCAPES = { n: "\n", t: "\t", r: "\r", "\\": "\\", '"': '"', "'": "'", "0": "\0" };
const IDENT_START = /^[\p{L}_]/u;
const IDENT_RE = /^[\p{L}_][\p{L}\p{N}_]*/u;
const NUMBER_RE = /^\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/;

function tokenize(text, line) {
  const tokens = [];
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === " " || ch === "\t") { i++; continue; }

    if (ch === '"' || ch === "'") {
      let value = "";
      let j = i + 1;
      let closed = false;
      while (j < text.length) {
        const c = text[j];
        if (c === "\\") {
          const esc = text[j + 1];
          if (esc === undefined || !(esc in ESCAPES)) {
            fail(line, `unknown escape sequence \\${esc ?? ""} in string`);
          }
          value += ESCAPES[esc];
          j += 2;
        } else if (c === ch) {
          closed = true;
          j++;
          break;
        } else {
          value += c;
          j++;
        }
      }
      if (!closed) fail(line, "unterminated string (missing closing quote)");
      tokens.push({ type: "str", value });
      i = j;
      continue;
    }

    if (ch >= "0" && ch <= "9") {
      const m = NUMBER_RE.exec(text.slice(i));
      const after = text[i + m[0].length];
      if (after !== undefined && (IDENT_START.test(after) || after === ".")) {
        fail(line, `malformed number near '${text.slice(i, i + m[0].length + 1)}'`);
      }
      tokens.push({ type: "num", value: Number(m[0]) });
      i += m[0].length;
      continue;
    }

    const two = text.slice(i, i + 2);
    if (["==", "!=", "<=", ">=", "->"].includes(two)) {
      tokens.push({ type: "op", value: two });
      i += 2;
      continue;
    }
    if (two === "**") unsupported(line, "the '**' operator");
    if (two === "//") unsupported(line, "the '//' operator (comments start with #)");
    if (["+=", "-=", "*=", "/=", "%="].includes(two)) {
      unsupported(line, `the '${two}' operator (write x = x + 1 instead)`);
    }
    if (two === "&&") unsupported(line, "the '&&' operator (use 'and')");
    if (two === "||") unsupported(line, "the '||' operator (use 'or')");

    if ("+-*/%<>=!".includes(ch)) {
      if (ch === "!") unsupported(line, "the '!' operator (use 'not')");
      tokens.push({ type: "op", value: ch });
      i++;
      continue;
    }
    if ("()[]{},:;.".includes(ch)) {
      tokens.push({ type: "punct", value: ch });
      i++;
      continue;
    }

    const ident = IDENT_RE.exec(text.slice(i));
    if (ident) {
      tokens.push({ type: "ident", value: ident[0] });
      i += ident[0].length;
      continue;
    }

    fail(line, `unexpected character '${ch}'`);
  }
  return tokens;
}

// ---------------------------------------------------------------------------
// Parser
// ---------------------------------------------------------------------------

class LineParser {
  constructor(tokens, line) {
    this.tokens = tokens;
    this.pos = 0;
    this.line = line;
  }
  peek(offset = 0) { return this.tokens[this.pos + offset] ?? null; }
  next() { return this.tokens[this.pos++] ?? null; }
  atEnd() { return this.pos >= this.tokens.length; }
  isOp(v) { const t = this.peek(); return t && t.type === "op" && t.value === v; }
  isPunct(v) { const t = this.peek(); return t && t.type === "punct" && t.value === v; }
  isIdent(v) { const t = this.peek(); return t && t.type === "ident" && t.value === v; }

  describe(t) {
    if (!t) return "end of line";
    return `'${t.value}'`;
  }
  expectPunct(v, context) {
    if (!this.isPunct(v)) {
      fail(this.line, `expected '${v}' ${context}, but found ${this.describe(this.peek())}`);
    }
    this.next();
  }
  expectEnd(context = "after this statement") {
    if (this.atEnd()) return;
    const t = this.peek();
    if (t.type === "punct" && t.value === ";") {
      unsupported(this.line, "semicolons (one statement per line in this preview)");
    }
    if (t.type === "op" && t.value === "=") {
      unsupported(this.line, "assigning to an index or expression (only name = value works here)");
    }
    fail(this.line, `unexpected ${this.describe(t)} ${context}`);
  }
  expectName(context) {
    const t = this.next();
    if (!t || t.type !== "ident" || KEYWORDS.has(t.value)) {
      fail(this.line, `expected a name ${context}, but found ${this.describe(t)}`);
    }
    if (UNSUPPORTED_STATEMENTS.has(t.value)) unsupported(this.line, `'${t.value}'`);
    return t.value;
  }

  // Type annotations are parsed (so real Zepa signatures are accepted) but
  // not checked: this preview does not enforce types.
  parseTypeAnnotation() {
    const t = this.next();
    if (!t || t.type !== "ident") {
      fail(this.line, `expected a type name, but found ${this.describe(t)}`);
    }
    if (this.isOp("<")) {
      this.next();
      for (;;) {
        this.parseTypeAnnotation();
        if (this.isPunct(",")) { this.next(); continue; }
        break;
      }
      if (!this.isOp(">")) {
        fail(this.line, `expected '>' to close the type annotation, but found ${this.describe(this.peek())}`);
      }
      this.next();
    }
  }

  parseExpression() { return this.parseOr(); }

  parseOr() {
    let left = this.parseAnd();
    while (this.isIdent("or")) {
      this.next();
      left = { kind: "binary", op: "or", left, right: this.parseAnd(), line: this.line };
    }
    return left;
  }
  parseAnd() {
    let left = this.parseNot();
    while (this.isIdent("and")) {
      this.next();
      left = { kind: "binary", op: "and", left, right: this.parseNot(), line: this.line };
    }
    return left;
  }
  parseNot() {
    if (this.isIdent("not")) {
      this.next();
      return { kind: "unary", op: "not", operand: this.parseNot(), line: this.line };
    }
    return this.parseComparison();
  }
  parseComparison() {
    const left = this.parseAdditive();
    const t = this.peek();
    if (t && t.type === "op" && ["==", "!=", "<", "<=", ">", ">="].includes(t.value)) {
      this.next();
      const right = this.parseAdditive();
      const t2 = this.peek();
      if (t2 && t2.type === "op" && ["==", "!=", "<", "<=", ">", ">="].includes(t2.value)) {
        unsupported(this.line, "chained comparisons like a < b < c");
      }
      return { kind: "binary", op: t.value, left, right, line: this.line };
    }
    return left;
  }
  parseAdditive() {
    let left = this.parseMultiplicative();
    while (this.isOp("+") || this.isOp("-")) {
      const op = this.next().value;
      left = { kind: "binary", op, left, right: this.parseMultiplicative(), line: this.line };
    }
    return left;
  }
  parseMultiplicative() {
    let left = this.parseUnary();
    while (this.isOp("*") || this.isOp("/") || this.isOp("%")) {
      const op = this.next().value;
      left = { kind: "binary", op, left, right: this.parseUnary(), line: this.line };
    }
    return left;
  }
  parseUnary() {
    if (this.isOp("-")) {
      this.next();
      return { kind: "unary", op: "-", operand: this.parseUnary(), line: this.line };
    }
    return this.parsePostfix();
  }
  parsePostfix() {
    let expr = this.parsePrimary();
    for (;;) {
      if (this.isPunct("[")) {
        this.next();
        const index = this.parseExpression();
        if (this.isPunct(":")) unsupported(this.line, "slices like items[0:2]");
        this.expectPunct("]", "to close the index");
        expr = { kind: "index", target: expr, index, line: this.line };
      } else if (this.isPunct("(")) {
        this.next();
        const args = [];
        if (!this.isPunct(")")) {
          for (;;) {
            args.push(this.parseExpression());
            if (this.isPunct(",")) { this.next(); continue; }
            break;
          }
        }
        this.expectPunct(")", "to close the call arguments");
        expr = { kind: "call", callee: expr, args, line: this.line };
      } else if (this.isPunct(".")) {
        unsupported(this.line, "member access with '.' (like value.method())");
      } else {
        return expr;
      }
    }
  }
  parsePrimary() {
    const t = this.next();
    if (!t) fail(this.line, "expected a value, but the line ended");
    if (t.type === "num") return { kind: "literal", value: t.value, line: this.line };
    if (t.type === "str") return { kind: "literal", value: t.value, line: this.line };
    if (t.type === "ident") {
      if (t.value === "true") return { kind: "literal", value: true, line: this.line };
      if (t.value === "false") return { kind: "literal", value: false, line: this.line };
      if (KEYWORDS.has(t.value)) fail(this.line, `unexpected keyword '${t.value}'`);
      if (UNSUPPORTED_STATEMENTS.has(t.value)) unsupported(this.line, `'${t.value}'`);
      return { kind: "name", name: t.value, line: this.line };
    }
    if (t.type === "punct" && t.value === "(") {
      const inner = this.parseExpression();
      this.expectPunct(")", "to close the parentheses");
      return inner;
    }
    if (t.type === "punct" && t.value === "[") {
      const items = [];
      if (!this.isPunct("]")) {
        for (;;) {
          items.push(this.parseExpression());
          if (this.isPunct(",")) {
            this.next();
            if (this.isPunct("]")) break;
            continue;
          }
          break;
        }
      }
      this.expectPunct("]", "to close the list (lists must fit on one line in this preview)");
      return { kind: "list", items, line: this.line };
    }
    if (t.type === "punct" && t.value === "{") {
      const entries = [];
      if (!this.isPunct("}")) {
        for (;;) {
          const keyTok = this.next();
          if (!keyTok || (keyTok.type !== "str" && keyTok.type !== "num")) {
            fail(this.line, `map keys must be strings like {"alice": 90}, but found ${this.describe(keyTok)}`);
          }
          this.expectPunct(":", "after the map key");
          entries.push({ key: keyTok.value, value: this.parseExpression() });
          if (this.isPunct(",")) {
            this.next();
            if (this.isPunct("}")) break;
            continue;
          }
          break;
        }
      }
      this.expectPunct("}", "to close the map (maps must fit on one line in this preview)");
      return { kind: "map", entries, line: this.line };
    }
    fail(this.line, `unexpected ${this.describe(t)}`);
  }
}

class ProgramParser {
  constructor(source) {
    this.lines = [];
    const rawLines = source.split(/\r\n|\r|\n/);
    rawLines.forEach((raw, i) => {
      const noComment = stripComment(raw);
      const text = noComment.trim();
      if (text === "") return;
      this.lines.push({
        line: i + 1,
        indent: indentOf(noComment),
        tokens: tokenize(text, i + 1),
      });
    });
    this.pos = 0;
    this.fnDepth = 0;
    this.loopDepth = 0;
  }

  parseProgram() {
    if (this.lines.length === 0) return [];
    if (this.lines[0].indent !== 0) {
      fail(this.lines[0].line, "unexpected indentation at the start of the program");
    }
    const stmts = this.parseBlock(0);
    if (this.pos < this.lines.length) {
      fail(this.lines[this.pos].line, "unexpected indentation");
    }
    return stmts;
  }

  // Parse statements at exactly `blockIndent` (null = first child line sets it).
  parseBlock(blockIndent, parentIndent = -1) {
    const stmts = [];
    while (this.pos < this.lines.length) {
      const current = this.lines[this.pos];
      if (blockIndent === null) {
        if (current.indent <= parentIndent) break;
        blockIndent = current.indent;
      }
      if (current.indent < blockIndent) break;
      if (current.indent > blockIndent) {
        fail(current.line, "unexpected indentation (check the spaces at the start of this line)");
      }
      const first = current.tokens[0];
      if (first && first.type === "ident" && first.value === "else") {
        fail(current.line, "'else' without a matching 'if'");
      }
      stmts.push(this.parseStatement(current));
    }
    return stmts;
  }

  parseChildBlock(parentIndent, headerLine, headerWhat) {
    const next = this.lines[this.pos];
    if (!next || next.indent <= parentIndent) {
      fail(headerLine, `expected an indented block after '${headerWhat}'`);
    }
    return this.parseBlock(null, parentIndent);
  }

  parseStatement(current) {
    this.pos++; // consume the statement's own line; children follow
    const p = new LineParser(current.tokens, current.line);
    const line = current.line;
    const first = p.peek();

    if (first && first.type === "ident") {
      const word = first.value;
      if (UNSUPPORTED_STATEMENTS.has(word)) unsupported(line, `'${word}'`);

      if (word === "let") {
        p.next();
        const name = p.expectName("after 'let'");
        if (p.isPunct(":")) { p.next(); p.parseTypeAnnotation(); }
        if (!p.isOp("=")) {
          fail(line, `expected '=' after 'let ${name}', but found ${p.describe(p.peek())}`);
        }
        p.next();
        const value = p.parseExpression();
        p.expectEnd();
        return { kind: "let", name, value, line };
      }

      if (word === "say") {
        p.next();
        if (p.atEnd()) fail(line, "'say' needs a value, like: say \"Hello\"");
        const value = p.parseExpression();
        p.expectEnd();
        return { kind: "say", value, line };
      }

      if (word === "return") {
        if (this.fnDepth === 0) fail(line, "'return' can only be used inside a function");
        p.next();
        const value = p.atEnd() ? null : p.parseExpression();
        p.expectEnd();
        return { kind: "return", value, line };
      }

      if (word === "break" || word === "continue") {
        if (this.loopDepth === 0) fail(line, `'${word}' can only be used inside a loop`);
        p.next();
        p.expectEnd();
        return { kind: word, line };
      }

      if (word === "if" || word === "while") {
        p.next();
        const condition = p.parseExpression();
        p.expectPunct(":", `after the '${word}' condition`);
        p.expectEnd(`after ':' (put the '${word}' body on the next indented lines)`);
        let body;
        if (word === "while") {
          this.loopDepth++;
          try { body = this.parseChildBlock(current.indent, line, "while ...:"); }
          finally { this.loopDepth--; }
          return { kind: "while", condition, body, line };
        }
        body = this.parseChildBlock(current.indent, line, "if ...:");
        let elseBody = null;
        const next = this.lines[this.pos];
        if (next && next.indent === current.indent &&
            next.tokens[0] && next.tokens[0].type === "ident" &&
            next.tokens[0].value === "else") {
          this.pos++;
          const ep = new LineParser(next.tokens, next.line);
          ep.next(); // else
          if (ep.isIdent("if")) {
            unsupported(next.line, "'else if' (nest an 'if' inside the 'else' block instead)");
          }
          ep.expectPunct(":", "after 'else'");
          ep.expectEnd("after 'else:'");
          elseBody = this.parseChildBlock(current.indent, next.line, "else:");
        }
        return { kind: "if", condition, body, elseBody, line };
      }

      if (word === "for") {
        p.next();
        const name = p.expectName("after 'for'");
        if (!p.isIdent("in")) {
          fail(line, `expected 'in' after 'for ${name}', but found ${p.describe(p.peek())}`);
        }
        p.next();
        const iterable = p.parseExpression();
        p.expectPunct(":", "after the 'for' list");
        p.expectEnd("after ':' (put the loop body on the next indented lines)");
        this.loopDepth++;
        let body;
        try { body = this.parseChildBlock(current.indent, line, "for ...:"); }
        finally { this.loopDepth--; }
        return { kind: "for", name, iterable, body, line };
      }

      if (word === "fn") {
        p.next();
        const name = p.expectName("after 'fn'");
        p.expectPunct("(", `after 'fn ${name}'`);
        const params = [];
        if (!p.isPunct(")")) {
          for (;;) {
            const paramName = p.expectName("for a parameter");
            if (params.includes(paramName)) {
              fail(line, `duplicate parameter name '${paramName}'`);
            }
            params.push(paramName);
            if (p.isPunct(":")) { p.next(); p.parseTypeAnnotation(); }
            if (p.isOp("=")) unsupported(line, "default parameter values");
            if (p.isPunct(",")) { p.next(); continue; }
            break;
          }
        }
        p.expectPunct(")", "after the parameters");
        if (p.isOp("->")) { p.next(); p.parseTypeAnnotation(); }
        p.expectPunct(":", `after 'fn ${name}(...)'`);
        p.expectEnd("after ':' (put the function body on the next indented lines)");
        const savedLoopDepth = this.loopDepth;
        this.fnDepth++;
        this.loopDepth = 0;
        let body;
        try { body = this.parseChildBlock(current.indent, line, `fn ${name}(...):`); }
        finally { this.fnDepth--; this.loopDepth = savedLoopDepth; }
        return { kind: "fn", name, params, body, line };
      }

      // Assignment: name = expression  (single '=', not '==')
      const second = p.peek(1);
      if (!KEYWORDS.has(word) && second && second.type === "op" && second.value === "=") {
        p.next();
        p.next();
        const value = p.parseExpression();
        p.expectEnd();
        return { kind: "assign", name: word, value, line };
      }
    }

    // Expression statement (usually a function call, e.g. assert(...)).
    const expr = p.parseExpression();
    p.expectEnd();
    return { kind: "expr", expr, line };
  }
}

// ---------------------------------------------------------------------------
// Interpreter
// ---------------------------------------------------------------------------

class Env {
  constructor(parent = null) {
    this.vars = new Map();
    this.parent = parent;
  }
  lookup(name, line) {
    for (let env = this; env; env = env.parent) {
      if (env.vars.has(name)) return env.vars.get(name);
    }
    fail(line, `undefined variable '${name}'`);
  }
  assign(name, value, line) {
    for (let env = this; env; env = env.parent) {
      if (env.vars.has(name)) { env.vars.set(name, value); return; }
    }
    fail(line, `undefined variable '${name}' (declare it first with: let ${name} = ...)`);
  }
  define(name, value) { this.vars.set(name, value); }
}

function makeBuiltin(name, minArgs, maxArgs, impl) {
  return { __zepaFunction: true, builtin: true, name, minArgs, maxArgs, impl };
}

function builtinEnv() {
  const env = new Env();
  const def = (name, min, max, impl) => env.define(name, makeBuiltin(name, min, max, impl));

  def("len", 1, 1, ([v], line) => {
    requireValue(v, line);
    if (typeof v === "string") return [...v].length;
    if (Array.isArray(v)) return v.length;
    if (v instanceof Map) return v.size;
    fail(line, `len() needs a string, list or map, but got a ${typeName(v)}`);
  });

  def("append", 2, 2, ([list, v], line) => {
    requireValue(list, line);
    requireValue(v, line);
    if (!Array.isArray(list)) {
      fail(line, `append() needs a list as its first argument, but got a ${typeName(list)}`);
    }
    return [...list, v]; // returns a NEW list; the original is unchanged
  });

  def("join", 2, 2, ([list, sep], line) => {
    requireValue(list, line);
    requireValue(sep, line);
    if (!Array.isArray(list)) {
      fail(line, `join() needs a list as its first argument, but got a ${typeName(list)}`);
    }
    if (typeof sep !== "string") {
      fail(line, `join() needs a string separator, but got a ${typeName(sep)}`);
    }
    return list.map((item) => {
      requireValue(item, line);
      if (typeof item === "string" || typeof item === "number" || typeof item === "boolean") {
        return formatValue(item, line);
      }
      fail(line, `join() can only join strings, numbers and booleans, but found a ${typeName(item)}`);
    }).join(sep);
  });

  def("json", 1, 1, ([v], line) => {
    requireValue(v, line);
    return JSON.stringify(toJsonValue(v, line));
  });

  def("type", 1, 1, ([v], line) => {
    requireValue(v, line);
    return typeName(v);
  });

  def("assert", 1, 2, ([cond, msg], line) => {
    requireBoolean(cond, line, "assert()");
    if (msg !== undefined && typeof msg !== "string") {
      fail(line, `assert() message must be a string, but got a ${typeName(msg)}`);
    }
    if (!cond) fail(line, msg ?? "assertion failed");
    return NO_VALUE;
  });

  def("contains", 2, 2, ([container, item], line) => {
    requireValue(container, line);
    requireValue(item, line);
    if (Array.isArray(container)) return container.some((v) => deepEqual(v, item));
    if (typeof container === "string") {
      if (typeof item !== "string") {
        fail(line, `contains() on a string needs a string to look for, but got a ${typeName(item)}`);
      }
      return container.includes(item);
    }
    if (container instanceof Map) return container.has(item);
    fail(line, `contains() needs a list, string or map, but got a ${typeName(container)}`);
  });

  def("keys", 1, 1, ([v], line) => {
    requireValue(v, line);
    if (!(v instanceof Map)) {
      fail(line, `keys() needs a map, but got a ${typeName(v)}`);
    }
    return [...v.keys()];
  });

  return env;
}

class Interpreter {
  constructor() {
    this.output = [];
    this.loopIterations = 0;
    this.callDepth = 0;
  }

  countIteration(line) {
    this.loopIterations++;
    if (this.loopIterations > LIMITS.maxLoopIterations) {
      fail(line, `loop limit reached (${LIMITS.maxLoopIterations} iterations in this preview) — check for an endless loop`);
    }
  }

  execBlock(stmts, env) {
    for (const stmt of stmts) this.exec(stmt, env);
  }

  exec(stmt, env) {
    switch (stmt.kind) {
      case "let": {
        const value = requireValue(this.eval(stmt.value, env), stmt.line);
        env.define(stmt.name, value);
        return;
      }
      case "assign": {
        const value = requireValue(this.eval(stmt.value, env), stmt.line);
        env.assign(stmt.name, value, stmt.line);
        return;
      }
      case "say": {
        const value = requireValue(this.eval(stmt.value, env), stmt.line);
        if (this.output.length >= LIMITS.maxOutputLines) {
          fail(stmt.line, `output limit reached (${LIMITS.maxOutputLines} lines in this preview)`);
        }
        this.output.push(formatValue(value, stmt.line));
        return;
      }
      case "expr":
        this.eval(stmt.expr, env);
        return;
      case "return":
        throw new ReturnSignal(
          stmt.value ? requireValue(this.eval(stmt.value, env), stmt.line) : NO_VALUE,
        );
      case "break":
        throw new BreakSignal();
      case "continue":
        throw new ContinueSignal();
      case "fn":
        env.define(stmt.name, {
          __zepaFunction: true,
          builtin: false,
          name: stmt.name,
          params: stmt.params,
          body: stmt.body,
          closure: env,
        });
        return;
      case "if": {
        const cond = requireBoolean(this.eval(stmt.condition, env), stmt.line, "an 'if' condition");
        if (cond) this.execBlock(stmt.body, new Env(env));
        else if (stmt.elseBody) this.execBlock(stmt.elseBody, new Env(env));
        return;
      }
      case "while": {
        for (;;) {
          const cond = requireBoolean(this.eval(stmt.condition, env), stmt.line, "a 'while' condition");
          if (!cond) return;
          this.countIteration(stmt.line);
          try {
            this.execBlock(stmt.body, new Env(env));
          } catch (e) {
            if (e instanceof BreakSignal) return;
            if (e instanceof ContinueSignal) continue;
            throw e;
          }
        }
      }
      case "for": {
        const iterable = requireValue(this.eval(stmt.iterable, env), stmt.line);
        let items;
        if (Array.isArray(iterable)) items = iterable;
        else if (typeof iterable === "string") items = [...iterable];
        else if (iterable instanceof Map) {
          fail(stmt.line, "a 'for' loop cannot walk a map directly in this preview (use: for key in keys(myMap):)");
        } else {
          fail(stmt.line, `a 'for' loop needs a list, but got a ${typeName(iterable)}`);
        }
        for (const item of items) {
          this.countIteration(stmt.line);
          const child = new Env(env);
          child.define(stmt.name, item);
          try {
            this.execBlock(stmt.body, child);
          } catch (e) {
            if (e instanceof BreakSignal) return;
            if (e instanceof ContinueSignal) continue;
            throw e;
          }
        }
        return;
      }
      default:
        fail(stmt.line, `internal preview error: unknown statement '${stmt.kind}'`);
    }
  }

  eval(node, env) {
    switch (node.kind) {
      case "literal":
        return node.value;
      case "name":
        return env.lookup(node.name, node.line);
      case "list":
        return node.items.map((item) => requireValue(this.eval(item, env), node.line));
      case "map": {
        const map = new Map();
        for (const entry of node.entries) {
          map.set(entry.key, requireValue(this.eval(entry.value, env), node.line));
        }
        return map;
      }
      case "index": {
        const target = requireValue(this.eval(node.target, env), node.line);
        const index = requireValue(this.eval(node.index, env), node.line);
        if (Array.isArray(target) || typeof target === "string") {
          const items = Array.isArray(target) ? target : [...target];
          if (typeof index !== "number" || !Number.isInteger(index)) {
            fail(node.line, `a ${typeName(target)} index must be a whole number, but got a ${typeName(index)}`);
          }
          if (index < 0 || index >= items.length) {
            fail(node.line, `index ${index} is out of range (this ${typeName(target)} has ${items.length} item${items.length === 1 ? "" : "s"})`);
          }
          return items[index];
        }
        if (target instanceof Map) {
          if (!target.has(index)) {
            fail(node.line, `key ${typeof index === "string" ? JSON.stringify(index) : formatValue(index, node.line)} is not in this map`);
          }
          return target.get(index);
        }
        fail(node.line, `cannot index a ${typeName(target)} with [ ]`);
        break;
      }
      case "unary": {
        const value = requireValue(this.eval(node.operand, env), node.line);
        if (node.op === "not") {
          return !requireBoolean(value, node.line, "'not'");
        }
        if (typeof value !== "number") {
          fail(node.line, `cannot use '-' before a ${typeName(value)}`);
        }
        return -value;
      }
      case "binary":
        return this.evalBinary(node, env);
      case "call":
        return this.evalCall(node, env);
      default:
        fail(node.line, `internal preview error: unknown expression '${node.kind}'`);
    }
  }

  evalBinary(node, env) {
    const { op, line } = node;
    if (op === "and" || op === "or") {
      const left = requireBoolean(
        requireValue(this.eval(node.left, env), line), line, `'${op}'`,
      );
      if (op === "and" && !left) return false; // short-circuit
      if (op === "or" && left) return true;    // short-circuit
      return requireBoolean(
        requireValue(this.eval(node.right, env), line), line, `'${op}'`,
      );
    }

    const left = requireValue(this.eval(node.left, env), line);
    const right = requireValue(this.eval(node.right, env), line);

    if (op === "==") return deepEqual(left, right);
    if (op === "!=") return !deepEqual(left, right);

    if (["<", "<=", ">", ">="].includes(op)) {
      const bothNumbers = typeof left === "number" && typeof right === "number";
      const bothStrings = typeof left === "string" && typeof right === "string";
      if (!bothNumbers && !bothStrings) {
        fail(line, `cannot compare a ${typeName(left)} with a ${typeName(right)} using '${op}'`);
      }
      if (op === "<") return left < right;
      if (op === "<=") return left <= right;
      if (op === ">") return left > right;
      return left >= right;
    }

    if (op === "+" && typeof left === "string" && typeof right === "string") {
      return left + right;
    }
    if (typeof left !== "number" || typeof right !== "number") {
      const hint = op === "+" && (typeof left === "string" || typeof right === "string")
        ? " (only string + string joins text in this preview)"
        : "";
      fail(line, `cannot use '${op}' with a ${typeName(left)} and a ${typeName(right)}${hint}`);
    }
    let result;
    if (op === "+") result = left + right;
    else if (op === "-") result = left - right;
    else if (op === "*") result = left * right;
    else if (op === "/") {
      if (right === 0) fail(line, "division by zero");
      result = left / right;
    } else if (op === "%") {
      if (right === 0) fail(line, "division by zero (modulo by zero)");
      result = left % right;
    }
    if (!Number.isFinite(result)) {
      fail(line, "the result is too large for a number in this preview");
    }
    return result;
  }

  evalCall(node, env) {
    const callee = requireValue(this.eval(node.callee, env), node.line);
    if (!callee || !callee.__zepaFunction) {
      const name = node.callee.kind === "name" ? `'${node.callee.name}'` : "this value";
      fail(node.line, `${name} is not a function, so it cannot be called`);
    }
    const args = node.args.map((arg) => requireValue(this.eval(arg, env), node.line));

    if (callee.builtin) {
      if (args.length < callee.minArgs || args.length > callee.maxArgs) {
        const wanted = callee.minArgs === callee.maxArgs
          ? `${callee.minArgs}`
          : `${callee.minArgs} to ${callee.maxArgs}`;
        fail(node.line, `${callee.name}() needs ${wanted} argument${callee.maxArgs === 1 ? "" : "s"}, but got ${args.length}`);
      }
      return callee.impl(args, node.line);
    }

    if (args.length !== callee.params.length) {
      fail(node.line, `${callee.name}() needs ${callee.params.length} argument${callee.params.length === 1 ? "" : "s"}, but got ${args.length}`);
    }
    if (this.callDepth >= LIMITS.maxCallDepth) {
      fail(node.line, `call limit reached (${LIMITS.maxCallDepth} nested calls in this preview) — check for endless recursion`);
    }
    const callEnv = new Env(callee.closure);
    callee.params.forEach((param, i) => callEnv.define(param, args[i]));
    this.callDepth++;
    try {
      this.execBlock(callee.body, callEnv);
    } catch (e) {
      if (e instanceof ReturnSignal) return e.value;
      throw e;
    } finally {
      this.callDepth--;
    }
    return NO_VALUE;
  }
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export function runZepa(source) {
  if (typeof source !== "string") {
    throw new TypeError("runZepa(source) needs a string");
  }
  const interp = new Interpreter();
  try {
    const program = new ProgramParser(source).parseProgram();
    interp.execBlock(program, builtinEnv());
    return { output: interp.output, error: null };
  } catch (e) {
    if (e instanceof ZepaError) {
      return { output: interp.output, error: { line: e.line, message: e.message } };
    }
    if (e instanceof RangeError) {
      return {
        output: interp.output,
        error: { line: 1, message: "the code is nested too deeply for this preview" },
      };
    }
    return {
      output: interp.output,
      error: { line: 1, message: `internal preview error: ${e && e.message ? e.message : e}` },
    };
  }
}

// Parse-only syntax check for as-you-type feedback in Studio. This NEVER
// executes the program: it tokenizes/parses with the subset-preview parser
// and reports the first syntax error, if any. It is a preview check only —
// code outside the subset (class/import/try/...) is reported here even
// though the real Zepa compiler / WASM engine may accept it, so callers
// must label it as a preview check, not a verdict on the code.
export function checkZepa(source) {
  if (typeof source !== "string") {
    throw new TypeError("checkZepa(source) needs a string");
  }
  try {
    new ProgramParser(source).parseProgram();
    return { error: null };
  } catch (e) {
    if (e instanceof ZepaError) {
      return { error: { line: e.line, message: e.message } };
    }
    if (e instanceof RangeError) {
      return {
        error: { line: 1, message: "the code is nested too deeply for this preview" },
      };
    }
    return {
      error: { line: 1, message: `internal preview error: ${e && e.message ? e.message : e}` },
    };
  }
}

// ---------------------------------------------------------------------------
// Examples (verified syntax only; expectedOutput is pinned by tests)
// ---------------------------------------------------------------------------

export const EXAMPLES = [
  {
    id: "hello",
    titleEn: "Hello",
    titleMm: "မင်္ဂလာပါ",
    descriptionEn: "Say hello and join text with +.",
    descriptionMm: "နှုတ်ဆက်ပြီး + ဖြင့် စာသားဆက်ပါ။",
    source: `# Say hello with Zepa
let name = "Zepa"
say "မင်္ဂလာပါ"
say "Hello, " + name
say "Welcome to Zepa Studio"`,
    expectedOutput: ["မင်္ဂလာပါ", "Hello, Zepa", "Welcome to Zepa Studio"],
  },
  {
    id: "variables",
    titleEn: "Variables & arithmetic",
    titleMm: "ကိန်းရှင်နှင့် တွက်ချက်မှု",
    descriptionEn: "Store numbers in variables and do arithmetic.",
    descriptionMm: "ကိန်းရှင်ထဲ ဂဏန်းသိမ်းပြီး တွက်ချက်ပါ။",
    source: `# Variables can hold numbers
let width: number = 8
let height = 5
let area = width * height
say area
say width + height
say 20 / 5
say 17 % 5
let count = 1
count = count + 1
say count`,
    expectedOutput: ["40", "13", "4", "2", "2"],
  },
  {
    id: "functions",
    titleEn: "Functions",
    titleMm: "ဖန်ရှင်များ",
    descriptionEn: "Define reusable functions, including recursion.",
    descriptionMm: "ပြန်သုံးနိုင်သော function များ၊ recursion အပါအဝင်။",
    source: `# Functions group code you can reuse
fn greet(name):
    return "Hello, " + name

fn add(a: number, b: number) -> number:
    return a + b

fn factorial(n):
    if n <= 1:
        return 1
    else:
        return n * factorial(n - 1)

say greet("Mya")
say add(7, 8)
say factorial(5)`,
    expectedOutput: ["Hello, Mya", "15", "120"],
  },
  {
    id: "if-else",
    titleEn: "If / else",
    titleMm: "if / else အခြေအနေ",
    descriptionEn: "Choose a result with if / else.",
    descriptionMm: "if / else ဖြင့် ရလဒ်ရွေးပါ။",
    source: `# Choose a grade from a score
fn grade(score):
    if score >= 80:
        return "A"
    else:
        if score >= 50:
            return "B"
        else:
            return "C"

say grade(90)
say grade(65)
say grade(30)`,
    expectedOutput: ["A", "B", "C"],
  },
  {
    id: "loops",
    titleEn: "Loops",
    titleMm: "Loop ထပ်လုပ်ခြင်း",
    descriptionEn: "Repeat work with for and while.",
    descriptionMm: "for နှင့် while ဖြင့် ထပ်လုပ်ပါ။",
    source: `# Repeat work with for and while
let people = ["Mya", "Aung", "Su"]
for person in people:
    say "Hello, " + person

let count = 0
while count < 3:
    say count
    count = count + 1`,
    expectedOutput: ["Hello, Mya", "Hello, Aung", "Hello, Su", "0", "1", "2"],
  },
  {
    id: "list-map",
    titleEn: "Lists & maps",
    titleMm: "List နှင့် Map",
    descriptionEn: "Lists keep order; maps keep names.",
    descriptionMm: "List က အစဉ်ထိန်းပြီး Map က အမည်ထိန်းသည်။",
    source: `# Lists keep order, maps keep names
let scores: list<number> = [80, 45, 90]
say len(scores)
say scores[0]
let more = append(scores, 100)
say more
say scores
let names = ["Mya", "Aung", "Su"]
say join(names, ", ")
let marks = {"alice": 90, "bob": 75}
say marks["alice"]
say type(marks)
say len(keys(marks))
say contains(keys(marks), "alice")
say json(marks)`,
    expectedOutput: [
      "3",
      "80",
      "[80, 45, 90, 100]",
      "[80, 45, 90]",
      "Mya, Aung, Su",
      "90",
      "map",
      "2",
      "true",
      '{"alice":90,"bob":75}',
    ],
  },
  {
    id: "strings",
    titleEn: "Strings",
    titleMm: "စာသားများ",
    descriptionEn: "Join words, measure text and search inside it.",
    descriptionMm: "စကားလုံးဆက်ခြင်း၊ စာသားအရှည်တိုင်းခြင်းနှင့် ရှာဖွေခြင်း။",
    source: `# Text with join and contains
let words = ["Zepa", "is", "fun"]
say join(words, " ")
say len("Zepa")
say contains("Zepa Studio", "Studio")
say contains(words, "fun")`,
    expectedOutput: ["Zepa is fun", "4", "true", "true"],
  },
  {
    id: "map-iteration",
    titleEn: "Walking a map",
    titleMm: "Map ကို လှည့်ကြည့်ခြင်း",
    descriptionEn: "Visit every key in a map and total the values.",
    descriptionMm: "Map ထဲက key တိုင်းကို လှည့်ပြီး တန်ဖိုးပေါင်းပါ။",
    source: `# Walk a map with keys
let marks = {"alice": 90, "bob": 75}
let total = 0
for name in keys(marks):
    say name
    total = total + marks[name]
say total`,
    expectedOutput: ["alice", "bob", "165"],
  },
  {
    id: "safe-divide",
    titleEn: "Handling bad input",
    titleMm: "မှားယွင်းသော input ကိုင်တွယ်ခြင်း",
    descriptionEn: "Check before you divide, so bad input gets a clear answer.",
    descriptionMm: "မစားမီ စစ်ဆေးပါ၊ မှားသော input က ရှင်းလင်းသော အဖြေရမည်။",
    source: `# Check before you divide
fn safe_divide(a, b):
    if b == 0:
        return "cannot divide by zero"
    else:
        return a / b

say safe_divide(20, 4)
say safe_divide(20, 0)`,
    expectedOutput: ["5", "cannot divide by zero"],
  },
  {
    id: "recursion",
    titleEn: "Recursion (Fibonacci)",
    titleMm: "Recursion (Fibonacci)",
    descriptionEn: "A function that calls itself to build the Fibonacci numbers.",
    descriptionMm: "Fibonacci ဂဏန်းများ တည်ဆောက်ရန် ကိုယ်တိုင်ပြန်ခေါ်သော function။",
    source: `# Recursion: a function calling itself
fn fib(n):
    if n < 2:
        return n
    else:
        return fib(n - 1) + fib(n - 2)

say fib(10)
say fib(15)`,
    expectedOutput: ["55", "610"],
  },
  {
    id: "sorting",
    titleEn: "Sorting a list",
    titleMm: "List စီခြင်း",
    descriptionEn: "Sort numbers by picking the smallest each time.",
    descriptionMm: "အသေးဆုံးကို တစ်ခါချင်း ရွေးပြီး ဂဏန်းစီပါ။",
    source: `# Sort by picking the smallest each time
let nums = [5, 2, 8, 1, 9, 3]
let sorted = []
while len(nums) > 0:
    let smallest = nums[0]
    for n in nums:
        if n < smallest:
            smallest = n
    sorted = append(sorted, smallest)
    let rest = []
    let skipped = false
    for n in nums:
        if n == smallest and not skipped:
            skipped = true
        else:
            rest = append(rest, n)
    nums = rest
say sorted`,
    expectedOutput: ["[1, 2, 3, 5, 8, 9]"],
  },
  {
    id: "json",
    titleEn: "JSON",
    titleMm: "JSON",
    descriptionEn: "Turn Zepa values into JSON text.",
    descriptionMm: "Zepa တန်ဖိုးများကို JSON စာသားအဖြစ် ပြောင်းပါ။",
    source: `# JSON from a list and a small map
let tags = ["web", "mobile", "ai"]
say json(tags)
let user = {"name": "Mya"}
say json(user)
say len(tags)`,
    expectedOutput: ['["web","mobile","ai"]', '{"name":"Mya"}', "3"],
  },
  {
    id: "cart-total",
    titleEn: "Adding up a cart",
    titleMm: "ဈေးခြင်းတောင်း ပေါင်းခြင်း",
    descriptionEn: "Total a cart, count the items, and find the biggest price and the average.",
    descriptionMm: "ခြင်းတောင်းစုစုပေါင်း၊ ပစ္စည်းအရေအတွက်၊ အကြီးဆုံးဈေးနှင့် ပျမ်းမျှကို ရှာပါ။",
    source: `# Add up a shopping cart
let prices = [1200, 800, 2500, 500]
let total = 0
let biggest = 0
for price in prices:
    total = total + price
    if price > biggest:
        biggest = price
say total
say len(prices)
say biggest
say total / len(prices)`,
    expectedOutput: ["5000", "4", "2500", "1250"],
  },
  {
    id: "nested-data",
    titleEn: "Nested data",
    titleMm: "List ထဲက Map များ",
    descriptionEn: "A list of student maps: read the names and total the scores.",
    descriptionMm: "ကျောင်းသား map များပါသော list မှ အမည်ဖတ်ပြီး အမှတ်ပေါင်းပါ။",
    source: `# Students are maps inside a list
let students = [{"name": "Mya", "score": 90}, {"name": "Aung", "score": 75}, {"name": "Su", "score": 85}]
let total = 0
for student in students:
    say student["name"]
    total = total + student["score"]
say total
say students[0]["score"]
say len(students)`,
    expectedOutput: ["Mya", "Aung", "Su", "250", "90", "3"],
  },
  {
    id: "building-text",
    titleEn: "Building text",
    titleMm: "စာသား တည်ဆောက်ခြင်း",
    descriptionEn: "Grow a row of stars and join words into a line.",
    descriptionMm: "ကြယ်တန်းကို တစ်ဆင့်ချင်း တိုးပြီး စကားလုံးများကို စာကြောင်းအဖြစ် ဆက်ပါ။",
    source: `# Build a row of stars, one step at a time
let row = ""
let size = 1
while size <= 4:
    row = row + "*"
    say row
    size = size + 1
let words = ["Zepa", "Studio", "rocks"]
say join(words, " - ")
say len(join(words, " "))`,
    expectedOutput: ["*", "**", "***", "****", "Zepa - Studio - rocks", "17"],
  },
  {
    id: "ticket-prices",
    titleEn: "Ticket prices",
    titleMm: "လက်မှတ်ဈေးနှုန်းများ",
    descriptionEn: "Pick a price by age, then apply a member discount.",
    descriptionMm: "အသက်အလိုက် ဈေးရွေးပြီး member လျှော့ဈေး ထည့်ပါ။",
    source: `# Ticket price by age
# Members save 500, except on child tickets
fn ticket(age, member):
    let price = 5000
    if age < 12:
        price = 2000
    else:
        if age >= 60:
            price = 3000
    if member and price > 2000:
        price = price - 500
    return price

say ticket(8, false)
say ticket(30, false)
say ticket(30, true)
say ticket(65, true)`,
    expectedOutput: ["2000", "5000", "4500", "2500"],
  },
  {
    id: "list-transform",
    titleEn: "Transforming a list",
    titleMm: "List ပြောင်းလဲခြင်း",
    descriptionEn: "Build a new list with the even numbers doubled.",
    descriptionMm: "စုံဂဏန်းများကို နှစ်ဆလုပ်ပြီး list အသစ် တည်ဆောက်ပါ။",
    source: `# Double the even numbers into a new list
let nums = [1, 2, 3, 4, 5, 6]
let doubled = []
for n in nums:
    if n % 2 == 0:
        doubled = append(doubled, n * 2)
say doubled
say nums
say len(doubled)`,
    expectedOutput: ["[4, 8, 12]", "[1, 2, 3, 4, 5, 6]", "3"],
  },
  {
    id: "counting-votes",
    titleEn: "Counting votes",
    titleMm: "မဲရေတွက်ခြင်း",
    descriptionEn: "Count how many votes each name in a map received.",
    descriptionMm: "Map ထဲက အမည်တစ်ခုချင်း မဲဘယ်နှစ်မဲ ရလဲ ရေတွက်ပါ။",
    source: `# Count votes for each name in the map
# Keys are listed in alphabetical order
let votes = ["Mya", "Aung", "Mya", "Su", "Mya", "Aung"]
let candidates = {"Aung": 0, "Mya": 0, "Su": 0}
for name in keys(candidates):
    let count = 0
    for vote in votes:
        if vote == name:
            count = count + 1
    say join([name, count], ": ")`,
    expectedOutput: ["Aung: 2", "Mya: 3", "Su: 1"],
  },
];
