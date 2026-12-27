#!/usr/bin/env node
/**
 * Build the static Astro site and publish dist/ to the `gh-pages` branch.
 * Works without requiring the GitHub OAuth `workflow` scope.
 *
 * Usage:
 *   pnpm deploy:pages
 *   SITE_URL=https://your-custom-domain.com pnpm deploy:pages
 */

import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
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
