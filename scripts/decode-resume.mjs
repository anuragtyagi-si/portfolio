import { readFile, writeFile } from 'node:fs/promises';
// Resume PDF is stored base64 (push tooling is UTF-8 only) and decoded into dist at build time.
const b64 = (await readFile('resume/resume.b64.txt', 'utf8')).trim();
await writeFile('dist/anurag-tyagi-resume-2026.pdf', Buffer.from(b64, 'base64'));
console.log('Decoded resume PDF into dist.');
