import type { Metadata } from "next"
import { MenuPage } from "@/components/menu/menu-page"

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore our exquisite menu of signature cakes, artisanal pastries, freshly baked breads, and expertly crafted coffee. Something delicious for every craving.",
  openGraph: {
    title: "Menu | Berista Vercel",
    description:
      "Discover our premium bakery menu featuring signature cakes, French pastries, artisan breads, and specialty coffee.",
  },
}

export default function Menu() {
  return (
    <main>
      <MenuPage />
    </main>
  )
}
