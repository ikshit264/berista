import type { Metadata } from "next"
import { ContactPage } from "@/components/contact/contact-page"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Visit our café in Jubilee Hills, Hyderabad or reach out for inquiries, reservations, and bulk orders. We'd love to hear from you!",
  openGraph: {
    title: "Contact Us | Berista Vercel",
    description: "Find us at Jubilee Hills, Hyderabad. Contact us for orders, reservations, and inquiries.",
  },
}

export default function Contact() {
  return (
    <main>
      <ContactPage />
    </main>
  )
}
