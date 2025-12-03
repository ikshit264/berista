"use client"

import { motion } from "framer-motion"
import { SectionContainer } from "@/components/ui/section-container"
import { SectionDivider } from "@/components/ui/section-divider"
import { TestimonialCard } from "@/components/ui/testimonial-card"
import { testimonials } from "@/lib/data/testimonials"

export function Testimonials() {
  return (
    <SectionContainer variant="cream" id="testimonials" className="relative pt-32">
      <SectionDivider position="top" fill="fill-white" />
      <div className="text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4"
        >
          What Our Customers Say
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-4"
        >
          Stories of <span className="text-maroon">Delight</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto"
        >
          Every review is a celebration of moments made sweeter by Berista Vercel
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
        ))}
      </div>

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        className="mt-16 pt-12 border-t border-cream-dark"
      >
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {[
            { value: "4.9", label: "Google Rating", subtext: "2,500+ reviews" },
            { value: "4.8", label: "Zomato Rating", subtext: "Gold Partner" },
            { value: "#1", label: "Best Bakery", subtext: "Hyderabad 2024" },
          ].map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="text-center"
            >
              <p className="font-serif text-4xl font-bold text-maroon">{badge.value}</p>
              <p className="font-medium text-charcoal">{badge.label}</p>
              <p className="text-sm text-muted-foreground">{badge.subtext}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionContainer>
  )
}
