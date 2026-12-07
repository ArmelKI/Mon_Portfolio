import { getText } from './projects.js';

const copy = (fr, en) => ({ fr, en });

export const caseStories = {
  ankata: {
    title: copy('Du choix du départ au billet', 'From choosing a departure to getting a ticket'),
    contribution: copy('J’ai développé la recherche Flutter et le choix d’une place, ainsi que l’API de réservation Express et les tests associés.', 'I built the Flutter search and seat selection, the Express booking API and the related tests.'),
    steps: [
      [copy('Comparer les départs', 'Compare departures'), copy('L’itinéraire et la date servent à trouver les départs, leurs tarifs et leur disponibilité.', 'The route and date determine which departures, fares and availability are shown.')],
      [copy('Choisir une place', 'Choose a seat'), copy('Le plan de l’autocar écarte les places occupées avant le récapitulatif.', 'The coach map marks occupied seats as unavailable before the summary.')],
      [copy('Retrouver sa réservation', 'Find your booking'), copy('Dans l’application complète, la réservation passe par l’API et le billet dispose d’un QR code.', 'In the full application, the booking goes through the API and the ticket has a QR code.')],
    ],
  },
  'tns-prospector': {
    title: copy('Après le rendez-vous client', 'After the client meeting'),
    contribution: copy('Dans ce projet d’équipe, j’ai travaillé sur la création des projets, les fiches de détail et le Kanban, notamment ses contrôles de création et de déplacement des jalons.', 'On this team project I worked on project creation, detail pages and the Kanban board, including its controls for adding and moving milestones.'),
    steps: [
      [copy('Rattacher au dossier', 'Link it to the project'), copy('Une échéance appartient à un projet client.', 'A milestone belongs to a client project.')],
      [copy('Déplacer le jalon', 'Move the milestone'), copy('Le tableau transmet le nouveau statut au serveur.', 'The board sends the new status to the server.')],
      [copy('Recharger pour vérifier', 'Reload to verify'), copy('Dans la démo, la modification subsiste dans la même session.', 'In the demo, the move survives a reload in the same session.')],
    ],
  },
  'axinafa-ai': {
    title: copy('Ce qui entre dans le pré-score', 'What goes into the preliminary score'),
    contribution: copy('J’ai développé le prototype du carnet, de la catégorisation des opérations jusqu’au pré-score détaillé et à l’export PDF.', 'I built the financial notebook prototype, from transaction classification to the detailed preliminary score and PDF export.'),
    factors: [
      { weight: 45, label: copy('Régularité', 'Consistency'), detail: copy('Variation des ventes entre les jours actifs.', 'Variation in sales across active days.') },
      { weight: 20, label: copy('Ancienneté', 'Time in business'), detail: copy('Durée d’activité déclarée.', 'Reported time in business.') },
      { weight: 35, label: copy('Volume', 'Sales volume'), detail: copy('Chiffre d’affaires sur la période.', 'Total revenue over the period.') },
    ],
  },
  'axiane-cabinets': {
    title: copy('Le même passage, plusieurs équipes', 'One visit, several teams'),
    contribution: copy('J’ai travaillé sur le rattachement au passage des demandes d’examens, des ordonnances et de la caisse. Les écrans ci-dessus montrent trois espaces professionnels en recette.', 'I worked on linking exam requests, prescriptions and checkout to a visit. The screens above show three of the professional workspaces in staging.'),
    steps: [
      [copy('Accueil', 'Reception'), copy('Le patient est attendu ou se présente au guichet. Son passage sert de référence pour la suite.', 'The patient has an appointment or arrives at reception. Their visit provides a reference for the next steps.')],
      [copy('Prise en charge', 'Care'), copy('La consultation peut transmettre une demande au laboratoire ou une ordonnance à la pharmacie.', 'The consultation can send a lab request or a prescription to the pharmacy.')],
      [copy('Clôture', 'Checkout'), copy('La visite guidée suit aussi la caisse puis la remise d’un document.', 'The walkthrough also follows checkout and document handover.')],
    ],
  },
};

export const caseStoryFor = slug => Object.hasOwn(caseStories, slug) ? caseStories[slug] : undefined;

export function caseStoryText(story, language) {
  return [
    getText(story.contribution, language),
    ...(story.steps ?? []).map(([title, detail]) => `${getText(title, language)}. ${getText(detail, language)}`),
    ...(story.factors ?? []).map(({ weight, label, detail }) => `${getText(label, language)} · ${weight} %. ${getText(detail, language)}`),
  ];
}
