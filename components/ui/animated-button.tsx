"use client"

import type React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface AnimatedButtonProps {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline" | "gold"
  size?: "sm" | "md" | "lg"
  href?: string
  onClick?: () => void
  className?: string
  type?: "button" | "submit"
  disabled?: boolean
}

export function AnimatedButton({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className,
  type = "button",
  disabled = false,
}: AnimatedButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"

  const variants = {
    primary: "bg-maroon text-cream hover:bg-maroon-light focus:ring-maroon",
    secondary: "bg-cream text-maroon hover:bg-cream-dark focus:ring-cream",
    outline: "border-2 border-maroon text-maroon hover:bg-maroon hover:text-cream focus:ring-maroon",
    gold: "bg-gold text-maroon hover:bg-gold-light focus:ring-gold",
  }

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }

  const buttonContent = (
    <motion.span
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {buttonContent}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className="inline-block">
      {buttonContent}
    </button>
  )
}
