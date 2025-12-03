import type { Metadata } from "next"
import { CustomCakesPage } from "@/components/custom-cakes/custom-cakes-page"

export const metadata: Metadata = {
  title: "Custom Cakes",
  description:
    "Create your dream cake for any celebration. Wedding cakes, birthday cakes, and special occasion cakes crafted to your exact specifications by our master bakers.",
  openGraph: {
    title: "Custom Cakes | Berista Vercel",
    description:
      "Design your perfect celebration cake. Weddings, birthdays, anniversaries - we bring your vision to life.",
  },
}

export default function CustomCakes() {
  return (
    <main>
      <CustomCakesPage />
    </main>
  )
}
