// Tests for the Zepa Studio subset-preview evaluator (assets/zepa-eval.mjs).
// This preview is NOT the Zepa compiler: unsupported syntax must error with
// a line number, never fake success.
import test from "node:test";
import assert from "node:assert/strict";

import { runZepa, LIMITS } from "../assets/zepa-eval.mjs";

function ok(source) {
  const result = runZepa(source);
  assert.equal(result.error, null, JSON.stringify(result.error));
  return result.output;
}

function fails(source, line, messagePart) {
  const result = runZepa(source);
  assert.ok(result.error, `expected an error for: ${source}`);
  assert.equal(result.error.line, line, JSON.stringify(result.error));
  if (messagePart) {
    assert.match(result.error.message, messagePart);
  }
  return result;
}

test("say, comments and string concatenation", () => {
  assert.deepEqual(
    ok('# a comment\nlet name = "Zepa" # trailing comment\nsay "Hello, " + name\nsay \'single quotes\''),
    ["Hello, Zepa", "single quotes"],
  );
});

test("arithmetic, precedence and number formatting", () => {
  assert.deepEqual(
    ok("say 2 + 3 * 4\nsay (2 + 3) * 4\nsay 10 / 2\nsay 10 / 4\nsay 10 % 3\nsay 0.1 + 0.2\nsay -5 + 2"),
    ["14", "20", "5", "2.5", "1", "0.3", "-3"],
  );
});

test("comparisons and logic, with short-circuiting", () => {
  assert.deepEqual(
    ok([
      "say 3 > 2 and 2 >= 2",
      "say 3 < 2 or 1 == 1",
      "say not false",
      "say 1 != 2",
      // Short-circuit: the undefined name is never evaluated.
      "say false and missing",
      "say true or missing",
      'say "apple" < "banana"',
    ].join("\n")),
    ["true", "true", "true", "true", "false", "true", "true"],
  );
});

test("let with type annotation, and reassignment", () => {
  assert.deepEqual(
    ok("let scores: list<number> = [80, 45, 90]\nlet count = 0\ncount = count + 1\nsay count\nsay scores"),
    ["1", "[80, 45, 90]"],
  );
});

test("if / else takes both branches, including nested if", () => {
  const source = (score) => [
    `let score = ${score}`,
    "if score >= 80:",
    '    say "A"',
    "else:",
    "    if score >= 50:",
    '        say "B"',
    "    else:",
    '        say "C"',
  ].join("\n");
  assert.deepEqual(ok(source(90)), ["A"]);
  assert.deepEqual(ok(source(65)), ["B"]);
  assert.deepEqual(ok(source(30)), ["C"]);
});

test("for-in over a list and while with reassignment", () => {
  assert.deepEqual(
    ok([
      'let people = ["Mya", "Aung"]',
      "for person in people:",
      '    say "Hello, " + person',
      "let count = 0",
      "while count < 3:",
      "    say count",
      "    count = count + 1",
    ].join("\n")),
    ["Hello, Mya", "Hello, Aung", "0", "1", "2"],
  );
});

test("break and continue", () => {
  assert.deepEqual(
    ok([
      "let n = 0",
      "while true:",
      "    n = n + 1",
      "    if n == 2:",
      "        continue",
      "    if n > 3:",
      "        break",
      "    say n",
    ].join("\n")),
    ["1", "3"],
  );
});

test("functions: typed signature, return, recursion (factorial and fib)", () => {
  assert.deepEqual(
    ok([
      "fn add(a: number, b: number) -> number:",
      "    return a + b",
      "fn factorial(n):",
      "    if n <= 1:",
      "        return 1",
      "    else:",
      "        return n * factorial(n - 1)",
      "fn fib(n):",
      "    if n < 2:",
      "        return n",
      "    else:",
      "        return fib(n - 1) + fib(n - 2)",
      "say add(7, 8)",
      "say factorial(6)",
      "say fib(10)",
    ].join("\n")),
    ["15", "720", "55"],
  );
});

test("say with a call needs no parentheses around the whole value", () => {
  assert.deepEqual(
    ok('fn greet(name):\n    return "Hello, " + name\nsay greet("Mya")'),
    ["Hello, Mya"],
  );
});

test("list and map indexing, and say formatting of collections", () => {
  assert.deepEqual(
    ok([
      "let items = [10, 20, 30]",
      "say items[1]",
      'let scores = {"alice": 90, "bob": 75}',
      'say scores["alice"]',
      "say items",
      "say scores",
      'say ["a", true, 1.5]',
    ].join("\n")),
    ["20", "90", "[10, 20, 30]", '{"alice": 90, "bob": 75}', '["a", true, 1.5]'],
  );
});

test("builtins: len, append (new list), join, json, type, contains, keys, assert", () => {
  assert.deepEqual(
    ok([
      "let scores = [80, 45, 90]",
      "say len(scores)",
      'say len("Zepa")',
      "let more = append(scores, 100)",
      "say more",
      "say scores",
      'say join(["a", "b"], ", ")',
      'let marks = {"alice": 90}',
      "say json(marks)",
      "say type(marks)",
      "say type(scores)",
      'say type("hi")',
      "say type(42)",
      "say keys(marks)",
      'say contains(keys(marks), "alice")',
      'assert(len(scores) == 3, "three scores")',
      'say "done"',
    ].join("\n")),
    [
      "3", "4", "[80, 45, 90, 100]", "[80, 45, 90]", "a, b",
      '{"alice":90}', "map", "list", "string", "number",
      '["alice"]', "true", "done",
    ],
  );
});

test("unsupported syntax errors with its line number (class, import, elif, try)", () => {
  fails('say "hi"\nclass Person:\n    let name = "Mya"', 2, /not supported in this preview/);
  fails("import math", 1, /not supported in this preview/);
  fails(
    ["let score = 90", "if score >= 80:", '    say "A"', "elif score >= 50:", '    say "B"'].join("\n"),
    4,
    /not supported in this preview/,
  );
  fails("try:\n    say 1", 1, /not supported in this preview/);
  // A parse error runs nothing, even lines before it.
  assert.deepEqual(fails('say "before"\nclass Person:', 2).output, []);
});

test("undefined variable errors with its line; earlier output is kept", () => {
  const result = fails('say "first"\nsay missing', 2, /undefined variable 'missing'/);
  assert.deepEqual(result.output, ["first"]);
  fails("count = 1", 1, /undefined variable 'count'/);
  // str() is not a verified builtin, so it is simply undefined here.
  fails("say str(42)", 1, /undefined variable 'str'/);
});

test("division and modulo by zero error with line numbers", () => {
  fails("let x = 10\nsay x / 0", 2, /division by zero/);
  fails("say 10 % 0", 1, /division by zero/);
});

test("type errors are errors, not NaN or silent coercion", () => {
  fails('say "a" - 1', 1, /cannot use '-' with a string and a number/);
  fails('say "Score: " + 90', 1, /string \+ string/);
  fails("if 1:\n    say 1", 1, /needs true or false/);
  fails("say [1, 2] + [3]", 1, /cannot use '\+'/);
});

test("assert failure reports its message and line, keeping earlier output", () => {
  const result = fails(
    'say "checking"\nassert(1 == 2, "one is not two")\nsay "never"',
    2,
    /one is not two/,
  );
  assert.deepEqual(result.output, ["checking"]);
});

test("index errors: out of range and missing map key", () => {
  fails("let items = [1, 2]\nsay items[5]", 2, /out of range/);
  fails('let marks = {"alice": 90}\nsay marks["bob"]', 2, /not in this map/);
});

test("loop iteration cap stops an endless loop", () => {
  const result = fails(
    "let count = 0\nwhile true:\n    count = count + 1",
    2,
    /loop limit reached/,
  );
  assert.deepEqual(result.output, []);
  assert.ok(LIMITS.maxLoopIterations > 0);
});

test("recursion cap stops endless recursion", () => {
  fails("fn forever(n):\n    return forever(n + 1)\nsay forever(0)", 2, /call limit reached/);
});

test("wrong argument counts and calling a non-function error clearly", () => {
  fails("fn add(a, b):\n    return a + b\nsay add(1)", 3, /add\(\) needs 2 arguments, but got 1/);
  fails("let x = 5\nsay x()", 2, /not a function/);
  fails("say len([1], [2])", 1, /len\(\) needs 1 argument, but got 2/);
});

test("return / break outside their place, and bad indentation", () => {
  fails("return 5", 1, /only be used inside a function/);
  fails("break", 1, /only be used inside a loop/);
  fails('if true:\nsay "not indented"', 1, /expected an indented block/);
  fails('say "a"\n    say "b"', 2, /unexpected indentation/);
});

test("empty program and comment-only program produce no output and no error", () => {
  assert.deepEqual(runZepa(""), { output: [], error: null });
  assert.deepEqual(runZepa("# just a comment\n\n"), { output: [], error: null });
});
