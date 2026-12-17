import { readFile, writeFile } from 'node:fs/promises';
// Resume PDF is stored base64 (push tooling is UTF-8 only) and decoded into dist at build time.
const b64 = (await readFile('resume/resume.b64.txt', 'utf8')).trim();
await writeFile('dist/anurag-tyagi-resume-2026.pdf', Buffer.from(b64, 'base64'));
console.log('Decoded resume PDF into dist.');
// OG share cards stored base64 (same UTF-8 push constraint), decoded into dist.
for (const name of ['og-anuragtyagi', 'og-buildbold-labs']) {
  const b = (await readFile(`og/${name}.b64.txt`, 'utf8')).trim();
  await writeFile(`dist/${name}.png`, Buffer.from(b, 'base64'));
}
console.log('Decoded OG cards into dist.');
// Pencil scratch sound stored base64, decoded into dist.
const pencil = (await readFile('audio/pencil-scratch.b64.txt', 'utf8')).trim();
await writeFile('dist/pencil-scratch.mp3', Buffer.from(pencil, 'base64'));
console.log('Decoded pencil scratch into dist.');
