#!/usr/bin/env node
import assert from 'node:assert/strict';
import { tmpdir } from 'node:os';
import { mkdtempSync, mkdirSync, writeFileSync, existsSync, rmSync, symlinkSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = mkdtempSync(join(tmpdir(), 'rholox-static-check-'));
const guard = resolve('scripts/check-static-output.mjs');
function run() { return spawnSync(process.execPath, [guard, root], { encoding: 'utf8' }); }
try {
  mkdirSync(join(root,'assets'));
  writeFileSync(join(root,'index.html'), '<script type="module" src="./assets/index.js"></script>');
  writeFileSync(join(root,'assets','index.js'),'export const ready = true;');
  writeFileSync(join(root,'legacy-rev.php'),'<?php ?>');
  writeFileSync(join(root,'.htaccess'),'Options -Indexes');
  writeFileSync(join(root,'CNAME'),'sunaria.si');
  assert.equal(run().status,0,'normal static package should pass');
  for (const name of ['legacy-rev.php','.htaccess','CNAME']) assert.equal(existsSync(join(root,name)),false);
  writeFileSync(join(root,'.env'),'SECRET=not-real');
  assert.notEqual(run().status,0,'environment file should be rejected');
  rmSync(join(root,'.env'));
  writeFileSync(join(root,'secrets.sqlite'),'synthetic');
  assert.notEqual(run().status,0,'database should be rejected');
  rmSync(join(root,'secrets.sqlite'));
  symlinkSync(join(root,'assets','index.js'), join(root,'exposed'));
  assert.notEqual(run().status,0,'symlinks should be rejected');
  console.log('PASS: static package sanitization + sensitive artifacts and symlinks rejected');
} finally {
  rmSync(root, { recursive:true, force:true });
}
