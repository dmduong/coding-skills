#!/usr/bin/env node
'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { TextDecoder } = require('node:util');

const root = process.cwd();
const args = process.argv.slice(2);
const usage =
  'Usage: node check-wiki.js <wiki-path> [--baseline-dir <directory> ...]';

function readUtf8(file) {
  return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(
    fs.readFileSync(file),
  );
}

function hash(content) {
  const normalized = content
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/, ''))
    .join('\n');
  return crypto.createHash('sha256').update(normalized, 'utf8').digest('hex');
}

function exists(file) {
  try {
    fs.statSync(file);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

function samePath(a, b) {
  const left = path.resolve(a);
  const right = path.resolve(b);
  return process.platform === 'win32'
    ? left.toLowerCase() === right.toLowerCase()
    : left === right;
}

function check() {
  if (!args.length || args[0].startsWith('--')) throw new Error(usage);
  const wiki = path.resolve(root, args[0]);
  const directories = [
    path.join(root, '.docs-to-code', 'generated'),
    path.join(root, '.project-profile', 'generated'),
  ];
  for (let i = 1; i < args.length; i += 2) {
    if (
      args[i] !== '--baseline-dir' ||
      !args[i + 1] ||
      args[i + 1].startsWith('--')
    ) {
      throw new Error(usage);
    }
    const directory = path.resolve(root, args[i + 1]);
    if (!exists(directory) || !fs.statSync(directory).isDirectory()) {
      throw new Error(`Baseline directory does not exist: ${directory}`);
    }
    directories.push(directory);
  }

  const wikiHash = hash(readUtf8(wiki));
  const name = path.parse(wiki).name;
  const baselines = [];
  const visited = [];
  for (const directory of directories) {
    if (visited.some((item) => samePath(item, directory))) continue;
    visited.push(directory);
    const manifestPath = path.join(directory, `${name}.manifest.json`);
    const snapshotPath = path.join(directory, `${name}.snapshot.md`);
    const hasManifest = exists(manifestPath);
    const hasSnapshot = exists(snapshotPath);
    if (!hasManifest && !hasSnapshot) continue;
    if (!hasManifest || !hasSnapshot) {
      throw new Error(`Incomplete baseline: ${manifestPath}, ${snapshotPath}`);
    }
    const manifest = JSON.parse(readUtf8(manifestPath));
    if (
      typeof manifest.wiki !== 'string' ||
      !manifest.wiki ||
      typeof manifest.wikiHash !== 'string' ||
      !/^[a-f0-9]{64}$/.test(manifest.wikiHash)
    ) {
      throw new Error(`Invalid manifest: ${manifestPath}`);
    }
    if (!samePath(path.resolve(root, manifest.wiki), wiki)) {
      throw new Error(
        `Manifest points to a different wiki: ${manifestPath} (${manifest.wiki})`,
      );
    }
    const snapshotHash = hash(readUtf8(snapshotPath));
    if (snapshotHash !== manifest.wikiHash) {
      throw new Error(`Snapshot hash does not match manifest: ${manifestPath}`);
    }
    baselines.push({
      manifest: manifestPath,
      snapshot: snapshotPath,
      snapshotHash,
    });
  }

  if (baselines.length > 1) {
    throw new Error(
      `Multiple baselines match this wiki: ${baselines.map((item) => item.manifest).join(', ')}`,
    );
  }
  const baseline = baselines[0] || null;
  return {
    status: !baseline
      ? 'no-baseline'
      : baseline.snapshotHash === wikiHash
        ? 'unchanged'
        : 'changed',
    wiki,
    wikiHash,
    baseline,
  };
}

try {
  console.log(JSON.stringify(check(), null, 2));
} catch (error) {
  console.error(
    JSON.stringify({ status: 'error', message: error.message }, null, 2),
  );
  process.exitCode = 1;
}
