"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SectionContainer } from "@/components/ui/section-container"
import { MenuCard } from "@/components/ui/menu-card"
import { SectionDivider } from "@/components/ui/section-divider"
import { menuCategories, getMenuByCategory } from "@/lib/data/menu"
import { cn } from "@/lib/utils"

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id)
  const [isSticky, setIsSticky] = useState(false)
  const categoryBarRef = useRef<HTMLDivElement>(null)
  const activePillRef = useRef<HTMLButtonElement>(null)
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 })

  const currentItems = getMenuByCategory(activeCategory)

  // Handle sticky category bar
  useEffect(() => {
    const handleScroll = () => {
      if (categoryBarRef.current) {
        const rect = categoryBarRef.current.getBoundingClientRect()
        // Check if the element is sticking (top is roughly equal to the sticky offset)
        // The sticky offset is top-[70px] (which is 70px).
        // We can check if window.scrollY is greater than the initial offset of the element.
        // But simpler is to just check if we've scrolled past the hero.
        setIsSticky(window.scrollY > 400) // Approx hero height
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Update pill position
  useEffect(() => {
    if (activePillRef.current) {
      setPillStyle({
        left: activePillRef.current.offsetLeft,
        width: activePillRef.current.offsetWidth,
      })
    }
  }, [activeCategory])

  return (
    <>
      {/* Hero */}
      <section className="relative bg-linear-to-br from-maroon via-maroon-light to-maroon pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,#D4AF37_1px,transparent_1px)] " />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4">
              Explore Our Offerings
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
              Our <span className="text-gold">Menu</span>
            </h1>
            <p className="text-cream/80 text-lg leading-relaxed">
              From signature cakes that steal the spotlight to artisanal breads fresh from the oven, every item on our
              menu is crafted with passion and the finest ingredients.
            </p>
          </motion.div>
        </div>
        <SectionDivider position="bottom" fill="fill-cream" />
      </section>

      {/* Category Navigation */}
      <div
        ref={categoryBarRef}
        className={cn(
          "bg-cream/95 backdrop-blur-sm border-b border-cream-dark transition-all duration-300 z-40 py-4",
          isSticky ? "sticky top-[70px] shadow-md" : "relative",
        )}
      >
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex flex-wrap justify-center gap-2 md:gap-4">
              {menuCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "group relative px-4 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300",
                    activeCategory === category.id
                      ? "text-cream bg-maroon shadow-lg scale-105"
                      : "text-charcoal hover:text-maroon hover:bg-maroon/5",
                  )}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="text-lg">{category.icon}</span>
                    {category.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <SectionContainer variant="gradient">
        {/* Menu Paper Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto"
          >
            {/* Paper Design */}
            <div className="bg-[#fffbf0] relative p-8 md:p-16 shadow-2xl rounded-sm border border-[#e8e4d9]">
              {/* Decorative Corners */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-gold/30 rounded-tl-3xl m-4" />
              <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-gold/30 rounded-tr-3xl m-4" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-gold/30 rounded-bl-3xl m-4" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-gold/30 rounded-br-3xl m-4" />

              {/* Category Title on Paper */}
              {menuCategories
                .filter((c) => c.id === activeCategory)
                .map((category) => (
                  <div key={category.id} className="text-center mb-12 relative z-10">
                    <span className="text-gold text-4xl mb-2 block">{category.icon}</span>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4 border-b-2 border-gold/20 inline-block pb-4 px-8">
                      {category.name}
                    </h2>
                    <p className="text-stone-600 italic font-serif text-lg max-w-xl mx-auto">
                      {category.description}
                    </p>
                  </div>
                ))}

              {/* Menu Items List */}
              <div className="space-y-2 relative z-10">
                {currentItems.map((item, index) => (
                  <MenuCard key={item.id} item={item} index={index} />
                ))}
              </div>

              {/* Empty State */}
              {currentItems.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-stone-500 italic">No items in this category yet.</p>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Menu Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-cream-dark/50 max-w-2xl mx-auto">
            <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">A Note From Our Kitchen</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              All our items are prepared fresh daily. Prices are exclusive of taxes. For custom orders, dietary
              requirements, or bulk orders, please contact us.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-green-600 rounded-sm flex items-center justify-center">
                  <span className="w-2 h-2 bg-green-600 rounded-full" />
                </span>
                Vegetarian
              </span>
              <span className="flex items-center gap-2">
                <span className="text-gold">★</span>
                Signature Item
              </span>
            </div>
          </div>
        </motion.div>
      </SectionContainer>
    </>
  )
}
