/*
 * content.js: every word, date and photo on the site lives here.
 * To update the site, edit this file, commit, and push. You never need to touch the HTML.
 * Anything in [BRACKETS] is a placeholder waiting for real details.
 */
window.WEDDING = {
  couple: {
    partner1: "[Partner One]",
    partner2: "[Partner Two]",
    hashtag: "#[OurHashtag]",
  },

  // ISO 8601 with the venue's UTC offset, so the countdown is right for every guest.
  date: "2027-06-19T15:00:00-04:00",
  dateLabel: "[Saturday, June 19, 2027]",
  cityLabel: "[City, Province]",
  rsvpDeadline: "[May 1, 2027]",

  // Photos: drop files in assets/photos/ and list them here.
  photos: {
    hero: "assets/photos/hero.jpg",
    gallery: [
      // { src: "assets/photos/IMG-20261203-WA0002.jpg", alt: "Describe the moment" },
    ],
  },

  story: [
    { year: "[2019]", title: "How we met", text: "[A few sentences about the day you met.]", photo: "" },
    { year: "[2022]", title: "The first adventure", text: "[A trip, a move, a memory you both love.]", photo: "" },
    { year: "[2026]", title: "The proposal", text: "[Where, how, and who cried first.]", photo: "" },
  ],

  schedule: [
    { time: "[2:30 PM]", title: "Guests arrive", place: "[Ceremony venue]" },
    { time: "[3:00 PM]", title: "Ceremony", place: "[Ceremony venue]" },
    { time: "[4:00 PM]", title: "Cocktail hour", place: "[Garden terrace]" },
    { time: "[6:00 PM]", title: "Dinner & speeches", place: "[Reception hall]" },
    { time: "[8:30 PM]", title: "Dancing", place: "[Reception hall]" },
  ],

  venue: {
    name: "[Venue name]",
    address: "[123 Street Name, City, Province]",
    // Google Maps > Share > Embed a map > copy only the src="..." URL.
    mapEmbedUrl: "",
    notes: "[Parking, shuttle, or transit details.]",
    hotels: [
      { name: "[Hotel name]", detail: "[Room block code / distance from venue]", url: "" },
    ],
  },

  dressCode: "[Garden formal: suits and dresses, comfortable shoes for grass.]",

  faq: [
    { q: "Can I bring a plus-one?", a: "[Your invitation lists everyone included. Reach out if you have questions.]" },
    { q: "Are kids welcome?", a: "[Your answer here.]" },
    { q: "Is the venue accessible?", a: "[Accessibility details.]" },
    { q: "What if I have dietary restrictions?", a: "Tell us in the RSVP form and we will take care of it." },
  ],

  registry: {
    intro: "[Your presence is the greatest gift. If you wish to celebrate us further, here are a few options.]",
    links: [
      { label: "[Registry one]", url: "" },
      { label: "[Honeymoon fund]", url: "" },
    ],
  },

  contactEmail: "[contact@example.com]",
};
