"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { SectionContainer } from "@/components/ui/section-container"
import { SectionDivider } from "@/components/ui/section-divider"
import { chefProfiles, milestones } from "@/lib/data/team"
import { AnimatedButton } from "@/components/ui/animated-button"

export function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-linear-to-br from-maroon via-maroon-light to-maroon pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#D4AF37_1px,transparent_1px)] bg-size-[40px_40px]" />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4">Our Story</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
              About <span className="text-gold">Berista Vercel</span>
            </h1>
            <p className="text-cream/80 text-lg leading-relaxed">
              Where passion meets precision, and every creation tells a story of craftsmanship, tradition, and the
              finest ingredients.
            </p>
          </motion.div>
        </div>
        <SectionDivider position="bottom" fill="fill-cream" />
      </section>

      {/* Story Section */}
      <SectionContainer variant="cream">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4">
              Our Beginning
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
              A Dream Baked with <span className="text-maroon">Love</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Berista Vercel began in 2015 as a small café in Jubilee Hills, born from a simple dream: to create a
                space where the art of baking meets the warmth of hospitality. Founded by two friends who shared a
                passion for exceptional pastries and perfect coffee, we started with just 10 seats and an endless supply
                of ambition.
              </p>
              <p>
                Our name, "Berista Vercel," combines "Barista" with "Berisha" – the Albanian word for making, creating.
                It reflects our belief that every cup of coffee and every slice of cake is an act of creation, a moment
                of craft.
              </p>
              <p>
                Today, we've grown into Hyderabad's most celebrated bakery and café, but our commitment remains
                unchanged: to source the finest ingredients, honor traditional techniques, and create moments of joy,
                one bite at a time.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-4/5 rounded-2xl overflow-hidden">
              <Image
                src="/cozy-cafe-interior-warm-lighting.jpg"
                alt="Inside Berista Vercel café"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gold/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-maroon/20 rounded-2xl -z-10" />
          </motion.div>
        </div>
      </SectionContainer>

      {/* Mission & Values */}
      <SectionContainer variant="white">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4"
          >
            What Drives Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl font-bold text-charcoal"
          >
            Our Values
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Uncompromising Quality",
              description:
                "We source the finest Belgian chocolate, French butter, and locally-grown produce. Every ingredient is chosen with care.",
              icon: "✨",
            },
            {
              title: "Artisanal Craft",
              description:
                "No shortcuts. Our sourdough ferments for 48 hours. Our croissants have 72 layers. Perfection takes patience.",
              icon: "🎨",
            },
            {
              title: "Community First",
              description:
                'We support local farmers, employ fairly, and give back through our "Sweet Dreams" initiative for underprivileged children.',
              icon: "💝",
            },
          ].map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-cream rounded-2xl p-8 text-center border border-cream-dark/30 hover:border-gold/40 transition-all"
            >
              <span className="text-4xl mb-4 block">{value.icon}</span>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">{value.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </SectionContainer>

      {/* Timeline */}
      <SectionContainer variant="gradient">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4"
          >
            Our Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl font-bold text-charcoal"
          >
            Milestones
          </motion.h2>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gold/30 -translate-x-1/2" />

          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex items-center gap-8 mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-gold rounded-full -translate-x-1/2 z-10 ring-4 ring-cream" />

              {/* Content */}
              <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                <span className="inline-block text-gold font-bold text-lg mb-2">{milestone.year}</span>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">{milestone.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{milestone.description}</p>
              </div>

              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </SectionContainer>

      {/* Meet the Team */}
      <SectionContainer variant="white">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-gold font-medium tracking-wider uppercase text-sm mb-4"
          >
            The Faces Behind the Magic
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4"
          >
            Meet Our <span className="text-maroon">Artisans</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-xl mx-auto"
          >
            World-class talent united by a shared passion for extraordinary creations
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {chefProfiles.map((chef, index) => (
            <motion.div
              key={chef.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-cream rounded-2xl overflow-hidden border border-cream-dark/30 hover:border-gold/40 transition-all hover:shadow-xl"
            >
              <div className="relative aspect-3/4 overflow-hidden">
                <Image
                  src={
                    index === 0
                      ? "/professional-indian-female-pastry-chef-portrait-el.jpg"
                      : index === 1
                        ? "/professional-male-baker-chef-portrait-warm-lightin.jpg"
                        : "/professional-female-barista-portrait-cafe-setting.jpg"
                  }
                  alt={chef.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-maroon/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-1">{chef.name}</h3>
                <p className="text-gold font-medium text-sm mb-2">{chef.role}</p>
                <p className="text-muted-foreground text-sm mb-4">{chef.specialty}</p>

                <blockquote className="text-charcoal italic text-sm border-l-2 border-gold pl-4">
                  "{chef.quote}"
                </blockquote>

                <p className="text-muted-foreground text-xs mt-4">{chef.experience}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionContainer>

      {/* CTA */}
      <section className="bg-maroon py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl font-bold text-cream mb-4"
          >
            Ready to Experience the Magic?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-cream/80 mb-8 max-w-xl mx-auto"
          >
            Visit us today or explore our menu online. Every visit is a new discovery.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <AnimatedButton href="/menu" variant="gold" size="lg">
              Explore Menu
            </AnimatedButton>
            <AnimatedButton href="/contact" variant="secondary" size="lg">
              Visit Us
            </AnimatedButton>
          </motion.div>
        </div>
      </section>
    </>
  )
}
