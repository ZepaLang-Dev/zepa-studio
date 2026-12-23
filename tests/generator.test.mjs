// Tests for tools/zepa-new.mjs (the `zepa new` stopgap generator).
// Run: node --test tests/generator.test.mjs

import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  ScaffoldError,
  formatTemplateList,
  listTemplates,
  scaffold,
} from '../tools/zepa-new.mjs';

const EXPECTED_TEMPLATES = ['hello', 'cli', 'api', 'library'];
const EXPECTED_FILES = [
  'README.md',
  path.join('src', 'main.zp'),
  path.join('tests', 'main_test.zp'),
  'zepa.toml',
];

function tempDir(t) {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'zepa-new-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function readTree(dir) {
  const contents = new Map();
  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const entryPath = path.join(current, entry.name);
      if (entry.isDirectory()) walk(entryPath);
      else contents.set(path.relative(dir, entryPath), readFileSync(entryPath, 'utf8'));
    }
  };
  walk(dir);
  return contents;
}

test('listTemplates returns the four Studio templates', () => {
  assert.deepEqual(
    listTemplates().map((t) => t.name),
    EXPECTED_TEMPLATES,
  );
});

test('--list output names every template with a description', () => {
  const output = formatTemplateList();
  for (const name of EXPECTED_TEMPLATES) {
    assert.match(output, new RegExp(`^\\s+${name}\\s+\\S`, 'm'), `missing ${name} in --list output`);
  }
});

for (const template of EXPECTED_TEMPLATES) {
  test(`scaffold creates the ${template} template with {{name}} substituted`, (t) => {
    const target = path.join(tempDir(t), 'my-app');
    const result = scaffold({ template, targetDir: target, name: 'my-app' });

    assert.equal(result.template, template);
    assert.equal(result.name, 'my-app');
    assert.deepEqual([...result.files].sort(), [...EXPECTED_FILES].sort());

    for (const file of EXPECTED_FILES) {
      assert.ok(existsSync(path.join(target, file)), `${template}: missing ${file}`);
    }

    const contents = readTree(target);
    for (const [file, text] of contents) {
      assert.ok(!text.includes('{{name}}'), `${template}: leftover placeholder in ${file}`);
    }
    assert.match(contents.get('zepa.toml'), /name = "my-app"/);
    assert.match(contents.get('zepa.toml'), /main = "src\/main\.zp"/);
    assert.match(contents.get('README.md'), /^# my-app$/m);
    assert.ok(
      contents.get(path.join('src', 'main.zp')).includes('my-app'),
      `${template}: main.zp should mention the project name`,
    );
  });
}

test('scaffold defaults the project name to the target directory base name', (t) => {
  const target = path.join(tempDir(t), 'cool-tool');
  const result = scaffold({ template: 'hello', targetDir: target });
  assert.equal(result.name, 'cool-tool');
  assert.match(readFileSync(path.join(target, 'zepa.toml'), 'utf8'), /name = "cool-tool"/);
});

test('scaffold accepts an existing empty target directory', (t) => {
  const target = path.join(tempDir(t), 'empty-app');
  mkdirSync(target);
  const result = scaffold({ template: 'hello', targetDir: target });
  assert.equal(result.name, 'empty-app');
  assert.ok(existsSync(path.join(target, 'src', 'main.zp')));
});

test('scaffold refuses to overwrite a non-empty target directory', (t) => {
  const target = path.join(tempDir(t), 'busy-app');
  mkdirSync(target);
  writeFileSync(path.join(target, 'keep.txt'), 'do not touch\n');

  assert.throws(
    () => scaffold({ template: 'hello', targetDir: target }),
    (error) => error instanceof ScaffoldError && error.code === 'TARGET_NOT_EMPTY',
  );
  // The existing file is untouched and nothing was added.
  assert.equal(readFileSync(path.join(target, 'keep.txt'), 'utf8'), 'do not touch\n');
  assert.deepEqual(readdirSync(target), ['keep.txt']);
});

test('scaffold refuses when the target exists as a file', (t) => {
  const target = path.join(tempDir(t), 'a-file');
  writeFileSync(target, 'x');
  assert.throws(
    () => scaffold({ template: 'hello', targetDir: target }),
    (error) => error instanceof ScaffoldError && error.code === 'TARGET_EXISTS',
  );
});

test('scaffold rejects an unknown template', (t) => {
  const target = path.join(tempDir(t), 'my-app');
  assert.throws(
    () => scaffold({ template: 'web', targetDir: target }),
    (error) =>
      error instanceof ScaffoldError &&
      error.code === 'UNKNOWN_TEMPLATE' &&
      /hello, cli, api, library/.test(error.message),
  );
  assert.ok(!existsSync(target), 'nothing should be created for an unknown template');
});

test('scaffold rejects invalid project names', (t) => {
  const base = tempDir(t);
  for (const bad of ['My App', 'UPPER', '-leading', 'trailing-', 'double--hyphen', 'under_score', 'a/b', '']) {
    assert.throws(
      () => scaffold({ template: 'hello', targetDir: path.join(base, 'ok-dir'), name: bad }),
      (error) => error instanceof ScaffoldError && error.code === 'INVALID_NAME',
      `name ${JSON.stringify(bad)} should be rejected`,
    );
  }
});

test('scaffold rejects a target whose base name is not a valid slug', (t) => {
  const target = path.join(tempDir(t), 'Not A Slug');
  assert.throws(
    () => scaffold({ template: 'hello', targetDir: target }),
    (error) => error instanceof ScaffoldError && error.code === 'INVALID_NAME',
  );
  // ...but an explicit --name makes the same target usable.
  const result = scaffold({ template: 'hello', targetDir: target, name: 'fine-name' });
  assert.equal(result.name, 'fine-name');
});
