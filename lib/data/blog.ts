export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  date: string
  readTime: string
  image: string
  tags: string[]
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "perfect-sourdough-at-home",
    title: "The Art of Perfect Sourdough: A Beginner's Guide",
    excerpt: "Master the ancient craft of sourdough baking with our step-by-step guide. From starter to stunning loaf.",
    content: "Full article content here...",
    category: "Baking Tips",
    author: "Chef Marcus D'Souza",
    date: "2024-11-10",
    readTime: "8 min read",
    image: "/artisan-sourdough-bread-baking.jpg",
    tags: ["Bread", "Tutorial", "Sourdough"],
  },
  {
    id: "2",
    slug: "winter-dessert-trends-2024",
    title: "Winter Dessert Trends: What's Hot This Season",
    excerpt: "From spiced pear tarts to salted caramel everything – discover the flavors defining winter 2024.",
    content: "Full article content here...",
    category: "Seasonal",
    author: "Chef Ananya Krishnan",
    date: "2024-11-05",
    readTime: "5 min read",
    image: "/winter-desserts-spiced-pear-tart.jpg",
    tags: ["Seasonal", "Trends", "Desserts"],
  },
  {
    id: "3",
    slug: "coffee-brewing-methods-compared",
    title: "Pour Over vs French Press vs Espresso: Which is Right for You?",
    excerpt: "Our head barista breaks down the pros and cons of popular brewing methods to find your perfect cup.",
    content: "Full article content here...",
    category: "Coffee",
    author: "Riya Verma",
    date: "2024-10-28",
    readTime: "6 min read",
    image: "/Pour Over vs French Press vs Espresso Which is Right for You.png",
    tags: ["Coffee", "Guide", "Brewing"],
  },
  {
    id: "4",
    slug: "cake-decoration-tips-beginners",
    title: "10 Cake Decorating Tips Every Home Baker Should Know",
    excerpt: "Transform your cakes from homemade to professional with these simple yet effective techniques.",
    content: "Full article content here...",
    category: "Baking Tips",
    author: "Chef Ananya Krishnan",
    date: "2024-10-20",
    readTime: "7 min read",
    image: "/10 Cake Decorating Tips Every Home Baker Should Know.png",
    tags: ["Cakes", "Tutorial", "Decorating"],
  },
  {
    id: "5",
    slug: "diwali-fusion-desserts",
    title: "Diwali Special: Fusion Desserts That Wow",
    excerpt: "Celebrate the festival of lights with these innovative Indo-Western dessert creations.",
    content: "Full article content here...",
    category: "Seasonal",
    author: "Chef Ananya Krishnan",
    date: "2024-10-12",
    readTime: "5 min read",
    image: "/Diwali Special Fussion.png",
    tags: ["Festive", "Diwali", "Fusion"],
  },
]

export const getBlogBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find((post) => post.slug === slug)
}

export const getBlogsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter((post) => post.category === category)
}
