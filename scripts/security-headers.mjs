import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const groups = await Promise.all(entries.map(entry => entry.isDirectory() ? htmlFiles(join(dir, entry.name)) : entry.name.endsWith('.html') ? [join(dir, entry.name)] : []));
  return groups.flat();
}
const allHashes = new Set();
const policy = hashes => `default-src 'self'; script-src 'self' ${[...hashes].join(' ')} https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-src 'none'; worker-src 'none'; manifest-src 'self'; upgrade-insecure-requests`;
for (const file of await htmlFiles('dist')) {
  let html = await readFile(file, 'utf8');
  const hashes = new Set();
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/\bsrc\s*=/.test(match[1]) && match[2]) {
      const hash = `'sha256-${createHash('sha256').update(match[2]).digest('base64')}'`;
      hashes.add(hash); allHashes.add(hash);
    }
  }
  const charset = /<meta charset=[^>]*>/i;
  if (!charset.test(html)) throw new Error(`No <meta charset> in ${file}`);
  // Directly after charset so the policy governs every later script, including the inline theme script.
  html = html.replace(charset, tag => `${tag}<meta http-equiv="Content-Security-Policy" content="${policy(hashes)}">`);
  await writeFile(file, html);
}
await writeFile('dist/_headers', `# GitHub Pages ignores this file; CSP is also set via HTML meta.\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  X-Frame-Options: DENY\n  Strict-Transport-Security: max-age=31536000\n  Content-Security-Policy: ${policy(allHashes)}; frame-ancestors 'none'\n`);
console.log('Added hash-based CSP to all HTML pages and portable security headers.');
