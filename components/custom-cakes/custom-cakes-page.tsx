"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { SectionContainer } from "@/components/ui/section-container"
import { SectionDivider } from "@/components/ui/section-divider"
import { AnimatedButton } from "@/components/ui/animated-button"
import { OrderInvoice } from "@/components/ui/order-invoice"

const occasions = ["Wedding", "Birthday", "Anniversary", "Baby Shower", "Graduation", "Corporate Event", "Other"]

const cakeTypes = [
  "Fondant Cake",
  "Buttercream Cake",
  "Naked Cake",
  "Drip Cake",
  "Tiered Cake",
  "Photo Cake",
  "Theme Cake",
]

const flavors = [
  "Red Velvet",
  "Chocolate Truffle",
  "Vanilla",
  "Butterscotch",
  "Mango",
  "Pineapple",
  "Black Forest",
  "Coffee Walnut",
  "Custom Flavor",
]

const weights = ["1 kg", "1.5 kg", "2 kg", "3 kg", "5 kg", "7 kg", "10 kg+"]

const shapes = ["Round", "Square", "Heart", "Rectangle", "Custom Shape"]

const sampleCakes = [
  {
    src: "/elegant-multi-tier-wedding-cake-gold-accents.jpg",
    alt: "Elegant multi-tier wedding cake",
    title: "Royal Wedding",
  },
  {
    src: "/colorful-birthday-cake-celebration.jpg",
    alt: "Colorful birthday celebration cake",
    title: "Birthday Joy",
  },
  {
    src: "/chocolate-truffle-cake-rich-dark.jpg",
    alt: "Rich chocolate truffle cake",
    title: "Chocolate Dreams",
  },
  {
    src: "/modern-minimalist-wedding-cake.jpg",
    alt: "Modern minimalist wedding cake",
    title: "Modern Elegance",
  },
]

export function CustomCakesPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    occasion: "",
    cakeType: "",
    flavor: "",
    weight: "",
    shape: "",
    theme: "",
    details: "",
    deliveryOption: "delivery",
    deliveryDate: "",
    notes: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [lastOrder, setLastOrder] = useState<{
    orderId: string
    date: string
    customer: { name: string; phone: string; email: string }
    items: { label: string; value: string }[]
  } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const orderId = Math.random().toString(36).substr(2, 9).toUpperCase()
    setLastOrder({
      orderId,
      date: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }),
      customer: {
        name: formData.name,
        phone: formData.phone,
        email: formData.email
      },
      items: [
        { label: "Occasion", value: formData.occasion },
        { label: "Cake Type", value: formData.cakeType },
        { label: "Flavor", value: formData.flavor },
        { label: "Weight", value: formData.weight },
        { label: "Shape", value: formData.shape },
        { label: "Delivery", value: formData.deliveryOption === 'pickup' ? 'Self Pickup' : `Delivery on ${formData.deliveryDate}` },
      ]
    })

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-linear-to-br from-maroon via-maroon-light to-maroon pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#D4AF37_1px,transparent_1px)] bg-size-[40px_40px]" />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4">
              Bring Your Vision to Life
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
              Custom <span className="text-gold">Cakes</span>
            </h1>
            <p className="text-cream/80 text-lg leading-relaxed">
              Every celebration deserves a centerpiece as unique as the moment itself. Let our master bakers craft the
              cake of your dreams.
            </p>
          </motion.div>
        </div>
        <SectionDivider position="bottom" fill="fill-cream" />
      </section>

      {/* Order Form Section */}
      <SectionContainer variant="gradient">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left - Description */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="lg:col-span-2"
          >
            <span className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4">
              How It Works
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
              Design Your <span className="text-maroon">Masterpiece</span>
            </h2>
            <div className="space-y-6 text-muted-foreground">
              <p>
                From intimate gatherings to grand celebrations, we create custom cakes that become the highlight of your
                event. Our process is simple:
              </p>

              <div className="space-y-4">
                {[
                  {
                    step: "1",
                    title: "Share Your Vision",
                    desc: "Fill out the form with your cake requirements and preferences.",
                  },
                  {
                    step: "2",
                    title: "Consultation",
                    desc: "Our team will reach out to discuss designs, flavors, and pricing.",
                  },
                  { step: "3", title: "Confirmation", desc: "Confirm your order with a 50% advance payment." },
                  {
                    step: "4",
                    title: "Creation & Delivery",
                    desc: "We craft and deliver your cake fresh on the chosen date.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <span className="w-8 h-8 bg-maroon text-cream rounded-full flex items-center justify-center font-semibold text-sm shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-semibold text-charcoal">{item.title}</h3>
                      <p className="text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 p-6 bg-cream-dark/50 rounded-xl border border-cream-dark">
              <h3 className="font-semibold text-charcoal mb-2">Pricing Guide</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Basic Custom Cakes: Starting ₹1,200/kg</li>
                <li>• Designer Fondant Cakes: Starting ₹1,800/kg</li>
                <li>• Multi-tier Wedding Cakes: Starting ₹2,500/kg</li>
                <li>• Photo & Theme Cakes: Starting ₹1,500/kg</li>
              </ul>
              <p className="text-xs text-muted-foreground mt-3">
                *Final pricing depends on design complexity and customizations
              </p>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="lg:col-span-3"
          >
            {isSubmitted && lastOrder ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl p-8 md:p-12 text-center border border-cream-dark/30 shadow-lg"
              >
                <div className="max-w-md mx-auto">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                  <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">Order Request Submitted!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thank you for your request. Here is a summary of your custom cake details.
                  </p>

                  <OrderInvoice
                    orderId={lastOrder.orderId}
                    date={lastOrder.date}
                    customerDetails={lastOrder.customer}
                    items={lastOrder.items}
                    title="Order Request"
                    note="* This is a provisional order request. Final price and details will be confirmed by our team."
                  />

                  <div className="mt-8">
                    <AnimatedButton onClick={() => setIsSubmitted(false)} variant="primary">
                      Submit Another Order
                    </AnimatedButton>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-6 md:p-8 border border-cream-dark/30 shadow-lg"
              >
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-6">Custom Cake Order Form</h3>

                <div className="space-y-6">
                  {/* Contact Info */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                      placeholder="you@example.com"
                    />
                  </div>

                  {/* Cake Details */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">Occasion *</label>
                      <select
                        name="occasion"
                        value={formData.occasion}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                      >
                        <option value="">Select occasion</option>
                        {occasions.map((occ) => (
                          <option key={occ} value={occ}>
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">Cake Type *</label>
                      <select
                        name="cakeType"
                        value={formData.cakeType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                      >
                        <option value="">Select type</option>
                        {cakeTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">Flavor *</label>
                      <select
                        name="flavor"
                        value={formData.flavor}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                      >
                        <option value="">Select flavor</option>
                        {flavors.map((flavor) => (
                          <option key={flavor} value={flavor}>
                            {flavor}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">Weight *</label>
                      <select
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                      >
                        <option value="">Select weight</option>
                        {weights.map((wt) => (
                          <option key={wt} value={wt}>
                            {wt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">Shape *</label>
                      <select
                        name="shape"
                        value={formData.shape}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                      >
                        <option value="">Select shape</option>
                        {shapes.map((shape) => (
                          <option key={shape} value={shape}>
                            {shape}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Theme / Design Details *</label>
                    <textarea
                      name="details"
                      value={formData.details}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none"
                      placeholder="Describe your design, colors, text on cake, any reference images..."
                    />
                  </div>

                  {/* Delivery Options */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">Delivery Option *</label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="deliveryOption"
                            value="delivery"
                            checked={formData.deliveryOption === "delivery"}
                            onChange={handleChange}
                            className="w-4 h-4 text-maroon focus:ring-gold"
                          />
                          <span>Delivery</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="deliveryOption"
                            value="pickup"
                            checked={formData.deliveryOption === "pickup"}
                            onChange={handleChange}
                            className="w-4 h-4 text-maroon focus:ring-gold"
                          />
                          <span>Self Pickup</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">Required Date *</label>
                      <input
                        type="date"
                        name="deliveryDate"
                        value={formData.deliveryDate}
                        onChange={handleChange}
                        required
                        min={new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]}
                        className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Additional Notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={2}
                      className="w-full px-4 py-3 rounded-lg border border-cream-dark bg-cream/30 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none"
                      placeholder="Any allergies, dietary restrictions, or special instructions..."
                    />
                  </div>

                  <AnimatedButton type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      "Submit Order Request"
                    )}
                  </AnimatedButton>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting, you agree to receive a callback from our team. Minimum 48 hours notice required for
                    all custom orders.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </SectionContainer>

      {/* Sample Cakes Gallery */}
      <SectionContainer variant="white">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4"
          >
            Inspiration Gallery
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl font-bold text-charcoal"
          >
            Past Creations
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {sampleCakes.map((cake, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="relative aspect-3/4 rounded-xl overflow-hidden group cursor-pointer"
            >
              <Image
                src={cake.src || "/placeholder.svg"}
                alt={cake.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-maroon/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-serif text-cream font-medium">{cake.title}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <AnimatedButton href="/gallery" variant="outline">
            View Full Gallery
          </AnimatedButton>
        </div>
      </SectionContainer>
    </>
  )
}
