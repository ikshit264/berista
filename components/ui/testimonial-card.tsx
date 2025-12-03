"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import type { Testimonial } from "@/lib/data/testimonials"

interface TestimonialCardProps {
  testimonial: Testimonial
  index?: number
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, boxShadow: "0 20px 50px rgba(59, 11, 47, 0.12)" }}
      className="bg-white rounded-2xl p-6 md:p-8 border border-cream-dark/30 hover:border-gold/40 transition-all duration-300"
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < testimonial.rating ? "text-gold" : "text-cream-dark"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="font-serif text-lg text-charcoal leading-relaxed mb-6">"{testimonial.text}"</blockquote>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-linear-to-br from-maroon to-maroon-light flex items-center justify-center text-cream font-serif text-lg overflow-hidden relative">
          {testimonial.image ? (
            <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" />
          ) : (
            testimonial.name.charAt(0)
          )}
        </div>
        <div>
          <p className="font-semibold text-charcoal">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  )
}
