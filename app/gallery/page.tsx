import type { Metadata } from "next"
import { GalleryPage } from "@/components/gallery/gallery-page"

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore our stunning gallery of custom cakes, wedding masterpieces, birthday creations, and café ambience. See the artistry behind every Berista Vercel creation.",
  openGraph: {
    title: "Gallery | Berista Vercel",
    description: "Visual showcase of our finest cakes, pastries, and café moments.",
  },
}

export default function Gallery() {
  return (
    <main>
      <GalleryPage />
    </main>
  )
}
