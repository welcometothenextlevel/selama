/*
  Avis Google de SELAMA Advisory – Compliance & Admin Solutions
  Transcrits mot pour mot depuis les captures d'écran de la fiche Google (prises le 2 décembre 2026).
  Ne pas corriger, raccourcir, traduire ni réécrire. Ne jamais ajouter d'avis inventé.

  Champs :
  - author        : nom tel qu'affiché sur Google
  - displayName   : prénom + initiale du nom, affiché sur le site
  - rating        : note sur 5
  - dateShown     : date relative telle qu'affichée sur Google au moment de la capture
  - dateApprox    : mois estimé (AAAA-MM) à partir de dateShown et de la date de capture
  - text          : texte original de l'avis, exact (null si l'avis ne contient qu'une note)
  - showOnSite    : false si l'avis n'a pas de texte original en français à afficher

  TODO : l'avis de Jutta Gräfin Finck v.Finckenstein est rédigé en allemand. Google n'affichait
  que sa traduction automatique anglaise ; récupérer le texte original (bouton « See original »)
  pour pouvoir l'afficher. En attendant, il compte dans la note globale mais n'est pas affiché.
*/
window.SELAMA_REVIEWS = {
  source: "Google",
  capturedOn: "2026-12-02",
  // Note globale et nombre total d'avis affichés par Google sur la fiche
  overallRating: 5.0,
  totalReviews: 7,
  reviews: [
    {
      author: "Rover Oliver Muñoz Amari",
      displayName: "Rover Oliver M.",
      rating: 5,
      dateShown: "3 days ago",
      dateApprox: "2026-11",
      text: "Grâce à SELAMA Advisory, j'ai enfin pu régler des litiges qui traînaient avec l'Office des faillites, l'Office des poursuites et l'Administration fiscale cantonale de Genève. M. Selama a analysé mon dossier avec rigueur, s'est chargé des échanges et des courriers avec chaque administration et a trouvé des solutions concrètes. Il a toujours été disponible, respectueux et transparent. Je me sens aujourd'hui soulagé et serein. Je recommande vivement SELAMA Advisory à toute personne confrontée à des difficultés administratives en Suisse.",
      showOnSite: true
    },
    {
      author: "smartsécurité",
      displayName: "smartsécurité",
      rating: 5,
      dateShown: "6 months ago",
      dateApprox: "2026-06",
      text: "J’ai bénéficié des conseils de SELAMA ADVISORY – Compliance & Admin Solutions lors de mon arrivée à Genève, et je recommande vivement leurs services.\nL’accompagnement a été professionnel, clair et humain. Farhat SELAMA m’a apporté une aide précieuse pour mieux comprendre les démarches administratives, les obligations locales et les premières étapes à suivre pour m’installer et avancer sereinement à Genève.\nUne fiduciaire indépendante sérieuse, disponible et à l’écoute, avec une vraie expertise en conseil, administration, compliance et accompagnement des entrepreneurs à Genève.\nJe recommande SELAMA ADVISORY à toute personne ou entreprise recherchant un accompagnement fiable, structuré et professionnel en Suisse.",
      showOnSite: true
    },
    {
      author: "Samir Ouguergouz",
      displayName: "Samir O.",
      rating: 5,
      dateShown: "6 months ago",
      dateApprox: "2026-06",
      text: "Une fiduciaire indépendante à Genève qui maîtrise parfaitement les normes LBA, FINMA, KYC et AML. Disponible, réactif et d'une grande discrétion. Je recommande vivement SELAMA Advisory pour tout besoin en compliance, conformité réglementaire ou fiduciaire en Suisse romande.",
      showOnSite: true
    },
    {
      author: "Justin Caburet",
      displayName: "Justin C.",
      rating: 5,
      dateShown: "Edited 7 months ago",
      dateApprox: "2026-05",
      text: "J'ai été accompagné par SELAMA ADVISORY sur plusieurs sujets : le retrait de mon 2ème pilier, ma prévoyance et la création de mon entreprise. Chaque fois, les conseils étaient clairs, adaptés et très utiles. Un interlocuteur polyvalent et de confiance en Suisse. Je recommande vivement !",
      showOnSite: true
    },
    {
      author: "Selym",
      displayName: "Selym",
      rating: 5,
      dateShown: "3 days ago",
      dateApprox: "2026-11",
      text: "Très compétent, beau de contact et de solution",
      showOnSite: true
    },
    {
      author: "Jutta Gräfin Finck v.Finckenstein",
      displayName: "Jutta G.",
      rating: 5,
      dateShown: "2 hours ago",
      dateApprox: "2026-12",
      // Traduction automatique de Google (original en allemand non visible sur la capture) :
      text: "Excellent service and great communication!!! 5 stars!!!!!",
      translatedByGoogle: true,
      originalLanguage: "de",
      showOnSite: false
    },
    {
      author: "Diene Martin",
      displayName: "Diene M.",
      rating: 5,
      dateShown: "3 days ago",
      dateApprox: "2026-11",
      text: null,
      showOnSite: false
    }
  ]
};
