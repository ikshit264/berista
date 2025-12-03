export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  tags: string[]
  isVeg: boolean
  isSignature?: boolean
  isNew?: boolean
  isBestSeller?: boolean
  image?: string
}

export interface MenuCategory {
  id: string
  name: string
  description: string
  icon: string
}

export const menuCategories: MenuCategory[] = [
  {
    id: "signature-cakes",
    name: "Signature Cakes",
    description: "Our chef's masterpieces, crafted with love and premium ingredients",
    icon: "🎂",
  },
  {
    id: "classic-cakes",
    name: "Classic Cakes",
    description: "Timeless favorites that never go out of style",
    icon: "🍰",
  },
  {
    id: "pastries-desserts",
    name: "Pastries & Desserts",
    description: "Delicate treats for every sweet craving",
    icon: "🥐",
  },
  {
    id: "artisanal-bread",
    name: "Artisanal Bread",
    description: "Freshly baked with traditional techniques",
    icon: "🍞",
  },
  {
    id: "coffee-beverages",
    name: "Coffee & Beverages",
    description: "Expertly crafted drinks to complement your treats",
    icon: "☕",
  },
  {
    id: "seasonal-festive",
    name: "Seasonal & Festive",
    description: "Limited edition creations for special occasions",
    icon: "🎄",
  },
]

export const menuItems: MenuItem[] = [
  // Signature Cakes
  {
    id: "royal-velvet-supreme",
    name: "Royal Velvet Supreme",
    description:
      "Five layers of rich red velvet cake with Madagascar vanilla cream cheese frosting, edible gold leaf, and fresh raspberry compote",
    price: 2499,
    category: "signature-cakes",
    tags: ["Bestseller", "Premium"],
    isVeg: true,
    isSignature: true,
    isBestSeller: true,
    image: "/elegant-multi-tier-wedding-cake-gold-accents.jpg",
  },
  {
    id: "belgian-truffle-tower",
    name: "Belgian Truffle Tower",
    description: "Decadent dark chocolate layers with Belgian truffle ganache, hazelnut praline, and chocolate shards",
    price: 2799,
    category: "signature-cakes",
    tags: ["Premium", "Contains Nuts"],
    isVeg: true,
    isSignature: true,
    image: "/chocolate-truffle-cake-rich-dark.jpg",
  },
  {
    id: "opera-elegance",
    name: "Opera Elegance",
    description: "Classic French Opera cake with almond sponge, coffee buttercream, and glossy chocolate glaze",
    price: 2299,
    category: "signature-cakes",
    tags: ["French", "Contains Nuts"],
    isVeg: true,
    isSignature: true,
    image: "/elegant-bakery-display-case-pastries.jpg",
  },
  {
    id: "raspberry-pistachio-dream",
    name: "Raspberry Pistachio Dream",
    description: "Light pistachio sponge with raspberry mousse, white chocolate ganache, and fresh berries",
    price: 2599,
    category: "signature-cakes",
    tags: ["New", "Contains Nuts"],
    isVeg: true,
    isSignature: true,
    isNew: true,
    image: "/winter-desserts-spiced-pear-tart.jpg",
  },

  // Classic Cakes
  {
    id: "classic-black-forest",
    name: "Classic Black Forest",
    description: "Traditional German chocolate sponge with cherry filling, fresh cream, and Kirsch syrup",
    price: 899,
    category: "classic-cakes",
    tags: ["Popular"],
    isVeg: true,
    isBestSeller: true,
    image: "/chocolate-truffle-cake-rich-dark.jpg",
  },
  {
    id: "butterscotch-bliss",
    name: "Butterscotch Bliss",
    description: "Moist vanilla sponge with butterscotch sauce, caramel cream, and crunchy praline",
    price: 799,
    category: "classic-cakes",
    tags: ["Bestseller"],
    isVeg: true,
    isBestSeller: true,
    image: "/colorful-birthday-cake-celebration.jpg",
  },
  {
    id: "pineapple-paradise",
    name: "Pineapple Paradise",
    description: "Fresh pineapple cake with crushed pineapple filling and vanilla whipped cream",
    price: 749,
    category: "classic-cakes",
    tags: ["Light"],
    isVeg: true,
    image: "/rustic-wedding-cake-flowers.jpg",
  },
  {
    id: "mango-delight",
    name: "Mango Delight",
    description: "Seasonal Alphonso mango cake with mango mousse and fresh mango pieces",
    price: 949,
    category: "classic-cakes",
    tags: ["Seasonal"],
    isVeg: true,
    image: "/winter-desserts-spiced-pear-tart.jpg",
  },
  {
    id: "coffee-walnut-classic",
    name: "Coffee Walnut Classic",
    description: "Rich coffee-flavored sponge with walnut pieces and espresso buttercream",
    price: 849,
    category: "classic-cakes",
    tags: ["Contains Nuts"],
    isVeg: true,
    image: "/cozy-cafe-interior-warm-lighting.jpg",
  },

  // Pastries & Desserts
  {
    id: "chocolate-eclair",
    name: "Chocolate Éclair",
    description: "Choux pastry filled with vanilla custard and topped with rich chocolate ganache",
    price: 189,
    category: "pastries-desserts",
    tags: ["French"],
    isVeg: true,
    isBestSeller: true,
    image: "/elegant-bakery-display-case-pastries.jpg",
  },
  {
    id: "fruit-tart",
    name: "Fresh Fruit Tart",
    description: "Buttery tart shell with vanilla pastry cream and seasonal fresh fruits",
    price: 249,
    category: "pastries-desserts",
    tags: ["Seasonal"],
    isVeg: true,
    image: "/winter-desserts-spiced-pear-tart.jpg",
  },
  {
    id: "tiramisu-cup",
    name: "Tiramisu Cup",
    description: "Individual serving of classic Italian tiramisu with mascarpone and espresso-soaked ladyfingers",
    price: 299,
    category: "pastries-desserts",
    tags: ["Italian", "Contains Alcohol"],
    isVeg: true,
    image: "/professional-female-barista-portrait-cafe-setting.jpg",
  },
  {
    id: "croissant-butter",
    name: "Classic Butter Croissant",
    description: "Flaky, buttery French croissant with 72 layers of laminated dough",
    price: 149,
    category: "pastries-desserts",
    tags: ["French"],
    isVeg: true,
    isBestSeller: true,
    image: "/artisan-sourdough-bread-baking.jpg",
  },
  {
    id: "danish-pastry",
    name: "Danish Pastry",
    description: "Flaky pastry with cream cheese filling and seasonal fruit topping",
    price: 169,
    category: "pastries-desserts",
    tags: ["Breakfast"],
    isVeg: true,
    image: "/elegant-bakery-display-case-pastries.jpg",
  },
  {
    id: "macarons-box",
    name: "French Macarons (Box of 6)",
    description: "Assorted flavors: Rose, Pistachio, Chocolate, Vanilla, Salted Caramel, Lavender",
    price: 549,
    category: "pastries-desserts",
    tags: ["French", "Gift"],
    isVeg: true,
    isNew: true,
    image: "/french-macarons-colorful-display.jpg",
  },

  // Artisanal Bread
  {
    id: "sourdough-loaf",
    name: "Classic Sourdough Loaf",
    description: "48-hour fermented sourdough with crispy crust and tangy, chewy interior",
    price: 249,
    category: "artisanal-bread",
    tags: ["Bestseller"],
    isVeg: true,
    isBestSeller: true,
    image: "/artisan-sourdough-bread-baking.jpg",
  },
  {
    id: "multigrain-bread",
    name: "Seven Grain Multigrain",
    description: "Hearty bread with oats, flax, sunflower, sesame, millet, wheat, and barley",
    price: 199,
    category: "artisanal-bread",
    tags: ["Healthy"],
    isVeg: true,
    image: "/artisan-sourdough-bread-baking.jpg",
  },
  {
    id: "focaccia-rosemary",
    name: "Rosemary Focaccia",
    description: "Italian flatbread with extra virgin olive oil, fresh rosemary, and sea salt",
    price: 279,
    category: "artisanal-bread",
    tags: ["Italian"],
    isVeg: true,
    image: "/artisan-sourdough-bread-baking.jpg",
  },
  {
    id: "baguette-french",
    name: "French Baguette",
    description: "Authentic French baguette with crispy golden crust and soft, airy interior",
    price: 129,
    category: "artisanal-bread",
    tags: ["French"],
    isVeg: true,
    image: "/artisan-sourdough-bread-baking.jpg",
  },
  {
    id: "brioche-loaf",
    name: "Brioche Loaf",
    description: "Rich, buttery French bread perfect for French toast or sandwiches",
    price: 299,
    category: "artisanal-bread",
    tags: ["French", "Breakfast"],
    isVeg: true,
    image: "/artisan-sourdough-bread-baking.jpg",
  },

  // Coffee & Beverages
  {
    id: "signature-latte",
    name: "Berista Signature Latte",
    description: "Double shot espresso with steamed milk and our secret vanilla-caramel syrup",
    price: 249,
    category: "coffee-beverages",
    tags: ["Signature", "Bestseller"],
    isVeg: true,
    isSignature: true,
    isBestSeller: true,
    image: "/professional-female-barista-portrait-cafe-setting.jpg",
  },
  {
    id: "espresso-shot",
    name: "Single Origin Espresso",
    description: "Ethiopian Yirgacheffe beans with notes of blueberry and dark chocolate",
    price: 149,
    category: "coffee-beverages",
    tags: ["Strong"],
    isVeg: true,
    image: "/cozy-cafe-interior-warm-lighting.jpg",
  },
  {
    id: "cappuccino",
    name: "Classic Cappuccino",
    description: "Perfect balance of espresso, steamed milk, and velvety foam",
    price: 199,
    category: "coffee-beverages",
    tags: ["Classic"],
    isVeg: true,
    image: "/professional-female-barista-portrait-cafe-setting.jpg",
  },
  {
    id: "cold-brew",
    name: "Cold Brew Coffee",
    description: "18-hour slow-steeped cold brew, smooth and naturally sweet",
    price: 229,
    category: "coffee-beverages",
    tags: ["Refreshing"],
    isVeg: true,
    image: "/cozy-cafe-interior-warm-lighting.jpg",
  },
  {
    id: "matcha-latte",
    name: "Ceremonial Matcha Latte",
    description: "Premium Japanese matcha whisked with oat milk and a touch of honey",
    price: 279,
    category: "coffee-beverages",
    tags: ["Healthy", "New"],
    isVeg: true,
    isNew: true,
    image: "/cafe-outdoor-seating-garden.jpg",
  },
  {
    id: "hot-chocolate",
    name: "Belgian Hot Chocolate",
    description: "Rich, creamy hot chocolate made with premium Belgian cocoa",
    price: 219,
    category: "coffee-beverages",
    tags: ["Indulgent"],
    isVeg: true,
    image: "/chocolate-truffle-cake-rich-dark.jpg",
  },
  {
    id: "chai-latte",
    name: "Masala Chai Latte",
    description: "Traditional Indian spiced tea with cardamom, ginger, and steamed milk",
    price: 179,
    category: "coffee-beverages",
    tags: ["Indian"],
    isVeg: true,
    image: "/cozy-cafe-interior-warm-lighting.jpg",
  },

  // Seasonal & Festive
  {
    id: "diwali-collection",
    name: "Diwali Mithai Collection",
    description: "Fusion box featuring Kaju Katli Cheesecake, Gulab Jamun Tart, and Cardamom Macarons",
    price: 1299,
    category: "seasonal-festive",
    tags: ["Limited Edition", "Gift"],
    isVeg: true,
    isNew: true,
    image: "/diwali-themed-desserts-indian-sweets.jpg",
  },
  {
    id: "christmas-yule-log",
    name: "Christmas Yule Log",
    description: "Traditional Bûche de Noël with chocolate sponge, chestnut cream, and meringue mushrooms",
    price: 1499,
    category: "seasonal-festive",
    tags: ["Limited Edition", "Festive"],
    isVeg: true,
    image: "/christmas-yule-log-cake-decorations.jpg",
  },
  {
    id: "valentines-heart",
    name: "Valentine's Heart Cake",
    description: "Heart-shaped red velvet cake with rose petal decoration and edible gold",
    price: 1799,
    category: "seasonal-festive",
    tags: ["Limited Edition", "Romantic"],
    isVeg: true,
    image: "/rustic-wedding-cake-flowers.jpg",
  },
  {
    id: "holi-special",
    name: "Holi Colors Cupcake Box",
    description: "Box of 12 colorful cupcakes in mango, pista, rose, and saffron flavors",
    price: 899,
    category: "seasonal-festive",
    tags: ["Festive", "Fun"],
    isVeg: true,
    image: "/colorful-birthday-cake-celebration.jpg",
  },
]

export const getMenuByCategory = (categoryId: string): MenuItem[] => {
  return menuItems.filter((item) => item.category === categoryId)
}

export const getBestSellers = (): MenuItem[] => {
  return menuItems.filter((item) => item.isBestSeller)
}

export const getSignatureItems = (): MenuItem[] => {
  return menuItems.filter((item) => item.isSignature)
}

export const getNewItems = (): MenuItem[] => {
  return menuItems.filter((item) => item.isNew)
}
