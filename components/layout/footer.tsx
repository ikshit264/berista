"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const footerLinks = {
  quickLinks: [
    { href: "/menu", label: "Our Menu" },
    { href: "/custom-cakes", label: "Custom Cakes" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About Us" },
  ],
  connect: [
    { href: "/contact", label: "Contact" },
    { href: "/blog", label: "Blog" },
    { href: "#careers", label: "Careers" },
    { href: "#franchise", label: "Franchise" },
  ],
}

const socialLinks = [
  {
    href: "#",
    label: "Instagram",
    icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    href: "#",
    label: "Facebook",
    icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    href: "#",
    label: "Twitter",
    icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
]

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
      className="bg-maroon text-cream"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                <span className="font-serif text-maroon text-xl font-bold">B</span>
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-cream">Berista Vercel</h2>
                <p className="text-gold text-sm">Royal Bakes & Crafted Brews</p>
              </div>
            </Link>
            <p className="text-cream/70 leading-relaxed mb-6">
              Where every bite tells a story of passion, tradition, and the finest ingredients. Experience the art of
              baking at its finest.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-cream/10 hover:bg-gold rounded-full flex items-center justify-center transition-colors group"
                >
                  <svg className="w-5 h-5 fill-cream group-hover:fill-maroon transition-colors" viewBox="0 0 24 24">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links - Desktop & Mobile */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Desktop View */}
            <div className="hidden md:block">
              <h3 className="font-serif text-lg font-semibold text-gold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-cream/70 hover:text-gold transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden md:block">
              <h3 className="font-serif text-lg font-semibold text-gold mb-6">Connect</h3>
              <ul className="space-y-3">
                {footerLinks.connect.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-cream/70 hover:text-gold transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile View - Accordion */}
            <div className="md:hidden col-span-1">
              <Accordion type="single" collapsible className="w-full border-cream/20">
                <AccordionItem value="quick-links" className="border-cream/20">
                  <AccordionTrigger className="text-gold font-serif hover:no-underline">Quick Links</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-3 pt-2 pb-4">
                      {footerLinks.quickLinks.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} className="text-cream/70 hover:text-gold transition-colors block">
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="connect" className="border-cream/20">
                  <AccordionTrigger className="text-gold font-serif hover:no-underline">Connect</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-3 pt-2 pb-4">
                      {footerLinks.connect.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} className="text-cream/70 hover:text-gold transition-colors block">
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold mb-6">Visit Us</h3>
            <address className="text-cream/70 not-italic space-y-3">
              <p>42, Royal Heritage Lane</p>
              <p>Jubilee Hills, Hyderabad</p>
              <p>Telangana 500033</p>
              <p className="pt-2">
                <a href="tel:+919876543210" className="hover:text-gold transition-colors">
                  +91 98765 43210
                </a>
              </p>
              <p>
                <a href="mailto:hello@beristavercel.com" className="hover:text-gold transition-colors">
                  hello@beristavercel.com
                </a>
              </p>
            </address>
            <div className="mt-6 pt-6 border-t border-cream/10">
              <p className="text-sm text-cream/50">
                <span className="text-gold">Mon-Fri:</span> 8 AM - 10 PM
              </p>
              <p className="text-sm text-cream/50">
                <span className="text-gold">Sat-Sun:</span> 9 AM - 11 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/50 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Berista Vercel. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-cream/50">
            <Link href="#privacy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="#terms" className="hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
