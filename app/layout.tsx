import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { CartProvider } from "@/lib/context/cart-context"
import { CartSidebar } from "@/components/cart/cart-sidebar"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: {
    default: "Berista Vercel | Royal Bakes & Crafted Brews",
    template: "%s | Berista Vercel",
  },
  description:
    "Experience the finest artisanal bakery and café in Hyderabad. Premium cakes, pastries, artisanal breads, and expertly crafted coffee in a luxurious royal ambience.",
  keywords: [
    "bakery",
    "café",
    "cakes",
    "pastries",
    "coffee",
    "artisan bread",
    "custom cakes",
    "wedding cakes",
    "Hyderabad bakery",
    "premium desserts",
  ],
  authors: [{ name: "Berista Vercel" }],
  creator: "Berista Vercel",
  publisher: "Berista Vercel",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://berista-vercel.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Berista Vercel | Royal Bakes & Crafted Brews",
    description:
      "Experience the finest artisanal bakery and café in the city. Premium cakes, pastries, artisanal breads, and expertly crafted coffee.",
    url: "https://berista-vercel.com",
    siteName: "Berista Vercel",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Berista Vercel - Royal Bakery & Café",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Berista Vercel | Royal Bakes & Crafted Brews",
    description: "Experience the finest artisanal bakery and café in the city.",
    images: ["/og-image.jpg"],
    creator: "@beristavercel",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF7E9" },
    { media: "(prefers-color-scheme: dark)", color: "#3B0B2F" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

// JSON-LD structured data for Local Business
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": "https://berista-vercel.com/#bakery",
  name: "Berista Vercel",
  alternateName: "Berista Vercel Bakery & Café",
  description: "Premium artisanal bakery and café offering royal bakes and crafted brews in Hyderabad",
  url: "https://berista-vercel.com",
  logo: "https://berista-vercel.com/logo.png",
  image: "https://berista-vercel.com/og-image.jpg",
  telephone: "+91-98765-43210",
  email: "hello@beristavercel.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "42, Royal Heritage Lane, Jubilee Hills",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500033",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "17.4326",
    longitude: "78.4071",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:00",
      closes: "23:00",
    },
  ],
  priceRange: "₹₹₹",
  servesCuisine: ["Bakery", "Café", "Desserts", "Continental"],
  hasMenu: "https://berista-vercel.com/menu",
  acceptsReservations: true,
  paymentAccepted: ["Cash", "Credit Card", "Debit Card", "UPI"],
  currenciesAccepted: "INR",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "2847",
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    "https://www.facebook.com/beristavercel",
    "https://www.instagram.com/beristavercel",
    "https://twitter.com/beristavercel",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        <CartProvider>
          <Navbar />
          <div className="min-h-screen">{children}</div>
          <Footer />
          <CartSidebar />
          <Analytics />
          <Toaster />
        </CartProvider>
      </body>
    </html>
  )
}
