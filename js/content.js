/*
 * content.js: every word, date, phone number and photo on the site lives here.
 * To update the site, edit this file, commit, and push. You never need to touch the HTML.
 * Anything in [CROCHETS] is a placeholder waiting for real details.
 */
window.WEDDING = {
  couple: {
    partner1: "Urielle",
    partner2: "Christel",
    fullNames: "Urielle Nya Nfangda & Djoukam Moumbe Christel",
    hashtag: "#UrielleEtChristel",
  },

  // Countdown target: the Bénédiction nuptiale. ISO 8601 with Cameroon's offset (+01:00).
  date: "2026-12-26T14:00:00+01:00",
  dateLabel: "24 & 26 décembre 2026",
  cityLabel: "Yaoundé, Cameroun",
  rsvpDeadline: "18 décembre 2026",

  verse: {
    title: "Ében-Ézer",
    text: "Jusqu'ici, l'Éternel nous a secourus.",
    ref: "1 Samuel 7:12",
  },

  // Photos live in assets/photos/ (resized to ~1400px, ~150 KB each).
  photos: {
    hero: "assets/photos/hero-demande.jpg",
    // Full-width photo band between "Programme" and "Lieu".
    band: { src: "assets/photos/quebec-chateau.jpg", caption: "Et l'aventure continue… à deux." },
    // caption: "..." shows a label on the photo and in the enlarged view.
    // featured: true puts the photo large, above the rest of the gallery.
    gallery: [
      { src: "assets/photos/save-the-date.jpg", alt: "Le faire-part Save the Date" },
      { src: "assets/photos/portrait-couple.jpg", alt: "Les mariés, main dans la main" },
      { src: "assets/photos/mariee.jpg", alt: "La mariée, bouquet blanc à la main" },
      { src: "assets/photos/ceremonie.jpg", alt: "La cérémonie civile" },
      { src: "assets/photos/bouquet.jpg", alt: "Bouquet de roses devant le cœur de fleurs" },
      { src: "assets/photos/priere.jpg", alt: "Un moment de prière" },
      { src: "assets/photos/bague.jpg", alt: "La bague au doigt" },
      { src: "assets/photos/soiree.jpg", alt: "Sourires en soirée" },
      { src: "assets/photos/echange-regards.jpg", alt: "Échange de regards pendant la cérémonie" },
      { src: "assets/photos/coeur-fleurs.jpg", alt: "Le cœur de fleurs blanches" },
      { src: "assets/photos/temoins-maries.jpg", alt: "Les mariés entourés de leurs témoins", caption: "Les témoins des mariés", featured: true },
      { src: "assets/photos/lecture-acte.jpg", alt: "L'officiante lit, les mariés écoutent" },
      { src: "assets/photos/elle.jpg", alt: "Elle, rayonnante" },
      { src: "assets/photos/officiant.jpg", alt: "Les mariés avec l'officiant d'état civil", caption: "Officiant d'état civil", featured: true },
      { src: "assets/photos/toast.jpg", alt: "Le toast des mariés" },
      { src: "assets/photos/belvedere.jpg", alt: "Main dans la main au belvédère" },
      { src: "assets/photos/joie-nb.jpg", alt: "Les bras levés, en noir et blanc" },
      { src: "assets/photos/lui.jpg", alt: "Lui, élégant" },
    ],
  },

  // Each chapter: a label, a title, a photo, and its paragraphs.
  // A paragraph written as { quote: "..." } is shown as a gold pull quote.
  // Chapters with more than 3 paragraphs get a "Lire la suite" button.
  // highlight: { src, alt, caption } adds a framed photo under the text.
  story: [
    {
      label: "Chapitre I · Septembre 2025",
      title: "Là où tout a commencé…",
      photo: "assets/photos/nous-deux.jpg",
      paragraphs: [
        "Septembre 2025. Nous avions déjà appris à nous connaître au fil de nos conversations téléphoniques, mais il nous restait encore à découvrir ce que donnerait une rencontre en personne. C'est au Centre Rideau, à Ottawa, que ce premier rendez-vous eut lieu.",
        "Et quelle belle surprise ! Dès les premiers instants, une complicité naturelle s'est installée entre nous. Les échanges étaient fluides, les conversations interminables et le temps semblait passer bien trop vite. Autour d'un repas chinois, nous avons partagé bien plus qu'un simple déjeuner : un moment de découverte, de rires et de rapprochement.",
        "Nous avions presque le réflexe de vouloir arrêter le temps. Les photos s'enchaînaient, comme si nous savions déjà que ces instants auraient une valeur particulière dans les souvenirs que nous allions construire. Nous voulions tout garder, chaque image, chaque sourire, chaque petit moment de cette journée.",
        "Christel avait même pensé à apporter une attention particulière : un chapeau identique au sien pour Urielle. Nous voilà déjà assortis ! Et lorsque la température s'est faite plus fraîche, il lui a naturellement proposé son pull. Ces gestes, simples en apparence, n'ont pas échappé à Urielle. Elle découvrait déjà chez Christel un homme attentionné, protecteur, doté d'un véritable sens de l'écoute et de cette présence rassurante qui la marquait tant.",
        "Au moment de nous quitter, nous avions déjà hâte de nous retrouver le lendemain, à l'occasion d'un programme de prière qui accueillait l'évangéliste Chris NDIKUMANA (Kanguka). Mais avant même de nous séparer, une parole allait particulièrement marquer cette soirée. Christel confia à Urielle que, si les choses continuaient ainsi, il ne souhaitait pas que leurs fiançailles tardent. Une intention exprimée dès les premiers jours, qu'il allait par la suite honorer.",
        "Aujourd'hui, lorsque nous repensons à cette journée, nous retrouvons avec tendresse ces petits détails qui nous font sourire : un repas chinois, des photos à n'en plus finir, deux chapeaux identiques et un pull prêté pour affronter le froid d'Ottawa.",
        "Nous ne savions pas encore tout ce que les jours à venir nous réserveraient, mais nous étions loin d'imaginer que cette première rencontre deviendrait le premier chapitre d'une si belle aventure.",
        "Et pour cette histoire, pour le chemin parcouru et pour celui qui s'ouvre devant nous, nous rendons grâce à Dieu.",
      ],
    },
    {
      label: "Chapitre II",
      title: "Nos aventures",
      photo: "assets/photos/quebec-chutes.jpg",
      highlight: { src: "assets/photos/centre-emci.jpg", alt: "Les mariés devant le Centre EMCI", caption: "Visite du centre EMCI" },
      paragraphs: [
        "Notre première escapade nous a conduits aux chutes du Niagara, suivie d'une belle découverte du Vieux-Québec et des chutes Montmorency. Nous avons ensuite prolongé nos découvertes par une visite au siège d'EMCI TV.",
        "De ces escapades, nous gardons bien plus que de jolies photos. Nous nous souvenons des découvertes partagées, des fous rires, des petits jeux, des pauses gourmandes autour de quelques sucreries et de ces conversations qui rendent chaque moment encore plus agréable. Nous avons cette joie de pouvoir être nous-mêmes, de nous amuser et de savourer ensemble les petites choses qui font le bonheur d'être à deux.",
      ],
    },
    {
      label: "Chapitre III · 3 septembre",
      title: "La demande",
      photo: "assets/photos/la-demande.jpg",
      paragraphs: [
        "Le 3 septembre, jour de l'anniversaire d'Urielle, Christel avait préparé une surprise bien particulière. En coulisses, tout avait été soigneusement organisé avec la complicité de leurs proches, sans qu'Urielle ne se doute de ce qui l'attendait.",
        "La surprise fut une réussite ! Ce qui devait être une belle célébration d'anniversaire s'est transformé en un souvenir encore plus précieux. Un cœur de fleurs, une question inattendue et, au milieu de l'émotion, un grand « OUI » !",
        "Une date, deux occasions de célébrer et un souvenir que nous garderons précieusement.",
      ],
    },
    {
      label: "Chapitre IV",
      title: "Le premier « oui »",
      photo: "assets/photos/signature.jpg",
      paragraphs: [
        "Lorsque nous repensons à notre histoire, nous ne pouvons que rendre grâce à Dieu. De nos premiers échanges jusqu'à cet engagement, nous avons vu Sa main à chaque étape du processus. Nous avons été témoins de Son amour, de Sa grâce et surtout de Son intention dans la manière dont Il a conduit notre histoire. Rien n'a été laissé au hasard. À travers les rencontres, les circonstances et les différentes étapes de notre parcours, nous avons vu Sa fidélité se manifester et Son œuvre prendre forme dans nos vies.",
        "Ce mariage civil représente bien plus qu'une union célébrée : il est une nouvelle occasion de témoigner de la bonté de Dieu et de reconnaître Celui qui nous a conduits jusqu'ici.",
        "La cérémonie a été célébrée par la pasteure Vanessa Turpin, accompagnée de son époux, le pasteur Mathieu Turpin. Leur présence et la bénédiction qu'ils ont prononcée sur notre union ont été pour nous une véritable grâce. Nous avons particulièrement apprécié de pouvoir vivre ce moment avec eux et de recevoir leur bénédiction au commencement de notre vie d'époux.",
        { quote: "Ében-Ézer : jusqu'ici, l'Éternel nous a secourus." },
        "Ce premier « oui » est chargé de reconnaissance. Il nous rappelle le chemin parcouru, les grâces reçues et toutes ces attentions de Dieu qui, parfois dans les détails les plus simples, nous ont rappelé combien Il était présent et intentionnel dans notre histoire. Nous regardons le chemin parcouru avec gratitude et celui qui s'ouvre devant nous avec confiance, sachant que Celui qui a commencé cette œuvre saura nous accompagner dans la suite.",
        "À Dieu seul reviennent toute la gloire et toute la reconnaissance. Si nous sommes arrivés jusqu'ici, c'est par Son amour et par Sa grâce.",
      ],
    },
  ],

  // Each event points at a venue by id (see venues below).
  // Urielle's drawings, shown after the story. Click one to see it large.
  drawings: {
    intro: "Quand Urielle vivait à Toronto, elle dessinait des pages pour Christel et les lui envoyait. Les voici.",
    // Christel's words about the drawings, shown below them. One string per paragraph.
    story: [
      "Durant notre processus, ces trois images ont fait partie de ces petites attentions qui rendaient nos moments encore plus beaux et donnaient une dimension particulière à notre histoire. À travers elles, Urielle savait transformer de simples illustrations en véritables messages d'amour, d'encouragement et de foi. Elles me rappellent cet amour qui me fortifiait dans les défis de mes études, de ma foi et de mon quotidien.",
      "De la clé à molette qui m'encourageait à ne jamais abandonner en mécanique, au bécher qui me rappelait la patience et la persévérance en chimie, jusqu'à l'ordinateur qui faisait un clin d'œil à ma vocation, elle trouvait toujours une manière originale de me montrer qu'elle croyait en moi. Les mains enlacées, accompagnées des mots « Always with you », exprimaient son soutien, notre complicité et sa volonté de rester à mes côtés.",
      "Ces illustrations évoquent aussi les battements de notre histoire, ses émotions, ses épreuves et ses joies, avec ce cœur qui rappelle que l'amour demeure au centre de tout. Les mots « The Lord has done » traduisent notre reconnaissance envers Dieu, l'auteur de cette belle rencontre.",
      "Elles retracent également notre cheminement, depuis ce premier message échangé entre Ottawa et la région de Niagara, en passant par la distance, les prières, les rapprochements et les projets, jusqu'à cette alliance. La corde à trois fils symbolise justement notre conviction profonde : Jésus-Christ doit demeurer au centre de notre union, car, comme le rappelle Ecclésiaste 4:12, « la corde à trois fils ne se rompt pas facilement ».",
      "Réunies, ces trois images racontent une seule et même histoire : celle d'un amour qui encourage, qui grandit dans la foi, qui reconnaît la grâce de Dieu et qui choisit de construire avec Lui. Aujourd'hui, elles nous rappellent combien Dieu a été présent à chaque étape de notre parcours.",
      "Merci Jésus pour cette belle histoire !",
    ],
    items: [
      { src: "assets/photos/dessin-notre-histoire.jpg", ratio: 0.774, alt: "Dessin : notre histoire, du premier message au mariage", caption: "Notre histoire" },
      { src: "assets/photos/dessin-ingenieur.jpg", ratio: 1.348, alt: "Dessin : la clé, le bécher et l'ordinateur de l'ingénieur Christel", caption: "Pour mon ingénieur" },
      { src: "assets/photos/dessin-je-pense-a-toi.jpg", ratio: 1, alt: "Dessin : un électrocardiogramme et un cœur, « Je pense à toi »", caption: "Je pense à toi" },
    ],
  },

  events: [
    { day: "24", month: "décembre 2026", weekday: "Jeudi", time: "14h00", title: "Dot", venue: "dot" },
    { day: "26", month: "décembre 2026", weekday: "Samedi", time: "14h00", title: "Bénédiction nuptiale", venue: "prodiges" },
    { day: "26", month: "décembre 2026", weekday: "Samedi", time: "Juste après la bénédiction", title: "Cocktail dînatoire", venue: "prodiges" },
  ],

  venues: [
    {
      id: "dot",
      name: "Ngousso · Hôpital Général",
      address: "Ngousso, Hôpital Général : entrée pharmacie bleue",
      mapQuery: "Hôpital Général de Yaoundé, Ngousso",
      shareUrl: "", // paste a Google Maps share link here for an exact pin
      notes: "Domicile des parents de la mariée.",
    },
    {
      id: "prodiges",
      name: "Prodiges Hôtel",
      address: "Carrefour Monti, Yaoundé",
      mapQuery: "Prodiges Hôtel, Yaoundé, Cameroun",
      shareUrl: "https://share.google/LWtVq31PT44wWwgu8",
      notes: "",
    },
  ],

  lodging: {
    text: "Des chambres sont disponibles au Prodiges Hôtel pour les invités. Réservez directement auprès de Sandra.",
    contact: { name: "Sandra (Prodiges Hôtel)", phone: "+237 6 73 47 06 61" },
  },

  // People to contact for any question about the wedding.
  contacts: [
    { name: "Fabrice", phone: "+237 6 94 33 50 20" },
    { name: "Willy", phone: "+237 6 97 83 15 93" },
  ],

  dressCode: "Thème : vert émeraude, blanc et or royal.",

  faq: [
    { q: "Puis-je venir accompagné(e) ?", a: "[Votre invitation précise les personnes conviées. Contactez-nous en cas de doute.]" },
    { q: "Où dormir ?", a: "Des chambres sont réservables au Prodiges Hôtel auprès de Sandra (voir la rubrique Hébergement)." },
    { q: "J'ai des restrictions alimentaires", a: "Indiquez-les dans le formulaire RSVP, nous nous en occuperons." },
  ],

  registry: {
    // One string per paragraph.
    intro: [
      "Votre présence à nos côtés est, avant tout, le plus beau des cadeaux.",
      "Toutefois, si vous souhaitez témoigner votre affection à travers une attention particulière, nous avons préparé une petite liste de cadeaux pour vous inspirer.",
      "Vous la trouverez en cliquant sur le lien ci-dessous. Merci de contribuer, à votre manière, à rendre cette belle aventure encore plus mémorable !",
    ],
    // Shown as numbered steps above the button.
    steps: [
      "Ouvrez notre liste sur Amazon.ca et choisissez un cadeau.",
      "À la livraison, gardez l'adresse de notre liste : elle reste masquée, et Amazon nous l'envoie directement chez nous, au Canada.",
      "Rien à apporter le jour J. Ajoutez un message cadeau pour que nous sachions de qui il vient.",
    ],
    links: [
      { label: "Voir notre liste sur Amazon", url: "https://www.amazon.ca/wedding/guest-view/Y5H20YBZEAP8" },
    ],
  },
};
