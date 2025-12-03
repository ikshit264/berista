import { HeroSection } from "@/components/home/hero-section"
import { FeaturedCategories } from "@/components/home/featured-categories"
import { BestSellers } from "@/components/home/best-sellers"
import { CafeExperience } from "@/components/home/cafe-experience"
import { Testimonials } from "@/components/home/testimonials"
import { CallToAction } from "@/components/home/call-to-action"

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedCategories />
      <BestSellers />
      <CafeExperience />
      <Testimonials />
      <CallToAction />
    </main>
  )
}
