/*
 * content.js: every word, date, phone number and photo on the site lives here.
 * To update the site, edit this file, commit, and push. You never need to touch the HTML.
 * Anything in [CROCHETS] is a placeholder waiting for real details.
 */
window.WEDDING = {
  couple: {
    partner1: "[Prénom 1]",
    partner2: "[Prénom 2]",
    hashtag: "#[NotreHashtag]",
  },

  // ISO 8601 with the venue's UTC offset (Cameroon = +01:00) so the countdown is right for every guest.
  date: "2027-06-19T14:00:00+01:00",
  dateLabel: "[Samedi 19 juin 2027]",
  cityLabel: "Yaoundé, Cameroun",
  rsvpDeadline: "[1er mai 2027]",

  // Photos: drop files in assets/photos/ and list them here.
  photos: {
    hero: "assets/photos/hero.jpg",
    gallery: [
      // { src: "assets/photos/IMG-20261203-WA0002.jpg", alt: "Décrivez le moment" },
    ],
  },

  story: [
    { year: "[2019]", title: "Notre rencontre", text: "[Quelques phrases sur le jour où vous vous êtes rencontrés.]", photo: "" },
    { year: "[2022]", title: "Notre première aventure", text: "[Un voyage, un souvenir que vous aimez tous les deux.]", photo: "" },
    { year: "[2026]", title: "La demande", text: "[Où, comment, et qui a pleuré en premier.]", photo: "" },
  ],

  // The two ceremonies the couple asked for. Both take place at the venue below.
  ceremonies: [
    { time: "[14h00]", title: "Bénédiction nuptiale", text: "[Détails : salle, arrivée des invités…]" },
    { time: "[18h00]", title: "Cocktail dînatoire", text: "[Détails : animation, dîner, soirée…]" },
  ],

  venue: {
    name: "Prodiges Hôtel",
    address: "Carrefour Monti, Yaoundé, Cameroun",
    // The exact pin the couple shared. Used for the "Ouvrir dans Google Maps" button.
    shareUrl: "https://share.google/LWtVq31PT44wWwgu8",
    // Text query used for the embedded map, the directions link and Waze.
    mapQuery: "Prodiges Hôtel, Yaoundé, Cameroun",
    notes: "[Parking, repères pour trouver l'hôtel, conseils taxi…]",
  },

  lodging: {
    text: "Des chambres sont disponibles au Prodiges Hôtel pour les invités. Réservez directement auprès de Sandra.",
    contact: { name: "Sandra (Prodiges Hôtel)", phone: "+237 6 73 47 06 61" },
  },

  // People to contact for any question about the wedding.
  contacts: [
    { name: "Fabrice", phone: "+237 6 94 33 50 20" },
    { name: "Willy", phone: "+237 6 97 83 15 93" },
  ],

  dressCode: "Thème : vert émeraude, blanc et or royal. [Précisez la tenue souhaitée.]",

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
