"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { AnimatedButton } from "@/components/ui/animated-button"
import { ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/context/cart-context"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/custom-cakes", label: "Custom Cakes" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { cartCount, toggleCart } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled ? "bg-cream/95 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-5",
        )}
      >
        <nav className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 10 }}
                className={cn(
                  "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-colors duration-300",
                  isScrolled ? "bg-maroon" : "bg-cream",
                )}
              >
                <span
                  className={cn(
                    "font-serif text-lg md:text-xl font-bold transition-colors duration-300",
                    isScrolled ? "text-gold" : "text-maroon",
                  )}
                >
                  B
                </span>
              </motion.div>
              <div className="hidden sm:block">
                <h1
                  className={cn(
                    "font-serif text-xl md:text-2xl font-bold transition-colors duration-300",
                    isScrolled ? "text-maroon" : "text-cream",
                  )}
                >
                  Berista Vercel
                </h1>
                <p
                  className={cn(
                    "text-xs -mt-0.5 transition-colors duration-300",
                    isScrolled ? "text-muted-foreground" : "text-cream/80",
                  )}
                >
                  Royal Bakes & Crafted Brews
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="relative group">
                  <span
                    className={cn(
                      "text-sm font-medium transition-colors duration-300",
                      pathname === link.href
                        ? "text-gold"
                        : isScrolled
                          ? "text-charcoal hover:text-maroon"
                          : "text-cream/90 hover:text-white",
                    )}
                  >
                    {link.label}
                  </span>
                  <motion.span
                    className="absolute -bottom-1 left-0 h-0.5 bg-gold"
                    animate={{ width: pathname === link.href ? "100%" : "0%" }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              ))}
            </div>

            {/* CTA Button & Cart */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={toggleCart}
                className="relative p-2 text-cream hover:text-gold transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-maroon text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <AnimatedButton href="/custom-cakes" variant="primary" size="sm">
                Order Custom Cake
              </AnimatedButton>
            </div>

            {/* Mobile Cart & Menu Button */}
            <div className="lg:hidden flex items-center gap-4">
              <button
                onClick={toggleCart}
                className="relative p-2 text-cream hover:text-gold transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-maroon text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                aria-label="Toggle menu"
              >
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className={cn(
                    "w-6 h-0.5 origin-center transition-colors duration-300",
                    isScrolled || isMobileMenuOpen ? "bg-maroon" : "bg-cream",
                  )}
                />
                <motion.span
                  animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className={cn(
                    "w-6 h-0.5 transition-colors duration-300",
                    isScrolled || isMobileMenuOpen ? "bg-maroon" : "bg-cream",
                  )}
                />
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className={cn(
                    "w-6 h-0.5 origin-center transition-colors duration-300",
                    isScrolled || isMobileMenuOpen ? "bg-maroon" : "bg-cream",
                  )}
                />
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden pt-20"
          >
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.nav
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-cream mx-4 rounded-2xl shadow-2xl p-6 border border-cream-dark"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "block py-3 px-4 rounded-lg font-medium transition-colors",
                        pathname === link.href ? "bg-maroon text-cream" : "text-charcoal hover:bg-cream-dark",
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="pt-4 border-t border-cream-dark"
                >
                  <AnimatedButton
                    href="/custom-cakes"
                    variant="gold"
                    size="lg"
                    className="w-full"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Order Custom Cake
                  </AnimatedButton>
                </motion.div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
