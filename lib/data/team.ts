export interface ChefProfile {
  id: string
  name: string
  role: string
  specialty: string
  quote: string
  experience: string
  image: string
}

export const chefProfiles: ChefProfile[] = [
  {
    id: "chef-ananya",
    name: "Chef Ananya Krishnan",
    role: "Executive Pastry Chef",
    specialty: "French Patisserie & Wedding Cakes",
    quote: "Every cake tells a story. My job is to make that story delicious.",
    experience: "15+ years | Trained at Le Cordon Bleu, Paris",
    image: "/professional-indian-female-pastry-chef-portrait-el.jpg",
  },
  {
    id: "chef-marcus",
    name: "Chef Marcus D'Souza",
    role: "Head Baker",
    specialty: "Artisanal Breads & Viennoiserie",
    quote: "Bread is the oldest magic in cooking – flour, water, time, and love.",
    experience: "12+ years | San Francisco Sourdough Master",
    image: "/professional-male-baker-chef-portrait-warm-lightin.jpg",
  },
  {
    id: "chef-riya",
    name: "Riya Verma",
    role: "Head Barista & Beverage Director",
    specialty: "Specialty Coffee & Tea Craft",
    quote: "The perfect cup is a conversation between the bean, the barista, and you.",
    experience: "8+ years | SCA Certified Q Grader",
    image: "/professional-female-barista-portrait-cafe-setting.jpg",
  },
]

export const milestones = [
  {
    year: "2015",
    title: "The Beginning",
    description: "Berista Vercel opened its first boutique café in Jubilee Hills with just 10 seats and a dream.",
  },
  {
    year: "2017",
    title: "First Major Recognition",
    description: 'Named "Best New Bakery" by Hyderabad Times and featured in Condé Nast Traveller.',
  },
  {
    year: "2019",
    title: "Expansion & Excellence",
    description: "Opened our flagship location with a full patisserie, coffee roastery, and event space.",
  },
  {
    year: "2021",
    title: "Pandemic Pivot",
    description: "Launched nationwide delivery, bringing joy to homes across India during challenging times.",
  },
  {
    year: "2023",
    title: "Sustainability Commitment",
    description: "Became the first carbon-neutral bakery in Telangana, sourcing 100% renewable energy.",
  },
  {
    year: "2024",
    title: "A New Chapter",
    description: "Celebrating our community with new seasonal menus and our first cookbook release.",
  },
]
