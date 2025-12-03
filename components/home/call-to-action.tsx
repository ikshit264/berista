"use client"

import { motion } from "framer-motion"
import { AnimatedButton } from "@/components/ui/animated-button"
import { SectionDivider } from "@/components/ui/section-divider"

export function CallToAction() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Divider */}
      <SectionDivider position="top" fill="fill-cream" />

      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-r from-maroon via-maroon-light to-maroon" />

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#D4AF37_1px,transparent_1px)] bg-size-[30px_30px]" />
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cream/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4"
          >
            Make Your Celebrations Special
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-cream mb-6 leading-tight"
          >
            Every Milestone Deserves a <span className="text-gold">Masterpiece</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.2 }}
            className="text-cream/80 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            From intimate birthdays to grand weddings, let our master craftsmen create the perfect centerpiece for your
            celebration. Custom designs, exquisite flavors, unforgettable moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <AnimatedButton href="/custom-cakes" variant="gold" size="lg">
              Design Your Custom Cake
            </AnimatedButton>
            <AnimatedButton
              href="/contact"
              variant="outline"
              size="lg"
              className="border-cream text-cream hover:bg-cream hover:text-maroon"
            >
              Book a Consultation
            </AnimatedButton>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-cream/20"
          >
            {[
              { icon: "🎨", text: "Custom Designs" },
              { icon: "🚚", text: "City-wide Delivery" },
              { icon: "⏰", text: "24hr Notice" },
              { icon: "💝", text: "Gift Packaging" },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <span className="text-3xl mb-2 block">{feature.icon}</span>
                <span className="text-cream/80 text-sm">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
