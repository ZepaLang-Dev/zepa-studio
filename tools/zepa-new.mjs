#!/usr/bin/env node
// zepa-new.mjs — scaffold a new Zepa project from a Zepa Studio template.
//
// STOPGAP: the Zepa CLI does not have a `zepa new` command yet. This
// zero-dependency Node script fills that gap until the command lands in
// the CLI itself (see docs/ZEPA_NEW_SPEC.md for the integration spec and
// the migration path). It is not part of the Zepa language or CLI.
//
// Usage:
//   node tools/zepa-new.mjs <template> <target-dir> [--name <project-name>]
//   node tools/zepa-new.mjs --list
//   node tools/zepa-new.mjs --help
//
// Requires Node >= 18. No dependencies.

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TOOL_DIR = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_TEMPLATES_DIR = path.resolve(TOOL_DIR, '..', 'templates');

/** Templates shipped with Zepa Studio, in display order. */
export const TEMPLATES = [
  { name: 'hello', description: 'Minimal hello-world program' },
  { name: 'cli', description: 'Deterministic command-line task list' },
  { name: 'api', description: 'JSON API route handler (host adapter required to serve)' },
  { name: 'library', description: 'Reusable functions with a demo' },
];

/** Project names are slugs: lowercase letters, digits, single hyphens. */
export const NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAX_NAME_LENGTH = 64;

const PLACEHOLDER = '{{name}}';
const TEXT_EXTENSIONS = new Set([
  '.zp',
  '.toml',
  '.md',
  '.txt',
  '.json',
  '.yml',
  '.yaml',
  '.gitignore',
]);

export class ScaffoldError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'ScaffoldError';
    this.code = code;
  }
}

/**
 * List the templates available under `templatesDir`.
 * Returns [{ name, description }] for each template directory that
 * exists on disk, in the canonical display order. Directories that are
 * not known templates are ignored so stray files never become templates.
 */
export function listTemplates(templatesDir = DEFAULT_TEMPLATES_DIR) {
  return TEMPLATES.filter((template) => {
    const dir = path.join(templatesDir, template.name);
    return existsSync(dir) && statSync(dir).isDirectory();
  }).map((template) => ({ ...template }));
}

/** Human-readable template list, as printed by `--list`. */
export function formatTemplateList(templatesDir = DEFAULT_TEMPLATES_DIR) {
  const templates = listTemplates(templatesDir);
  const width = Math.max(...templates.map((t) => t.name.length), 0);
  const lines = ['Available templates:'];
  for (const template of templates) {
    lines.push(`  ${template.name.padEnd(width)}  ${template.description}`);
  }
  return lines.join('\n');
}

/**
 * Validate a project name slug. Throws ScaffoldError('INVALID_NAME').
 * Returns the name unchanged when valid.
 */
export function validateProjectName(name) {
  if (typeof name !== 'string' || name.length === 0) {
    throw new ScaffoldError('INVALID_NAME', 'Project name must not be empty.');
  }
  if (name.length > MAX_NAME_LENGTH) {
    throw new ScaffoldError(
      'INVALID_NAME',
      `Project name "${name}" is too long (max ${MAX_NAME_LENGTH} characters).`,
    );
  }
  if (!NAME_PATTERN.test(name)) {
    throw new ScaffoldError(
      'INVALID_NAME',
      `Invalid project name "${name}". Use lowercase letters, digits, and ` +
        'single hyphens between them (for example "my-app").',
    );
  }
  return name;
}

function isTextFile(filePath) {
  const base = path.basename(filePath);
  if (TEXT_EXTENSIONS.has(base)) return true;
  return TEXT_EXTENSIONS.has(path.extname(base).toLowerCase());
}

function substituteInTree(dir, name, written) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      substituteInTree(entryPath, name, written);
    } else if (entry.isFile()) {
      written.push(entryPath);
      if (isTextFile(entryPath)) {
        const original = readFileSync(entryPath, 'utf8');
        if (original.includes(PLACEHOLDER)) {
          writeFileSync(entryPath, original.split(PLACEHOLDER).join(name), 'utf8');
        }
      }
    }
  }
}

/**
 * Scaffold `template` into `targetDir`.
 *
 * Options:
 *   template     - one of hello | cli | api | library (required)
 *   targetDir    - directory to create / fill (required); must not exist
 *                  as a non-empty directory or as a file. An existing
 *                  empty directory is allowed. Never overwrites.
 *   name         - project name slug; defaults to the basename of
 *                  targetDir.
 *   templatesDir - override for tests; defaults to ../templates.
 *
 * Returns { template, name, targetDir, files } where files are the
 * created paths relative to targetDir, sorted.
 * Throws ScaffoldError with a stable `code` on any refusal.
 */
export function scaffold({ template, targetDir, name, templatesDir = DEFAULT_TEMPLATES_DIR } = {}) {
  if (!template || typeof template !== 'string') {
    throw new ScaffoldError('MISSING_TEMPLATE', 'A template name is required (try --list).');
  }
  if (!targetDir || typeof targetDir !== 'string') {
    throw new ScaffoldError('MISSING_TARGET', 'A target directory is required.');
  }

  const known = listTemplates(templatesDir).map((t) => t.name);
  if (!known.includes(template)) {
    throw new ScaffoldError(
      'UNKNOWN_TEMPLATE',
      `Unknown template "${template}". Available templates: ${known.join(', ')}.`,
    );
  }

  const resolvedTarget = path.resolve(targetDir);
  const projectName = validateProjectName(name ?? path.basename(resolvedTarget));

  if (existsSync(resolvedTarget)) {
    const stats = statSync(resolvedTarget);
    if (!stats.isDirectory()) {
      throw new ScaffoldError(
        'TARGET_EXISTS',
        `Target "${targetDir}" already exists and is not a directory. Refusing to overwrite.`,
      );
    }
    if (readdirSync(resolvedTarget).length > 0) {
      throw new ScaffoldError(
        'TARGET_NOT_EMPTY',
        `Target directory "${targetDir}" already exists and is not empty. ` +
          'Refusing to overwrite existing files.',
      );
    }
  }

  const templateDir = path.join(templatesDir, template);
  mkdirSync(resolvedTarget, { recursive: true });
  cpSync(templateDir, resolvedTarget, { recursive: true, errorOnExist: false });

  const written = [];
  substituteInTree(resolvedTarget, projectName, written);
  const files = written
    .map((file) => path.relative(resolvedTarget, file))
    .sort();

  return { template, name: projectName, targetDir: resolvedTarget, files };
}

export const USAGE = `zepa-new — scaffold a new Zepa project (stopgap until \`zepa new\` ships in the CLI)

Usage:
  node tools/zepa-new.mjs <template> <target-dir> [--name <project-name>]
  node tools/zepa-new.mjs --list
  node tools/zepa-new.mjs --help

Arguments:
  <template>          One of: hello, cli, api, library
  <target-dir>        Directory to create. Must not exist as a non-empty
                      directory; existing files are never overwritten.
  --name <name>       Project name slug ([a-z0-9-], e.g. "my-app").
                      Defaults to the target directory's base name.

Options:
  --list              List available templates and exit.
  --help, -h          Show this help and exit.

Exit codes:
  0  success
  1  scaffolding refused or failed (unknown template, invalid name,
     target exists and is not empty, ...)
  2  usage error (missing or unknown arguments)
`;

function parseArgs(argv) {
  const positional = [];
  let name;
  let list = false;
  let help = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--list') {
      list = true;
    } else if (arg === '--help' || arg === '-h') {
      help = true;
    } else if (arg === '--name') {
      i += 1;
      if (i >= argv.length) {
        throw new ScaffoldError('USAGE', 'Option --name requires a value.');
      }
      name = argv[i];
    } else if (arg.startsWith('--name=')) {
      name = arg.slice('--name='.length);
      if (!name) throw new ScaffoldError('USAGE', 'Option --name requires a value.');
    } else if (arg.startsWith('-')) {
      throw new ScaffoldError('USAGE', `Unknown option "${arg}".`);
    } else {
      positional.push(arg);
    }
  }
  return { positional, name, list, help };
}

export function main(argv = process.argv.slice(2)) {
  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    console.error('Run with --help for usage.');
    return 2;
  }

  if (parsed.help) {
    console.log(USAGE);
    return 0;
  }
  if (parsed.list) {
    console.log(formatTemplateList());
    return 0;
  }
  if (parsed.positional.length !== 2) {
    console.error(
      'Error: expected exactly <template> and <target-dir> ' +
        `(got ${parsed.positional.length} argument(s)).`,
    );
    console.error('Run with --help for usage.');
    return 2;
  }

  const [template, targetDir] = parsed.positional;
  try {
    const result = scaffold({ template, targetDir, name: parsed.name });
    console.log(`Created ${result.name} from the "${result.template}" template:`);
    for (const file of result.files) {
      console.log(`  ${file}`);
    }
    console.log('');
    console.log('Next steps:');
    console.log(`  cd ${targetDir}`);
    console.log('  zepa run src/main.zp');
    console.log('  zepa run tests/main_test.zp');
    return 0;
  } catch (error) {
    if (error instanceof ScaffoldError) {
      console.error(`Error: ${error.message}`);
      return 1;
    }
    console.error(`Error: ${error.message ?? String(error)}`);
    return 1;
  }
}

const isMain =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  process.exitCode = main();
}
