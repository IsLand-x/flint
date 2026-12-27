#!/usr/bin/env node
/**
 * Print real GitHub Releases download counts for IsLand-x/flint-releases.
 * Works for both public repos (via GitHub REST API) and private repos (via authenticated `gh` CLI).
 *
 * Usage:
 *   node scripts/check-downloads.mjs
 *   GITHUB_REPO=IsLand-x/flint-releases node scripts/check-downloads.mjs
 */

import { execSync } from 'node:child_process';

const repo = process.env.GITHUB_REPO || 'IsLand-x/flint-releases';

async function fetchReleases() {
  try {
    const out = execSync(`gh api repos/${repo}/releases?per_page=100`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return JSON.parse(out);
  } catch {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'octo-landing-stats' },
    });
    if (!res.ok) {
      throw new Error(`GitHub API returned ${res.status}. If ${repo} is private, authenticate with \`gh auth login\`.`);
    }
    return res.json();
  }
}

const releases = await fetchReleases();

if (!Array.isArray(releases) || releases.length === 0) {
  console.log(`No releases found for ${repo}.`);
  process.exit(0);
}

let grandTotal = 0;
let installerTotal = 0;
let portableTotal = 0;

console.log(`\nGitHub Releases Downloads — ${repo}\n`);
for (const rel of releases) {
  let relTotal = 0;
  console.log(`${rel.tag_name} (${(rel.published_at || '').slice(0, 10)})`);
  for (const asset of rel.assets || []) {
    const count = Number(asset.download_count || 0);
    relTotal += count;
    grandTotal += count;
    if (asset.name.endsWith('.exe')) installerTotal += count;
    if (asset.name.endsWith('.zip')) portableTotal += count;
    console.log(`  - ${asset.name}: ${count}`);
  }
  console.log(`  Subtotal: ${relTotal}\n`);
}

console.log('Summary');
console.log(`  Installer (.exe): ${installerTotal}`);
console.log(`  Portable  (.zip): ${portableTotal}`);
console.log(`  Total assets    : ${grandTotal}`);
