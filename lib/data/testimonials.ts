export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  text: string
  image?: string
  date: string
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priya Sharma",
    location: "Jubilee Hills, Hyderabad",
    rating: 5,
    text: "Berista Vercel has become our family's go-to for every celebration. The Royal Velvet Supreme cake for my daughter's wedding was absolutely stunning – both in presentation and taste. Their attention to detail is unmatched!",
    date: "2024-11-15",
    image: "/placeholder-user.jpg",
  },
  {
    id: "2",
    name: "Arjun Mehta",
    location: "Banjara Hills, Hyderabad",
    rating: 5,
    text: "As a coffee enthusiast, I've tried cafés across the world. The Signature Latte at Berista Vercel rivals anything I've had in Milan or Melbourne. The ambience is perfect for both work meetings and casual dates.",
    date: "2024-10-28",
    image: "/placeholder-user.jpg",
  },
  {
    id: "3",
    name: "Sneha Reddy",
    location: "Madhapur, Hyderabad",
    rating: 5,
    text: "I ordered a custom cake for my parent's 30th anniversary, and the team went above and beyond. They recreated their wedding photo in edible art! My parents were moved to tears. Thank you, Berista Vercel!",
    date: "2024-11-02",
    image: "/placeholder-user.jpg",
  },
  {
    id: "4",
    name: "Rahul Kapoor",
    location: "Gachibowli, Hyderabad",
    rating: 5,
    text: "The sourdough bread here is exceptional – perfectly tangy with that beautiful crackly crust. I drive 20 minutes just for their Sunday morning bread run. Worth every kilometer!",
    date: "2024-10-15",
    image: "/placeholder-user.jpg",
  },
]
