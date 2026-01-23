// Hidhayah Haven Brand Configuration

export const BRAND = {
  name: "Hidhayah Haven",
  tagline: "A gentle path back to Allah",
  description: "Islamic reminders, spiritual motivation, and carefully crafted books for sisters, families, and the Ummah — to grow day by day, In shaa Allah.",
  
  // URLs
  urls: {
    pregnancyBook: "/books/pregnancy-new-life",
    instagram: "https://instagram.com/hidhayahhaven",
    email: "contact@hidhayahhaven.com",
  },

  // Navigation
  navigation: [
    { name: "Home", href: "/" },
    { name: "Books", href: "/books" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],

  // Footer Links
  footerLinks: {
    quick: [
      { name: "Books", href: "/books" },
      { name: "About Us", href: "/about" },
      { name: "Contact", href: "/contact" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  },

  // Upcoming Books
  upcomingBooks: [
    {
      title: "Salah Dua Guide",
      description: "Beautiful duas for every part of your prayer",
      cover: "olive",
    },
    {
      title: "Kids Salah Companion",
      description: "Teaching little hearts to love prayer",
      cover: "gold",
    },
    {
      title: "Morning & Evening Adhkar",
      description: "Start and end your day with remembrance",
      cover: "desert",
    },
    {
      title: "Healing Hearts: Duas for Anxiety",
      description: "Finding peace through supplication",
      cover: "olive",
    },
  ],

  // Audience Categories
  audiences: [
    {
      id: "sisters",
      title: "Sisters & Mothers",
      description: "Guidance for the nurturers of the Ummah",
      icon: "heart",
    },
    {
      id: "kids",
      title: "Kids Learning Islam",
      description: "Fun and engaging Islamic education",
      icon: "star",
    },
    {
      id: "young-adults",
      title: "Young Adults",
      description: "Navigating faith in the modern world",
      icon: "compass",
    },
    {
      id: "families",
      title: "Families",
      description: "Building a home filled with Iman",
      icon: "home",
    },
    {
      id: "elderly",
      title: "Elderly & Reflection",
      description: "Wisdom and remembrance for golden years",
      icon: "book",
    },
    {
      id: "new-muslims",
      title: "New Muslims",
      description: "A warm welcome to the Ummah",
      icon: "sunrise",
    },
  ],
};

export default BRAND;
