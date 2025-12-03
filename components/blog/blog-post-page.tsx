"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowLeft, User, Share2, Facebook, Twitter, Linkedin } from "lucide-react"
import { SectionContainer } from "@/components/ui/section-container"
import { SectionDivider } from "@/components/ui/section-divider"
import { type BlogPost, blogPosts } from "@/lib/data/blog"

interface BlogPostPageProps {
  post: BlogPost
}

export default function BlogPostPage({ post }: BlogPostPageProps) {
  const relatedPosts = blogPosts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3)

  return (
    <main className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="relative bg-linear-to-br from-maroon via-maroon-light to-maroon pt-32 pb-20 md:pt-40 md:pb-28 min-h-[60vh] flex items-center">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-cream/80 hover:text-gold transition-colors duration-300 mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <div className="max-w-4xl">
              <span className="inline-block px-4 py-1.5 bg-gold text-maroon text-sm font-semibold rounded-full mb-4">
                {post.category}
              </span>

              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream mb-6 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-cream/70">
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
        <SectionDivider position="bottom" fill="fill-cream" />
      </section>

      {/* Featured Image */}
      <SectionContainer className="py-0 -mt-8 md:-mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl"
        >
          <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
        </motion.div>
      </SectionContainer>

      {/* Content */}
      <SectionContainer className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="prose prose-lg max-w-none"
          >
            {/* Article content - rendered as structured paragraphs */}
            <p className="text-charcoal/80 text-lg leading-relaxed mb-6">{post.excerpt}</p>

            <h2 className="font-serif text-2xl text-charcoal mt-8 mb-4">Introduction</h2>
            <p className="text-charcoal/80 leading-relaxed mb-6">
              At Berista Vercel, we believe that the art of baking is a journey of continuous learning and
              experimentation. Whether you are a home baker looking to perfect your skills or a curious food enthusiast,
              understanding the fundamentals can transform your creations from good to extraordinary.
            </p>

            <h2 className="font-serif text-2xl text-charcoal mt-8 mb-4">The Secret to Perfect Results</h2>
            <p className="text-charcoal/80 leading-relaxed mb-6">
              Quality ingredients are the foundation of exceptional baked goods. We source our flour from heritage
              mills, use European-style butter with higher fat content, and select seasonal fruits at peak ripeness.
              These choices make all the difference in the final product.
            </p>

            <blockquote className="border-l-4 border-gold pl-6 my-8 italic text-charcoal/70">
              &ldquo;Baking is both an art and a science. Master the science, and you&apos;ll have the freedom to
              express your creativity.&rdquo;
              <cite className="block mt-2 text-sm not-italic text-maroon">— Chef Ananya Sharma, Head Pastry Chef</cite>
            </blockquote>

            <h2 className="font-serif text-2xl text-charcoal mt-8 mb-4">Tips for Home Bakers</h2>
            <ul className="list-disc list-inside text-charcoal/80 space-y-3 mb-6">
              <li>Always measure ingredients by weight for consistency</li>
              <li>Bring butter and eggs to room temperature before mixing</li>
              <li>Don&apos;t overmix your batter - it leads to tough textures</li>
              <li>Invest in an oven thermometer for accurate temperatures</li>
              <li>Let your baked goods cool completely before decorating</li>
            </ul>

            <h2 className="font-serif text-2xl text-charcoal mt-8 mb-4">Final Thoughts</h2>
            <p className="text-charcoal/80 leading-relaxed mb-6">
              We hope these insights from our kitchen inspire you to experiment and create. Remember, every master baker
              started as a beginner. Embrace the process, learn from your mistakes, and most importantly, enjoy every
              delicious moment of your baking journey.
            </p>
          </motion.div>

          {/* Share */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 pt-8 border-t border-gold/20"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2 text-charcoal/70">
                <Share2 className="w-5 h-5" />
                <span className="font-medium">Share this article:</span>
              </div>
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                >
                  <Facebook className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                >
                  <Twitter className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#0A66C2] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionContainer>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal">Related Articles</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost, index) => (
                <motion.article
                  key={relatedPost.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Link href={`/blog/${relatedPost.slug}`}>
                    <motion.div
                      className="bg-cream rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                      whileHover={{ y: -4 }}
                    >
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={relatedPost.image || "/placeholder.svg"}
                          alt={relatedPost.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-serif text-lg text-charcoal group-hover:text-maroon transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-charcoal/60 text-sm mt-2">{relatedPost.readTime}</p>
                      </div>
                    </motion.div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
