import test from 'node:test';
import assert from 'node:assert/strict';
import { explorations, projects, notableProjects, privateProjects, validateProjects } from '../src/data/projects.js';
import { certifications } from '../src/data/certifications.js';
import { selectedCredentialIds } from '../src/data/portfolio.js';
import { getPage } from '../src/data/traversees.js';

test('featured project selection stays factual and ordered', () => {
  assert.deepEqual(validateProjects(), []);
  assert.deepEqual(projects.map((item) => item.slug), ['fasopport', 'ankata', 'imex-horizon', 'axiane-cabinets', 'axiane-academy', 'axinafa-ai']);
  assert.equal(projects.filter((item) => item.privateDemo).length, 5);
});

test('notable work has a reachable proof', () => {
  const isPortfolioDemo = (href) => {
    if (!href?.startsWith('/')) return false;
    const url = new URL(href, 'https://portfolio.example');
    return getPage(url.pathname, url.hash).kind !== 'missing';
  };
  assert.ok(notableProjects.every((item) => item.privateDemo || item.recordedProof
    || item.demoUrl?.startsWith('https://') || isPortfolioDemo(item.demoUrl) || item.url?.startsWith('https://github.com/ArmelKI/')));
  assert.ok(notableProjects.filter((item) => item.privateDemo).every((item) => !item.url));
});

test('private work never exposes a fake repository link', () => {
  assert.equal(privateProjects.length, 0);
  assert.ok(privateProjects.every((item) => !('url' in item) && !('repoUrl' in item)));
});

test('explorations link to public code or offer a private demo', () => {
  assert.equal(explorations.length, 7);
  assert.ok(explorations.every((item) => item.privateDemo ? !item.url : item.url.startsWith('https://github.com/ArmelKI/')));
});

test('five credentials lead to the complete library', () => {
  assert.equal(selectedCredentialIds.length, 5);
  assert.ok(certifications.length >= 30);
  assert.ok(selectedCredentialIds.every((id) => certifications.some((item) => item.id === id)));
});

test('unsupported claims are absent from public project copy', () => {
  const publicCopy = JSON.stringify({ projects, notableProjects, privateProjects });
  for (const claim of ['production-ready', 'multi-agent', 'RAG', 'vrais utilisateurs', 'real users']) {
    assert.equal(publicCopy.includes(claim), false, claim);
  }
});
