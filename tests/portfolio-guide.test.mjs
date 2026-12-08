import test from 'node:test';
import assert from 'node:assert/strict';
import { answerGuide } from '../src/data/portfolio-guide.js';
import { certifications } from '../src/data/certifications.js';
import { caseStoryFor } from '../src/data/case-stories.js';
import { projectHref } from '../src/data/traversees.js';

test('ordinary questions about contributions point to the documented work', () => {
  const cases = [
    ['fr', 'Il a fait quoi sur Care ?', 'axiane-cabinets'],
    ['fr', 'Comment a-t-il rendu la réservation plus simple sur Ankata ?', 'ankata'],
    ['fr', 'Quel était le rôle d’Armel sur les admissions du parc ?', 'walipark'],
    ['en', 'What did Armel build on the coach booking app?', 'ankata'],
    ['en', 'What did he personally build in the mixed basket?', 'imex-horizon'],
  ];
  for (const [language, question, slug] of cases) {
    const reply = answerGuide(question, language);
    assert.equal(reply.project, slug, question);
    assert.equal(reply.text, caseStoryFor(slug).contribution[language]);
    assert.equal(reply.links[0].href, projectHref(slug) + '#narrative-title');
  }
});

test('project follow-ups keep the latest named subject and link to the requested proof', () => {
  const first = answerGuide('Comment essayer Ankata ?', 'fr');
  const next = answerGuide('Je peux le voir fonctionner ?', 'fr', { previousSubject: first.subject });
  assert.equal(next.project, 'ankata');
  assert.match(next.links[0].href, /\/ankata\/$/);

  const changed = answerGuide('What did he work on in TNS Prospector?', 'en', { previousSubject: next.subject });
  const demo = answerGuide('Can I see it working?', 'en', { previousSubject: changed.subject });
  assert.equal(demo.project, 'tns-prospector');
  assert.equal(demo.links[0].href, '/projets/tns-prospector/#jalon');
  assert.match(demo.links[1].href, /onrender\.com\/demo$/);

  const video = answerGuide('Et la vidéo ?', 'fr', { previousSubject: demo.subject });
  assert.equal(video.links[0].href, '/projets/tns-prospector/#video');
  const screenshots = answerGuide('La capture peut-elle être agrandie ?', 'fr', { currentProject: 'rentwise-africa' });
  assert.equal(screenshots.links[0].href, '/projets/rentwise-africa/#captures');
  const architecture = answerGuide('Architecture', 'en', { currentProject: 'sql67' });
  assert.equal(architecture.links[0].href, '/projets/sql67/#architecture');
});

test('milestone and credential follow-ups use their own sources', () => {
  const chiba = answerGuide('Que s’est-il passé à Chiba ?', 'fr');
  const map = answerGuide('Et sur la carte ?', 'fr', { previousSubject: chiba.subject });
  assert.equal(map.links[0].href, '/parcours/#escale-imo-2023');
  const evidence = answerGuide('Photo de la délégation ?', 'fr', { previousSubject: map.subject });
  assert.ok(evidence.links.some(item => item.href === 'https://cmathburkina.org/nouvelles.html'));
  assert.ok(evidence.links.some(item => item.href === 'https://www.imo-official.org/results/contestant/33531/'));

  const training = answerGuide('Where is his Python Data Analytics credential?', 'en');
  const pdf = answerGuide('And can I download the PDF?', 'en', { previousSubject: training.subject });
  assert.equal(pdf.links[0].href, certifications.find(item => item.title === 'Python Data Analytics').pdf);
  const sql = answerGuide('Where is his Data Analysis with Spreadsheets and SQL certificate?', 'en');
  assert.equal(sql.links[0].href, '/bibliotheque/?attestation=4#attestation-4');
  assert.ok(sql.links.some(item => item.href === '/projets/sql67/#execution'));
  const french = answerGuide('Quelles sont ses distinctions ?', 'fr');
  assert.match(french.text, /2025.*MJRA.*2023.*Chiba/);
  const english = answerGuide('What awards did he win?', 'en');
  assert.match(english.text, /2025.*First Prize|2025.*1st Prize/);
  assert.match(english.text, /2023.*Representative/);
  assert.equal(english.links[0].href, '/parcours/#mathematiques');
  assert.ok(english.links.some(item => item.href === '/bibliotheque/#archives-parcours'));
});

test('ambiguous and unsupported questions leave the choice with the visitor', () => {
  const ambiguous = answerGuide('What did Armel build on the booking app?', 'en');
  assert.equal(ambiguous.project, undefined);
  assert.deepEqual(ambiguous.links.map(item => item.href), ['/projets/ankata/', '/projets/salon-shine/']);
  const unknown = answerGuide('Can I see it working?', 'en');
  assert.equal(unknown.subject, undefined);
  assert.equal(unknown.title, 'Narrow your question');
  const unrelated = answerGuide('Quelle est sa couleur préférée ?', 'fr', { currentProject: 'ankata' });
  assert.equal(unrelated.project, undefined);
  assert.equal(unrelated.title, 'Précise ta recherche');
});
