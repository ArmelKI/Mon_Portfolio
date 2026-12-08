import assert from 'node:assert/strict';
import test from 'node:test';
import { certifications } from '../src/data/certifications.js';
import { credentialFilters, credentialPages, credentialSkills, findCredentials, initialCredentialFilters } from '../src/data/credential-catalogue.js';

test('library filters combine shareable parameters and skills in both languages', () => {
  const filters = credentialFilters('?rayon=data-ai&annee=2025&organisme=Meta&q=tableur+PostgreSQL');
  assert.deepEqual(findCredentials(filters).map(item => item.id), [4]);
  assert.deepEqual(findCredentials({ ...filters, q: 'spreadsheet SQL' }).map(item => item.id), [4]);
  assert.equal(credentialFilters('?rayon=autre&annee=1900&organisme=ailleurs').rayon, 'all');
  assert.equal(findCredentials(initialCredentialFilters).length, certifications.length);
});

test('each document has its localised skills and its actual page count', () => {
  assert.deepEqual(credentialSkills(certifications[1], 'fr'), ['Pandas', 'Matplotlib', 'Modélisation des données']);
  assert.deepEqual(credentialSkills(certifications[1], 'en'), certifications[1].skills);
  assert.deepEqual(certifications.filter(item => credentialPages(item.id) === 2).map(item => item.id), [32, 33, 34, 35]);
  assert.equal(certifications.reduce((sum, item) => sum + credentialPages(item.id), 0), 39);
});
