"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { SectionContainer } from "@/components/ui/section-container"
import { SectionDivider } from "@/components/ui/section-divider"
import { galleryCategories, getGalleryByCategory, type GalleryImage } from "@/lib/data/gallery"
import { cn } from "@/lib/utils"

// Real images mapping
const realImages: Record<string, string> = {
  "1": "/elegant-multi-tier-wedding-cake-gold-accents.jpg",
  "2": "/rustic-wedding-cake-flowers.jpg",
  "3": "/colorful-birthday-cake-celebration.jpg",
  "4": "/childrens-birthday-cake-unicorn-theme.jpg",
  "5": "/cozy-cafe-interior-warm-lighting.jpg",
  "6": "/elegant-bakery-display-case-pastries.jpg",
  "7": "/diwali-themed-desserts-indian-sweets.jpg",
  "8": "/christmas-yule-log-cake-decorations.jpg",
  "9": "/french-macarons-colorful-display.jpg",
  "10": "/chocolate-truffle-cake-rich-dark.jpg",
  "11": "/modern-minimalist-wedding-cake.jpg",
  "12": "/cafe-outdoor-seating-garden.jpg",
}

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  const images = getGalleryByCategory(activeCategory)

  const openLightbox = (image: GalleryImage) => {
    setSelectedImage(image)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = "auto"
  }

  const navigateImage = (direction: "prev" | "next") => {
    if (!selectedImage) return
    const currentIndex = images.findIndex((img) => img.id === selectedImage.id)
    let newIndex: number

    if (direction === "prev") {
      newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1
    } else {
      newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1
    }

    setSelectedImage(images[newIndex])
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-linear-to-br from-maroon via-maroon-light to-maroon pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#D4AF37_1px,transparent_1px)] bg-size-[40px_40px]" />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4">
              Visual Stories
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
              Our <span className="text-gold">Gallery</span>
            </h1>
            <p className="text-cream/80 text-lg leading-relaxed">
              A visual journey through our finest creations, cherished celebrations, and the warm ambience that makes
              Berista Vercel special.
            </p>
          </motion.div>
        </div>
        <SectionDivider position="bottom" fill="fill-cream" />
      </section>

      {/* Category Filter */}
      <div className="bg-cream border-b border-cream-dark py-6">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {galleryCategories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium transition-all",
                  activeCategory === category.id
                    ? "bg-maroon text-cream shadow-lg"
                    : "bg-white text-charcoal hover:bg-cream-dark border border-cream-dark",
                )}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <SectionContainer variant="gradient">
        <motion.div layout className=" grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {images.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => openLightbox(image)}
                className="relative aspect-4/3 rounded-xl overflow-hidden cursor-pointer group shadow-md hover:shadow-xl transition-shadow"
              >
                <Image
                  src={realImages[image.id] || image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-maroon/80 via-maroon/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <h3 className="font-serif text-cream text-lg font-medium">{image.title}</h3>
                    <p className="text-cream/70 text-sm capitalize">{image.category}</p>
                  </div>
                </div>

                {/* Zoom Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-cream/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-5 h-5 text-maroon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {images.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No images in this category yet.</p>
          </div>
        )}
      </SectionContainer>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={closeLightbox}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-charcoal/95" />

            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 bg-cream/10 hover:bg-cream/20 rounded-full flex items-center justify-center text-cream transition-colors z-10"
              aria-label="Close lightbox"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                navigateImage("prev")
              }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-cream/10 hover:bg-cream/20 rounded-full flex items-center justify-center text-cream transition-colors z-10"
              aria-label="Previous image"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                navigateImage("next")
              }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-cream/10 hover:bg-cream/20 rounded-full flex items-center justify-center text-cream transition-colors z-10"
              aria-label="Next image"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-4/3 rounded-xl overflow-hidden">
                <Image
                  src={realImages[selectedImage.id] || selectedImage.src || "/placeholder.svg"}
                  alt={selectedImage.alt}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Caption */}
              <div className="text-center mt-4">
                <h3 className="font-serif text-xl text-cream font-medium">{selectedImage.title}</h3>
                <p className="text-cream/60 text-sm capitalize mt-1">{selectedImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
