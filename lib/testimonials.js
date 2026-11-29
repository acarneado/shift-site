// Source unique de vérité pour tous les témoignages du site. `text` est le
// texte complet et fait foi partout — jamais de paraphrase ni de coupure
// improvisée d'une page à l'autre (voir l'incident corrigé le 09/09/2026 :
// Tristan, Hugo et Camille P. avaient chacun une version tronquée sur
// l'Accueil qui ne correspondait à aucune phrase réelle du témoignage).
// `shortText`, quand il existe, est un extrait volontaire — une ou
// plusieurs phrases complètes prises telles quelles dans `text` (jamais
// une phrase coupée en cours de route ou reformulée) — réservé au
// carrousel resserré de l'accueil.
// `type` : libellé de l'accompagnement concerné, affiché sur la carte
// (doit reprendre exactement le nom de l'offre tel qu'utilisé ailleurs sur
// le site : "Coaching individuel", "Atelier théâtre", "Formations").
// `theme` : sujet précis traité pendant la séance/l'atelier (quand le texte
// du témoignage ne le rend pas évident par lui-même) — affiché à côté du
// type, plutôt que de retoucher la citation elle-même.
// `name` : prénom seul, sans initiale de nom de famille (règle du
// 29/11/2026).
export const TESTIMONIALS = {
  hugo: {
    name: "Hugo",
    type: "Coaching individuel",
    theme: "Posture managériale",
    text: "Alexandre m'a d'abord aidé à comprendre pourquoi cet objectif était important pour moi, quelles étaient mes motivations profondes pour ce rôle de manager. Ensuite, nous sommes partis de cas concrets pour lister des idées et faire évoluer mon style de management dans la bonne direction. Trois séances ont suffi pour que je me sente aujourd'hui mieux équipé sur ce sujet.",
    shortText: "Trois séances ont suffi pour que je me sente aujourd'hui mieux équipé sur ce sujet.",
  },
  paulineP: {
    name: "Pauline",
    type: "Atelier théâtre",
    theme: "Confiance en soi",
    text: "J'ai cassé des barrières mentales que je m'étais créées. Ça m'a permis de prendre confiance en moi.",
  },
  mathiasV: {
    name: "Mathias",
    type: "Atelier théâtre",
    theme: "Lâcher-prise et improvisation",
    text: "On apprend à accepter les regards, à s'en libérer pour avoir plus d'espace dédié à la création, à l'improvisation, au développement de sa pensée en direct.",
  },
  tristan: {
    name: "Tristan",
    type: "Atelier théâtre",
    theme: "Prise de parole",
    text: "Un chouette moment, fun et libre, pour prendre la parole devant les autres. J'en suis ressorti plus serein dans ma façon de m'exprimer, et en plus, je me suis amusé.",
    shortText: "Un chouette moment, fun et libre, pour prendre la parole devant les autres.",
  },
  pierreL: {
    name: "Pierre",
    type: "Atelier théâtre",
    theme: "Prise de parole",
    text: "J'ai amélioré ma capacité à prendre la parole en public, à me détacher de la peur du jugement.",
  },
  rayanR: {
    name: "Rayan",
    type: "Atelier théâtre",
    theme: "Lâcher-prise et improvisation",
    text: "J'arrive à plus me lâcher dans des contextes d'improvisation, et j'ai le goût d'y revenir !",
  },
  atelierAnonyme: {
    name: "Une personne accompagnée en atelier expérientiel / théâtre",
    type: "Atelier théâtre",
    theme: "Gestion du stress et des émotions",
    text: "Par le biais des exercices de théâtre animés par Alexandre, j'arrivais à me recentrer avec moi-même, évacuer le stress, canaliser mes émotions et mieux les communiquer.",
  },
  christopherW: {
    name: "Christopher",
    type: "Atelier théâtre",
    theme: "Confiance et lâcher-prise",
    text: "Ça m'a permis d'oser davantage, d'avoir moins peur du ridicule, de travailler mon imagination et mon improvisation.",
  },
  camilleP: {
    name: "Camille",
    type: "Coaching individuel",
    theme: "Confiance en soi",
    text: "J'ai vraiment compris la force des petites actions et des « petits pas » pour m'amener vers un objectif. Encore aujourd'hui, dès que le doute s'installe, je me pousse à agir et je calibre ces actions de la bonne façon.",
    shortText: "J'ai vraiment compris la force des petites actions et des « petits pas » pour m'amener vers un objectif.",
  },
  mary: {
    name: "Mary",
    type: "Coaching individuel",
    theme: "Équilibre de vie et gestion émotionnelle",
    text: "J'ai l'impression d'avoir grandi et d'être devenue un peu plus adulte. J'ai appris à ne pas laisser un de mes domaines de vie sacrifier les autres, et à prendre plus de recul sur les situations avant de réagir émotionnellement.",
  },
  victorG: {
    name: "Victor",
    type: "Formations",
    theme: "Prise de parole & langage non-verbal",
    text: "Les jeux de rôles et mises en situation et les conseils pour s'améliorer en live !",
  },
  sarahT: {
    name: "Sarah",
    type: "Formations",
    theme: "Prise de parole & langage non-verbal",
    text: "Merci pour cette super formation bienveillante, toujours agréable de couper du rush de sa mission avec un temps dédié où on se focus sur un seul sujet à fond avec un rythme normal. Ça fait beaucoup de bien au moral et c'est utile car on repart avec de nouveaux bagages à utiliser pour la suite.",
    shortText: "Ça fait beaucoup de bien au moral et c'est utile car on repart avec de nouveaux bagages à utiliser pour la suite.",
  },
  anneClaireG: {
    name: "Anne-Claire",
    type: "Formations",
    theme: "Prise de parole & langage non-verbal",
    text: "La pratique, on voit nettement la différence à la fin de la journée. J'ai particulièrement apprécié les exercices pour voir les choses à ne PAS faire, ça permet vraiment de voir ce qui ne va pas.",
  },
};
