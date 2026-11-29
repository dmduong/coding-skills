'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

const script = path.join(__dirname, 'check-wiki.js');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-to-code-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'docs'));
  fs.writeFileSync(path.join(root, 'docs', 'api.md'), 'Hello\n');
  return root;
}

function baseline(
  root,
  content = 'Hello\n',
  directory = '.docs-to-code/generated',
  wiki = 'docs/api.md',
) {
  const dir = path.join(root, directory);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'api.snapshot.md'), content);
  const wikiHash = crypto.createHash('sha256').update(content).digest('hex');
  fs.writeFileSync(
    path.join(dir, 'api.manifest.json'),
    JSON.stringify({ wiki, wikiHash }),
  );
}

function run(root, ...args) {
  const result = spawnSync(process.execPath, [script, 'docs/api.md', ...args], {
    cwd: root,
    encoding: 'utf8',
  });
  return {
    code: result.status,
    result: JSON.parse(result.status === 0 ? result.stdout : result.stderr),
  };
}

test('reports no baseline with the normalized wiki hash', (t) => {
  const root = fixture(t);
  const { code, result } = run(root);
  assert.equal(code, 0);
  assert.equal(result.status, 'no-baseline');
  assert.equal(
    result.wikiHash,
    crypto.createHash('sha256').update('Hello\n').digest('hex'),
  );
});

test('uses the project working directory regardless of the skill location', (t) => {
  const root = fixture(t);
  baseline(root);
  for (const parent of ['.claude', '.agents']) {
    const skillDir = path.join(
      root,
      parent,
      'skills',
      'docs-to-code',
      'scripts',
    );
    fs.mkdirSync(skillDir, { recursive: true });
    const relocatedScript = path.join(skillDir, 'check-wiki.js');
    fs.copyFileSync(script, relocatedScript);
    const result = spawnSync(
      process.execPath,
      [relocatedScript, 'docs/api.md'],
      {
        cwd: root,
        encoding: 'utf8',
      },
    );
    assert.equal(result.status, 0, result.stderr);
    assert.equal(JSON.parse(result.stdout).status, 'unchanged');
  }
});

test('compares normalized content and detects meaningful byte changes', (t) => {
  const root = fixture(t);
  baseline(root);
  fs.writeFileSync(path.join(root, 'docs', 'api.md'), 'Hello \t\r\n');
  assert.equal(run(root).result.status, 'unchanged');
  fs.writeFileSync(path.join(root, 'docs', 'api.md'), 'Hello world\n');
  assert.equal(run(root).result.status, 'changed');
});

test('preserves a UTF-8 BOM when hashing', (t) => {
  const root = fixture(t);
  fs.writeFileSync(path.join(root, 'docs', 'api.md'), '\uFEFFHello\n');
  assert.equal(
    run(root).result.wikiHash,
    crypto.createHash('sha256').update('\uFEFFHello\n').digest('hex'),
  );
});

test('detects legacy and explicitly supplied baselines', (t) => {
  const root = fixture(t);
  baseline(root, 'Hello\n', '.project-profile/generated');
  assert.equal(run(root).result.status, 'unchanged');
  baseline(root, 'Hello\n', 'other');
  assert.match(
    run(root, '--baseline-dir', 'other').result.message,
    /Multiple baselines/,
  );
});

test('rejects incomplete or inconsistent baselines', (t) => {
  const root = fixture(t);
  baseline(root);
  const dir = path.join(root, '.docs-to-code', 'generated');
  fs.writeFileSync(path.join(dir, 'api.snapshot.md'), 'Modified\n');
  assert.match(run(root).result.message, /Snapshot hash/);
  fs.unlinkSync(path.join(dir, 'api.snapshot.md'));
  assert.match(run(root).result.message, /Incomplete baseline/);
});

test('rejects a same-name manifest for a different wiki', (t) => {
  const root = fixture(t);
  baseline(root, 'Hello\n', '.docs-to-code/generated', 'other/api.md');
  const { code, result } = run(root);
  assert.equal(code, 1);
  assert.match(result.message, /different wiki/);
});

test('reports malformed manifests, missing wikis and missing extra directories', (t) => {
  const root = fixture(t);
  baseline(root);
  fs.writeFileSync(
    path.join(root, '.docs-to-code', 'generated', 'api.manifest.json'),
    '{',
  );
  assert.equal(run(root).result.status, 'error');
  assert.match(
    run(root, '--baseline-dir', 'missing').result.message,
    /does not exist/,
  );
  fs.unlinkSync(path.join(root, 'docs', 'api.md'));
  assert.equal(run(root).code, 1);
});
