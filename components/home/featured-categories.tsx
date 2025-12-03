"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { SectionContainer } from "@/components/ui/section-container"

const categories = [
  {
    id: "cakes",
    title: "Signature Cakes",
    description: "Handcrafted masterpieces for every celebration",
    image: "/elegant-multi-tier-wedding-cake-gold-accents.jpg",
    href: "/menu?category=signature-cakes",
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    id: "pastries",
    title: "French Pastries",
    description: "Delicate treats from our patisserie",
    image: "/french-macarons-colorful-display.jpg",
    href: "/menu?category=pastries-desserts",
    color: "from-amber-500/20 to-yellow-500/20",
  },
  {
    id: "coffee",
    title: "Artisan Coffee",
    description: "Expertly roasted and crafted with care",
    image: "/professional-female-barista-portrait-cafe-setting.jpg",
    href: "/menu?category=coffee-beverages",
    color: "from-brown-500/20 to-orange-500/20",
  },
  {
    id: "festive",
    title: "Festive Specials",
    description: "Limited edition seasonal creations",
    image: "/christmas-yule-log-cake-decorations.jpg",
    href: "/menu?category=seasonal-festive",
    color: "from-purple-500/20 to-indigo-500/20",
  },
]

export function FeaturedCategories() {
  return (
    <SectionContainer variant="gradient" id="categories">
      <div className="text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4"
        >
          Our Specialties
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-4"
        >
          Explore Our <span className="text-maroon">Collections</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto"
        >
          From classic favorites to innovative creations, discover the perfect treat for every moment
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Link href={category.href} className="group block">
              <motion.div
                whileHover={{ y: -12, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 bg-linear-to-t ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-charcoal group-hover:text-maroon transition-colors mb-2">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{category.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-maroon font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    View Collection
                    <motion.span initial={{ x: 0 }} whileHover={{ x: 4 }} className="inline-block">
                      →
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  )
}
