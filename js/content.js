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
  rsvpDeadline: "[date limite à confirmer]",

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
    gallery: [
      { src: "assets/photos/save-the-date.jpg", alt: "Le faire-part Save the Date" },
      { src: "assets/photos/mariee.jpg", alt: "La mariée, bouquet blanc à la main" },
      { src: "assets/photos/bouquet.jpg", alt: "Bouquet de roses devant le cœur de fleurs" },
      { src: "assets/photos/bague.jpg", alt: "La bague au doigt" },
      { src: "assets/photos/chutes-ensemble.jpg", alt: "Devant les chutes" },
      { src: "assets/photos/soiree.jpg", alt: "Sourires en soirée" },
      { src: "assets/photos/coeur-fleurs.jpg", alt: "Le cœur de fleurs blanches" },
      { src: "assets/photos/vieux-quebec.jpg", alt: "Dans les jardins du Vieux-Québec" },
      { src: "assets/photos/famille.jpg", alt: "Avec la famille" },
      { src: "assets/photos/elle.jpg", alt: "Elle, rayonnante" },
      { src: "assets/photos/temoins.jpg", alt: "Avec les témoins" },
      { src: "assets/photos/belvedere.jpg", alt: "Main dans la main au belvédère" },
      { src: "assets/photos/lui.jpg", alt: "Lui, élégant" },
    ],
  },

  // Each chapter gets a photo. Years and texts are placeholders for the couple to fill in.
  story: [
    { year: "[2019]", title: "Nous deux", text: "[Quelques phrases sur votre rencontre.]", photo: "assets/photos/nous-deux.jpg" },
    { year: "[2024]", title: "Nos aventures", text: "[Le Québec, les chutes, les souvenirs que vous aimez.]", photo: "assets/photos/quebec-chutes.jpg" },
    { year: "[2025]", title: "La demande", text: "[Un cœur de fleurs, une question… et un grand oui.]", photo: "assets/photos/la-demande.jpg" },
    { year: "[2026]", title: "Le premier « oui »", text: "[À confirmer : mariage civil ? Racontez ce moment.]", photo: "assets/photos/signature.jpg" },
  ],

  // Each event points at a venue by id (see venues below).
  events: [
    { day: "24", month: "décembre 2026", weekday: "Jeudi", time: "14h00", title: "Dot", venue: "dot" },
    { day: "26", month: "décembre 2026", weekday: "Samedi", time: "14h00", title: "Bénédiction nuptiale", venue: "prodiges" },
    { day: "26", month: "décembre 2026", weekday: "Samedi", time: "[heure à confirmer]", title: "Cocktail dînatoire", venue: "prodiges" },
  ],

  venues: [
    {
      id: "dot",
      name: "Ngousso · Hôpital Général",
      address: "Quartier Ngousso, près de l'Hôpital Général, Yaoundé",
      mapQuery: "Hôpital Général de Yaoundé, Ngousso",
      shareUrl: "", // paste a Google Maps share link here for an exact pin
      notes: "[Repère précis du lieu de la Dot à confirmer.]",
    },
    {
      id: "prodiges",
      name: "Prodiges Hôtel",
      address: "Carrefour Monti, Yaoundé",
      mapQuery: "Prodiges Hôtel, Yaoundé, Cameroun",
      shareUrl: "https://share.google/LWtVq31PT44wWwgu8",
      notes: "[Parking, repères pour trouver l'hôtel, conseils taxi…]",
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
    { q: "Les enfants sont-ils les bienvenus ?", a: "[Votre réponse ici.]" },
    { q: "Où dormir ?", a: "Des chambres sont réservables au Prodiges Hôtel auprès de Sandra (voir la rubrique Hébergement)." },
    { q: "J'ai des restrictions alimentaires", a: "Indiquez-les dans le formulaire RSVP, nous nous en occuperons." },
  ],

  registry: {
    intro: "[Votre présence est notre plus beau cadeau. Si vous souhaitez nous gâter, voici quelques idées.]",
    links: [
      // { label: "Liste de mariage", url: "https://..." },
    ],
  },
};
