"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import type { GalleryImage } from "@/lib/data/gallery"

interface GalleryCardProps {
  image: GalleryImage
  index?: number
  onClick?: () => void
}

export function GalleryCard({ image, index = 0, onClick }: GalleryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
    >
      <Image
        src={image.src || "/placeholder.svg"}
        alt={image.alt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 bg-gradient-to-t from-maroon/80 via-maroon/20 to-transparent flex items-end p-4"
      >
        <h3 className="font-serif text-cream text-lg font-medium">{image.title}</h3>
      </motion.div>
    </motion.div>
  )
}
