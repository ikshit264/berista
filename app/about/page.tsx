import type { Metadata } from "next"
import { AboutPage } from "@/components/about/about-page"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story behind Berista Vercel. Learn about our journey, meet our talented chefs, and understand our commitment to quality and craftsmanship.",
  openGraph: {
    title: "About Us | Berista Vercel",
    description: "From a small café to a beloved bakery brand - discover the passion and people behind Berista Vercel.",
  },
}

export default function About() {
  return (
    <main>
      <AboutPage />
    </main>
  )
}
