"use client"

import type React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionContainerProps {
  children: React.ReactNode
  className?: string
  id?: string
  variant?: "cream" | "maroon" | "gradient" | "white"
}

export function SectionContainer({ children, className, id, variant = "cream" }: SectionContainerProps) {
  const variants = {
    cream: "bg-cream",
    maroon: "bg-maroon text-cream",
    gradient: "bg-gradient-to-b from-cream via-cream-dark to-cream",
    white: "bg-white",
  }

  return (
    <motion.section
      id={id}
      // initial={{ opacity: 0, y: 40 }}
      // whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn("py-16 md:py-24 lg:py-32", variants[variant], className)}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">{children}</div>
    </motion.section>
  )
}
