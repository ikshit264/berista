import type { Metadata } from "next"
import BlogPage from "@/components/blog/blog-page"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Explore baking tips, seasonal recipes, behind-the-scenes stories, and the latest news from Berista Vercel bakery and café.",
  openGraph: {
    title: "Blog | Berista Vercel",
    description:
      "Explore baking tips, seasonal recipes, behind-the-scenes stories, and the latest news from Berista Vercel bakery and café.",
  },
}

export default function Blog() {
  return (
    <main>
      <BlogPage />
    </main>
  )
}
