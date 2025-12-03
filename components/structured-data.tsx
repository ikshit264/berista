export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: "Berista Vercel",
    alternateName: "Berista Vercel Bakery & Café",
    description:
      "Premium bakery and café offering artisanal cakes, pastries, breads, and specialty coffee in South Mumbai.",
    url: "https://berista-vercel.com",
    logo: "https://berista-vercel.com/logo.png",
    image: "https://berista-vercel.com/storefront.jpg",
    telephone: "+91 22 2654 8900",
    email: "hello@beristavercel.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "42, Royal Heritage Lane, Colaba",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400005",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.9067,
      longitude: 72.8147,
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
    priceRange: "₹₹",
    servesCuisine: ["Bakery", "Café", "Desserts", "Continental"],
    hasMenu: "https://berista-vercel.com/menu",
    acceptsReservations: true,
    paymentAccepted: "Cash, Credit Card, UPI, Debit Card",
    currenciesAccepted: "INR",
    sameAs: [
      "https://www.facebook.com/beristavercel",
      "https://www.instagram.com/beristavercel",
      "https://twitter.com/beristavercel",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "2847",
      bestRating: "5",
      worstRating: "1",
    },
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
