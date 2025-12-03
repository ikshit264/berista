"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { SectionContainer } from "@/components/ui/section-container"
import { getBestSellers } from "@/lib/data/menu"
import { AnimatedButton } from "@/components/ui/animated-button"
import { useCart } from "@/lib/context/cart-context"

const bestSellers = getBestSellers()

export function BestSellers() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { addItem } = useCart()

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 340
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <SectionContainer variant="cream" id="bestsellers">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4"
          >
            Customer Favorites
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal"
          >
            Best Sellers
          </motion.h2>
        </div>

        {/* Navigation Arrows - Desktop */}
        <div className="hidden md:flex gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll("left")}
            className="w-12 h-12 rounded-full border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream flex items-center justify-center transition-colors"
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll("right")}
            className="w-12 h-12 rounded-full border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream flex items-center justify-center transition-colors"
            aria-label="Scroll right"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {bestSellers.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex-shrink-0 w-[300px] md:w-[320px] snap-start"
          >
            <motion.div
              whileHover={{ y: -12, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full group"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image || `/placeholder.svg?height=300&width=400&query=${encodeURIComponent(item.name)}`}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {item.isBestSeller && (
                  <div className="absolute top-4 left-4 bg-gold text-maroon px-3 py-1 rounded-full text-xs font-bold">
                    Bestseller
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-serif text-xl font-semibold text-charcoal group-hover:text-maroon transition-colors">
                    {item.name}
                  </h3>
                  {item.isVeg && (
                    <span className="flex-shrink-0 w-5 h-5 border-2 border-green-600 rounded flex items-center justify-center">
                      <span className="w-2.5 h-2.5 bg-green-600 rounded-full" />
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4">{item.description}</p>

                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-bold text-maroon">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      addItem({
                        id: item.name,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                      })
                    }
                    className="px-4 py-2 bg-maroon/10 text-maroon rounded-lg text-sm font-medium hover:bg-maroon hover:text-cream transition-colors"
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10">
        <AnimatedButton href="/menu" variant="outline">
          View Full Menu
        </AnimatedButton>
      </div>
    </SectionContainer>
  )
}
