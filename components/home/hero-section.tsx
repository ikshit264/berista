"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useScroll, useTransform } from "framer-motion"
import { AnimatedButton } from "@/components/ui/animated-button"
import { SectionDivider } from "@/components/ui/section-divider"

export function HeroSection() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const y2 = useTransform(scrollY, [0, 500], [0, -150])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-linear-to-br from-maroon via-maroon-light to-maroon">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,#D4AF37_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      {/* Floating Elements */}
      <motion.div
        style={{ y: y1 }}
        animate={{ rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-20 h-20 bg-gold/20 rounded-full blur-2xl"
      />
      <motion.div
        style={{ y: y2 }}
        animate={{ rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-10 w-32 h-32 bg-cream/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-24 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-gold/20 text-gold px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              Est. 2015 • Hyderabad
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-6"
            >
              Royal Bakes & <span className="text-gold">Crafted Brews</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-cream/80 text-lg md:text-xl leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Experience the finest artisanal cakes, freshly baked pastries, and expertly crafted coffee in an ambience
              fit for royalty. Every bite tells a story of passion and tradition.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <AnimatedButton href="/menu" variant="gold" size="lg">
                Explore Our Menu
              </AnimatedButton>
              <AnimatedButton
                href="/custom-cakes"
                variant="outline"
                size="lg"
                className="border-cream text-cream hover:bg-cream hover:text-maroon"
              >
                Order Custom Cake
              </AnimatedButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-cream/20"
            >
              {[
                { value: "9+", label: "Years of Excellence" },
                { value: "50K+", label: "Happy Customers" },
                { value: "200+", label: "Signature Creations" },
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <p className="font-serif text-3xl md:text-4xl font-bold text-gold">{stat.value}</p>
                  <p className="text-cream/60 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main Image */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="relative z-10"
              >
                <Image
                  src="/chocolate-truffle-cake-rich-dark.jpg"
                  alt="Signature chocolate cake with gold decorations"
                  width={600}
                  height={600}
                  className="rounded-3xl shadow-2xl"
                  priority
                />
              </motion.div>

              {/* Floating Coffee Cup */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -bottom-8 -left-8 md:-left-16 z-20"
              >
                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  <Image
                    src="/french-macarons-colorful-display.jpg"
                    alt="Signature latte art"
                    width={160}
                    height={160}
                    className="rounded-2xl shadow-xl border-4 border-cream object-cover aspect-square"
                  />
                </motion.div>
              </motion.div>

              {/* Floating Pastry */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -top-4 -right-4 md:-right-12 z-20"
              >
                <motion.div
                  animate={{ y: [0, -12, 0], rotate: [0, -5, 0] }}
                  transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
                >
                  <Image
                    src="/artisan-sourdough-bread-baking.jpg"
                    alt="Fresh croissant"
                    width={120}
                    height={120}
                    className="rounded-xl shadow-lg border-4 border-gold object-cover aspect-square"
                  />
                </motion.div>
              </motion.div>

              {/* Decorative Circle */}
              <div className="absolute inset-0 -z-10 transform translate-x-6 translate-y-6">
                <div className="w-full h-full rounded-3xl border-2 border-gold/30" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 "
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="flex flex-col items-center gap-2 text-cream/60"
        >
          <span className="text-xs uppercase tracking-wider">Scroll to explore</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
      {/* Divider */}
      <SectionDivider position="bottom" fill="fill-cream" />
    </section>
  )
}
