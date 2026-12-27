#!/usr/bin/env node
/**
 * Build the static Astro site and publish dist/ to the `gh-pages` branch.
 * Works without requiring the GitHub OAuth `workflow` scope.
 *
 * Custom domains: a `public/CNAME` is copied into dist/ by Astro automatically.
 * Additionally, if the live gh-pages branch already carries a CNAME that this
 * build did not emit (e.g. the domain was bound manually on GitHub Pages),
 * it is carried over so the `git push --force` below can never clobber it.
 *
 * Usage:
 *   pnpm deploy:pages
 *   SITE_URL=https://your-custom-domain.com pnpm deploy:pages
 */

import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const siteUrl = process.env.SITE_URL || 'https://island-x.github.io/flint';
const root = process.cwd();
const distDir = join(root, 'dist');
const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();

console.log(`Building with SITE_URL=${siteUrl} ...`);
execSync('pnpm build', {
  stdio: 'inherit',
  env: { ...process.env, SITE_URL: siteUrl },
});

if (!existsSync(distDir)) {
  throw new Error('dist/ not found after build.');
}

preserveExistingCname();

const stage = mkdtempSync(join(tmpdir(), 'flint-gh-pages-'));
try {
  cpSync(distDir, stage, { recursive: true });
  execSync('git init -b gh-pages', { cwd: stage, stdio: 'inherit' });
  execSync('git add -A', { cwd: stage, stdio: 'inherit' });
  execSync('git commit -m "deploy: publish Flint landing site to GitHub Pages"', {
    cwd: stage,
    stdio: 'inherit',
  });
  execSync(`git remote add origin "${remoteUrl}"`, { cwd: stage, stdio: 'inherit' });
  execSync('git push --force origin gh-pages', { cwd: stage, stdio: 'inherit' });
  console.log('Published dist/ to origin/gh-pages.');
} finally {
  rmSync(stage, { recursive: true, force: true });
}

/**
 * If dist/ has no CNAME but the live gh-pages branch does, copy it into dist/
 * so the force-push keeps the custom domain binding.
 */
function preserveExistingCname() {
  const cnamePath = join(distDir, 'CNAME');
  if (existsSync(cnamePath)) {
    console.log(`CNAME already in build output: ${readFileSync(cnamePath, 'utf8').trim()}`);
    return;
  }
  let remoteCname = '';
  try {
    execSync('git fetch origin gh-pages', { stdio: 'pipe' });
    remoteCname = execSync('git show FETCH_HEAD:CNAME', { encoding: 'utf8' }).trim();
  } catch {
    // No CNAME on the live branch (or no live branch) — nothing to preserve.
  }
  if (remoteCname) {
    writeFileSync(cnamePath, `${remoteCname}\n`);
    console.log(`Preserved existing CNAME from origin/gh-pages: ${remoteCname}`);
  } else {
    console.log('No CNAME on origin/gh-pages — nothing to preserve.');
  }
}


