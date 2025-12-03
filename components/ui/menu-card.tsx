import Image from "next/image"
import { motion } from "framer-motion"
import type { MenuItem } from "@/lib/data/menu"
import { cn } from "@/lib/utils"
import { useCart } from "@/lib/context/cart-context"
import { Plus } from "lucide-react"

interface MenuCardProps {
  item: MenuItem
  index?: number
}

export function MenuCard({ item, index = 0 }: MenuCardProps) {
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem({
      id: item.name, // Using name as ID for simplicity, ideally should be a unique ID
      name: item.name,
      price: item.price,
      image: item.image,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * .5 }}
      className="group flex flex-col md:flex-row gap-4 md:gap-6 items-start py-6 border-b border-dashed border-stone-300 last:border-0"
    >
      {/* Image Section */}
      <div className="relative w-full md:w-32 h-48 md:h-32 shrink-0 rounded-lg overflow-hidden shadow-sm bg-stone-100">
        <Image
          src={item.image || "/placeholder.svg"}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content Section */}
      <div className="flex-1 w-full">
        <div className="flex justify-between items-baseline gap-4 mb-2">
          <div className="flex items-center gap-2">
            <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-maroon transition-colors">
              {item.name}
            </h3>
            {item.isVeg && (
              <span
                className="w-4 h-4 border-2 border-green-600 rounded-sm flex items-center justify-center shrink-0"
                title="Vegetarian"
              >
                <span className="w-2 h-2 bg-green-600 rounded-full" />
              </span>
            )}
            {item.isSignature && <span className="text-gold text-sm" title="Signature Item">★</span>}
          </div>

          {/* Price with dotted leader for desktop look, though flex-between handles it well */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-serif text-xl font-bold text-maroon">₹{item.price.toLocaleString("en-IN")}</span>
            <button
              onClick={handleAddToCart}
              className="w-8 h-8 rounded-full bg-maroon text-cream flex items-center justify-center hover:bg-gold hover:text-maroon transition-colors shadow-sm"
              aria-label={`Add ${item.name} to cart`}
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        <p className="text-stone-600 text-sm italic leading-relaxed mb-3 font-medium font-serif opacity-90">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold rounded-full border",
                tag === "Bestseller" && "bg-gold/10 text-warm-brown border-gold/30",
                tag === "New" && "bg-green-50 text-green-700 border-green-200",
                tag === "Premium" && "bg-maroon/5 text-maroon border-maroon/20",
                !["Bestseller", "New", "Premium"].includes(tag) &&
                "bg-stone-100 text-stone-500 border-stone-200",
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
