export const siteConfig = {
  name: "Burger Boy",
  tagline: "Savor the Flavor, Join the Club!",
  description:
    "Burger Boy: juicy, loaded burgers and more. Join the Club for exclusive offers.",
  currency: "₦",

  // NEW: text for the About section. Edit the words here, never in the JSX.
  about: {
    eyebrow: "Our story",
    title: "More than burgers. It's a club.",
    paragraphs: [
      "Burger Boy started with one simple idea: a burger should be juicy, loaded and made with real care. Every patty is smashed to order, every bun is toasted, and every sauce is made in-house.",
      "But we never wanted to be just another burger spot. The Club is our way of saying thank you to the people who come back, bring friends, and tell us what to cook next.",
    ],
    perks: [
      "First taste of every new burger",
      "Member-only deals and launch offers",
      "A free birthday burger, on us",
    ],
    image: "/images/burgers/burger-1.png",
    // PLACEHOLDER numbers: replace with real ones when you have them.
    stats: [
      { value: 10000, suffix: "+", label: "Burgers served" },
      { value: 25, suffix: "+", label: "Menu items" },
      { value: 5000, suffix: "+", label: "Club members" },
    ],
  },

  // NEW: text for the Join the Club section.
  club: {
    title: "Join the Club",
    text: "Get first dibs on new burgers, secret deals and launch offers. No spam, just good food.",
    finePrint: "We only email when there's something tasty to share.",
  },

  // PLACEHOLDERS: replace with the real details later.
  contact: {
    address: "[Your street address], [City], Nigeria",
    phone: "+234 000 000 0000",
    email: "hello@burgerboy.example",
  },
  hours: [
    { days: "Mon to Fri", time: "10:00 AM to 10:00 PM" },
    { days: "Sat and Sun", time: "12:00 PM to 11:00 PM" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "TikTok", href: "https://tiktok.com/" },
    { label: "X", href: "https://x.com/" },
  ],
};