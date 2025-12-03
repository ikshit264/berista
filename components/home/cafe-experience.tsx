"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { SectionContainer } from "@/components/ui/section-container"
import { SectionDivider } from "@/components/ui/section-divider"

const experienceImages = [
  {
    src: "/cozy-cafe-interior-warm-lighting.jpg",
    alt: "Our cozy café interior",
    title: "Warm Ambience",
  },
  {
    src: "/professional-female-barista-portrait-cafe-setting.jpg",
    alt: "Expert barista at work",
    title: "Craft Coffee",
  },
  {
    src: "/professional-male-baker-chef-portrait-warm-lightin.jpg",
    alt: "Chef decorating a cake",
    title: "Master Craftsmanship",
  },
  {
    src: "/elegant-bakery-display-case-pastries.jpg",
    alt: "Our dessert display",
    title: "Fresh Daily",
  },
]

export function CafeExperience() {
  return (
    <SectionContainer variant="white" id="experience" className="relative pt-32">
      <SectionDivider position="top" fill="fill-cream" />
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4">
            The Berista Experience
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-6">
            More Than Just a <span className="text-maroon">Bakery</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            Step into a world where the aroma of freshly baked bread mingles with the rich scent of artisan coffee.
            Berista Vercel is not just a destination – it's an experience that engages all your senses.
          </p>

          <div className="space-y-6">
            {[
              {
                icon: "🌿",
                title: "Farm-Fresh Ingredients",
                description: "We source the finest local and imported ingredients for authentic flavors",
              },
              {
                icon: "👨‍🍳",
                title: "Master Craftsmen",
                description: "Our chefs bring decades of experience from world-renowned kitchens",
              },
              {
                icon: "💫",
                title: "Attention to Detail",
                description: "Every creation is a masterpiece, crafted with precision and passion",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex gap-4"
              >
                <span className="text-2xl">{feature.icon}</span>
                <div>
                  <h3 className="font-semibold text-charcoal mb-1">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Grid */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          {experienceImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className={`relative overflow-hidden rounded-2xl group ${index === 0 || index === 3 ? "col-span-2 aspect-3/2" : "aspect-square"
                }`}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-maroon/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-serif text-cream text-lg font-medium">{image.title}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionContainer>
  )
}
