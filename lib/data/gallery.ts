export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: string
  title: string
}

export const galleryCategories = [
  { id: "all", name: "All" },
  { id: "weddings", name: "Weddings" },
  { id: "birthdays", name: "Birthdays" },
  { id: "ambience", name: "Café Ambience" },
  { id: "festive", name: "Festive" },
  { id: "desserts", name: "Desserts" },
]

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "/elegant-multi-tier-wedding-cake-gold-accents.jpg",
    alt: "Elegant multi-tier wedding cake with gold accents",
    category: "weddings",
    title: "Royal Wedding Masterpiece",
  },
  {
    id: "2",
    src: "/rustic-wedding-cake-flowers.jpg",
    alt: "Rustic wedding cake with fresh flowers",
    category: "weddings",
    title: "Garden Romance Cake",
  },
  {
    id: "3",
    src: "/colorful-birthday-cake-celebration.jpg",
    alt: "Colorful birthday celebration cake",
    category: "birthdays",
    title: "Rainbow Celebration",
  },
  {
    id: "4",
    src: "/childrens-birthday-cake-unicorn-theme.jpg",
    alt: "Whimsical unicorn birthday cake",
    category: "birthdays",
    title: "Magical Unicorn Dreams",
  },
  {
    id: "5",
    src: "/cozy-cafe-interior-warm-lighting.jpg",
    alt: "Warm and cozy café interior",
    category: "ambience",
    title: "The Main Hall",
  },
  {
    id: "6",
    src: "/elegant-bakery-display-case-pastries.jpg",
    alt: "Our pastry display case",
    category: "ambience",
    title: "Pastry Paradise",
  },
  {
    id: "7",
    src: "/diwali-themed-desserts-indian-sweets.jpg",
    alt: "Diwali special dessert collection",
    category: "festive",
    title: "Diwali Delights",
  },
  {
    id: "8",
    src: "/christmas-yule-log-cake-decorations.jpg",
    alt: "Christmas yule log with decorations",
    category: "festive",
    title: "Christmas Magic",
  },
  {
    id: "9",
    src: "/french-macarons-colorful-display.jpg",
    alt: "Colorful French macarons",
    category: "desserts",
    title: "Macaron Tower",
  },
  {
    id: "10",
    src: "/chocolate-truffle-cake-rich-dark.jpg",
    alt: "Rich chocolate truffle cake",
    category: "desserts",
    title: "Truffle Temptation",
  },
  {
    id: "11",
    src: "/modern-minimalist-wedding-cake.jpg",
    alt: "Modern minimalist wedding cake",
    category: "weddings",
    title: "Contemporary Elegance",
  },
  {
    id: "12",
    src: "/cafe-outdoor-seating-garden.jpg",
    alt: "Our garden seating area",
    category: "ambience",
    title: "Garden Terrace",
  },
]

export const getGalleryByCategory = (category: string): GalleryImage[] => {
  if (category === "all") return galleryImages
  return galleryImages.filter((img) => img.category === category)
}
