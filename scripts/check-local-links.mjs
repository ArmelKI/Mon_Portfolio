import { access, readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { certifications } from '../src/data/certifications.js';
import { explorations, projects, notableProjects } from '../src/data/projects.js';
import { getPage } from '../src/data/traversees.js';
import schoolReportingExports from '../src/data/school-reporting-exports.json' with { type: 'json' };
import compressionEvidence from '../src/data/pycompressor-evidence.json' with { type: 'json' };
import { tierisSampleImage, tierisSamples } from '../src/data/tieris-samples.js';

const missing = [];
for (const item of certifications) {
  if (!item.pdf?.startsWith('/')) continue;
  try { await access(resolve('public', item.pdf.slice(1))); } catch { missing.push(item.pdf); }
  const preview = `/assets/images/credentials/${item.id}.webp`;
  try { await access(resolve('public', preview.slice(1))); } catch { missing.push(preview); }
}
for (const project of [...projects, ...notableProjects, ...explorations]) {
  for (const asset of [project.cover?.src, project.media?.src, project.video?.src, project.demoUrl, project.sampleExport?.href, ...(project.gallery ?? []).map(item => item.src)]) {
    if (!asset?.startsWith('/')) continue;
    const url = new URL(asset, 'https://portfolio.example');
    if (getPage(url.pathname, url.hash).kind !== 'missing') continue;
    try { await access(resolve('public', asset.slice(1))); } catch { missing.push(asset); }
  }
}
try { await access(resolve('public', schoolReportingExports.correction.file.slice(1))); } catch { missing.push(schoolReportingExports.correction.file); }
for (const image of [compressionEvidence.original, ...compressionEvidence.variants]) {
  const path = compressionEvidence.assetPath + image.name;
  const file = await stat(resolve('public', path.slice(1))).catch(() => undefined);
  if (file?.size !== image.bytes) missing.push(`${path} (expected ${image.bytes} bytes)`);
}
for (const { ref } of tierisSamples) {
  const path = tierisSampleImage(ref);
  try { await access(resolve('public', path.slice(1))); } catch { missing.push(path); }
}
const index = await readFile('index.html', 'utf8');
for (const path of ['/favicon.svg', '/site.webmanifest', '/assets/images/og-armel-ki.png']) {
  if (!index.includes(path)) missing.push(`index reference: ${path}`);
}
try { await access(resolve('public', 'assets/images/armel-portrait.webp')); } catch { missing.push('/assets/images/armel-portrait.webp'); }
if (missing.length) throw new Error(`Missing local links:\n${missing.join('\n')}`);
console.log(`Checked ${certifications.length} credentials, ${projects.length + notableProjects.length + explorations.length} public projects and core metadata assets.`);
