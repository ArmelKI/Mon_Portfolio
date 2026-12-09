import test from 'node:test';
import assert from 'node:assert/strict';
import { answerGuide, guideReplyLanguage } from '../src/data/portfolio-guide.js';
import { certifications } from '../src/data/certifications.js';
import { caseStoryFor } from '../src/data/case-stories.js';
import { collected, projectHref } from '../src/data/traversees.js';
import { projectEvidence } from '../src/data/project-evidence.js';

test('every project has a bilingual evidence description and the assistant points to it', () => {
  assert.deepEqual(Object.keys(projectEvidence).sort(), collected.map(project => project.slug).sort());
  for (const [language, question, followUp] of [
    ['fr', 'Qu’est-ce qu’Armel a construit pour Mira ?', 'Ce que je peux vérifier'],
    ['en', 'What did Armel build for Mira?', 'What I can verify'],
  ]) {
    const role = answerGuide(question, language);
    assert.match(role.text, /Supabase/);
    const proof = answerGuide(followUp, language, { previousSubject: role.subject });
    assert.equal(proof.text, projectEvidence['delices-de-mira'][language]);
    assert.equal(proof.links[0].href, '/projets/delices-de-mira/#preuves');
  }
});

test('a short visit contains actionable, distinct demos and respects the selected language', () => {
  const fr = answerGuide('Par quoi commencer en deux minutes ?', 'fr');
  const en = answerGuide('Where should I start in two minutes?', 'en');
  assert.equal(fr.title, 'Deux minutes pour explorer');
  assert.equal(en.title, 'Two minutes to explore');
  const paths = en.sections.map(section => section.links[0].href);
  assert.equal(new Set(paths).size, 3);
  assert.deepEqual(paths, fr.sections.map(section => section.links[0].href));
});

test('ordinary identity questions separate the assistant from Armel in either language', () => {
  for (const question of ['qui est-tu?', 'Qui es-tu ?', 'Tu es qui exactement ?', 'T’es qui ?']) {
    assert.equal(guideReplyLanguage(question, 'en'), 'fr');
    assert.match(answerGuide(question, 'fr').text, /^Je suis l’assistant du portfolio d’Armel/);
  }
  assert.equal(guideReplyLanguage('Who are you?', 'fr'), 'en');
  assert.match(answerGuide('Who are you?', 'en').text, /^I’m Armel’s portfolio assistant/);
  assert.equal(answerGuide('Qui est Armel ?', 'fr').title, 'Armel KI');
  assert.equal(answerGuide('Who is Armel?', 'en').title, 'Armel KI');
});

test('an open-ended follow-up explains the previous project and points to evidence', () => {
  const project = answerGuide('Parle-moi d’Ankata', 'fr');
  for (const [question, language] of [['Dis-m’en plus', 'fr'], ['Tell me more', 'en']]) {
    const reply = answerGuide(question, language, { previousSubject: project.subject });
    assert.equal(reply.project, 'ankata');
    assert.match(reply.text, /Flutter/);
    assert.ok(reply.links.some(link => link.href === '/projets/ankata/#preuves'));
  }
  assert.match(answerGuide('Quelle est sa couleur préférée ?', 'fr', { previousSubject: project.subject }).text, /pas trouvé/);
});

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

test('prototype questions attribute the original and link to the documented archive', () => {
  const grill = collected.find(project => project.slug === 'grill-go');
  const question = answerGuide('Qui a créé Grill Go ?', 'fr');
  assert.equal(question.text, grill.prototypeOrigin.fr);
  assert.deepEqual(question.links.map(item => item.href), [
    projectHref('grill-go') + '#contribution',
    grill.demoUrl,
    grill.url,
  ]);
  const clothing = answerGuide('Who built Vêtements BF?', 'en');
  assert.match(clothing.text, /Lovable generated.*local copy/);
  assert.equal(clothing.links[0].href, projectHref('vetements-bf') + '#contribution');
  assert.equal(answerGuide('Can I try it?', 'en', { previousSubject: clothing.subject }).links[0].href,
    projectHref('vetements-bf') + '#captures');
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

test('named project comparisons keep each entry point and contribution attached to its project', () => {
  const compared = answerGuide('Compare TNS Prospector and Ankata. What can I try?', 'en');
  assert.deepEqual(compared.sections.map(section => section.title), ['TNS Prospector', 'Ankata']);
  assert.match(compared.sections[0].text, /create and move fictional milestones/);
  assert.match(compared.sections[1].text, /before ticketing or payment/);
  assert.equal(compared.sections[0].links[0].href, '/projets/tns-prospector/#jalon');
  assert.match(compared.sections[1].links[0].href, /\/ankata\/$/);

  const roles = answerGuide('Son rôle', 'fr', { previousSubject: compared.subject });
  assert.deepEqual(roles.sections.map(section => section.text), ['tns-prospector', 'ankata'].map(slug => caseStoryFor(slug).contribution.fr));
  assert.deepEqual(roles.sections.map(section => section.links[0].href), [
    '/projets/tns-prospector/#narrative-title',
    '/projets/ankata/#narrative-title',
  ]);
  const choices = answerGuide('Que puis-je tester sur Ankata ou Faso Pratique ?', 'fr');
  assert.deepEqual(choices.subject.ids, ['ankata', 'faso-pratique']);
});

test('questions about real data point to the documented scope of the public proof', () => {
  const care = answerGuide('Does AXIANE Care use real patient data?', 'en');
  assert.equal(care.project, 'axiane-cabinets');
  assert.match(care.text, /fictional data/);
  assert.equal(care.links[0].href, '/demos/axiane-care-soins/');
  const limits = answerGuide('Périmètre', 'fr', { currentProject: 'axinafa-ai' });
  assert.match(limits.text, /OCR, Mobile Money et LLM ne sont pas actifs/);
  assert.equal(limits.links[0].href, '/projets/axinafa-ai/#operation');
});

test('offline discovery distinguishes a stored guide from a replay and mobile discovery lists working proofs', () => {
  const offline = answerGuide('Quelle démo puis-je essayer hors ligne ?', 'fr');
  assert.deepEqual(offline.sections.map(section => section.title), ['Faso Pratique', 'Tondtenga']);
  assert.match(offline.sections[0].text, /copie/);
  assert.match(offline.sections[1].text, /rejeu/);
  assert.match(offline.sections[0].links[0].href, /\/faso-pratique\/guides\//);
  assert.equal(offline.sections[1].links[0].href, '/projets/tondtenga/#reprise');
  const mobile = answerGuide('What can I try on my phone?', 'en');
  assert.equal(mobile.title, 'Try on your phone');
  assert.equal(mobile.links.length, 3);
  assert.match(mobile.links[0].href, /\/ankata\/$/);
  assert.equal(answerGuide('Show me a mobile demo', 'en').title, 'Try on your phone');
});

test('natural questions about Flutter, contributions and what to explore next lead to specific evidence', () => {
  const flutter = answerGuide('Je veux une démo Flutter', 'fr');
  assert.deepEqual(flutter.links.map(item => item.href), [
    'https://armelki.github.io/Mon_Portfolio/ankata/',
    '/projets/mototigui/#dossier-vente',
    '/projets/tondtenga/#reprise',
  ]);
  const role = answerGuide('Qu’est-ce qu’Armel a fait sur MotoTigui ?', 'fr');
  assert.equal(role.text, caseStoryFor('mototigui').contribution.fr);
  assert.equal(role.links[0].href, '/projets/mototigui/#narrative-title');
  const next = answerGuide('What can I do next after Ankata?', 'en');
  assert.deepEqual(next.links.map(item => item.href), [
    '/projets/mototigui/#dossier-vente',
    '/bibliotheque/?attestation=24#attestation-24',
  ]);
  const training = answerGuide('Quelle formation liée à ce projet ?', 'fr', { previousSubject: next.subject });
  assert.deepEqual(training.links.map(item => item.href), ['/bibliotheque/?attestation=24#attestation-24']);
  const followup = answerGuide('Poursuivre la visite', 'fr', { previousSubject: next.subject });
  assert.equal(followup.links[0].href, '/projets/mototigui/#dossier-vente');
});
