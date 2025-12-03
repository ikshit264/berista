"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"
import { useCart } from "@/lib/context/cart-context"
import { AnimatedButton } from "@/components/ui/animated-button"
import { cn } from "@/lib/utils"
import { OrderInvoice } from "@/components/ui/order-invoice"

export function CartSidebar() {
    const { items, isOpen, toggleCart, removeItem, updateQuantity, cartTotal, clearCart } = useCart()
    const [view, setView] = useState<"cart" | "checkout" | "success">("cart")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
        notes: "",
    })
    const [lastOrder, setLastOrder] = useState<{
        items: any[]
        total: number
        orderId: string
        date: string
        customer: typeof formData
    } | null>(null)

    const handleCheckout = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500))
        const orderId = Math.random().toString(36).substr(2, 9).toUpperCase()
        setLastOrder({
            items: [...items],
            total: cartTotal,
            orderId,
            date: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }),
            customer: { ...formData }
        })

        setIsSubmitting(false)
        setView("success")
        clearCart()
    }

    const resetCart = () => {
        setView("cart")
        toggleCart()
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />
                    {/* Sidebar */}
                    <motion.div
                        id="cart-sidebar-container"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-cream shadow-2xl z-50 flex flex-col border-l border-gold/20"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gold/10 bg-white print:hidden">
                            <h2 className="font-serif text-2xl font-bold text-charcoal flex items-center gap-2">
                                <ShoppingBag className="w-6 h-6 text-maroon" />
                                {view === "cart" && "Your Cart"}
                                {view === "checkout" && "Checkout"}
                                {view === "success" && "Order Placed"}
                            </h2>
                            <button
                                onClick={toggleCart}
                                className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-500"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6">
                            {view === "cart" && (
                                <>
                                    {items.length === 0 ? (
                                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                            <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center">
                                                <ShoppingBag className="w-10 h-10 text-stone-300" />
                                            </div>
                                            <div>
                                                <p className="text-lg font-medium text-charcoal">Your cart is empty</p>
                                                <p className="text-stone-500 text-sm">Looks like you haven't added any treats yet.</p>
                                            </div>
                                            <AnimatedButton onClick={toggleCart} variant="outline" className="mt-4">
                                                Continue Shopping
                                            </AnimatedButton>
                                        </div>
                                    ) : (
                                        <div className="space-y-6">
                                            {items.map((item) => (
                                                <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-stone-100">
                                                    <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-stone-100">
                                                        <Image
                                                            src={item.image || "/placeholder.svg"}
                                                            alt={item.name}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                    <div className="flex-1 flex flex-col justify-between">
                                                        <div>
                                                            <h3 className="font-medium text-charcoal line-clamp-1">{item.name}</h3>
                                                            <p className="text-maroon font-bold text-sm">₹{item.price.toLocaleString("en-IN")}</p>
                                                        </div>
                                                        <div className="flex items-center justify-between mt-2">
                                                            <div className="flex items-center gap-3 bg-stone-50 rounded-full px-2 py-1 border border-stone-200">
                                                                <button
                                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                    className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white text-stone-600 transition-colors"
                                                                >
                                                                    <Minus className="w-3 h-3" />
                                                                </button>
                                                                <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                                                                <button
                                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                    className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-white text-stone-600 transition-colors"
                                                                >
                                                                    <Plus className="w-3 h-3" />
                                                                </button>
                                                            </div>
                                                            <button
                                                                onClick={() => removeItem(item.id)}
                                                                className="text-stone-400 hover:text-red-500 transition-colors p-1"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}

                            {view === "checkout" && (
                                <form id="checkout-form" onSubmit={handleCheckout} className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-charcoal mb-1.5">Full Name *</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-charcoal mb-1.5">Phone Number *</label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-charcoal mb-1.5">Delivery Address *</label>
                                        <textarea
                                            required
                                            rows={3}
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none"
                                            placeholder="Enter complete address"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-charcoal mb-1.5">Special Instructions</label>
                                        <textarea
                                            rows={2}
                                            value={formData.notes}
                                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-lg border border-stone-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none"
                                            placeholder="Any allergies or delivery instructions..."
                                        />
                                    </div>
                                </form>
                            )}

                            {view === "success" && lastOrder && (
                                <div className="h-full flex flex-col items-center">
                                    <div className="text-center mb-2 shrink-0">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2"
                                        >
                                            <CheckCircle className="w-8 h-8 text-green-600" />
                                        </motion.div>
                                        <h3 className="font-serif text-xl font-bold text-charcoal">Order Placed!</h3>
                                    </div>

                                    <div className="w-full">
                                        <OrderInvoice
                                            orderId={lastOrder.orderId}
                                            date={lastOrder.date}
                                            customerDetails={lastOrder.customer}
                                            items={lastOrder.items.map(item => ({
                                                label: `${item.name} x ${item.quantity}`,
                                                value: item.price * item.quantity,
                                                isPrice: true
                                            }))}
                                            total={lastOrder.total}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {
                            view !== "success" && items.length > 0 && (
                                <div className="p-6 bg-white border-t border-gold/10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-stone-600">Subtotal</span>
                                        <span className="font-serif text-2xl font-bold text-maroon">
                                            ₹{cartTotal.toLocaleString("en-IN")}
                                        </span>
                                    </div>

                                    {view === "cart" ? (
                                        <AnimatedButton
                                            onClick={() => setView("checkout")}
                                            variant="gold"
                                            size="lg"
                                            className="w-full justify-center"
                                        >
                                            Proceed to Checkout
                                            <ArrowRight className="w-4 h-4 ml-2" />
                                        </AnimatedButton>
                                    ) : (
                                        <div className="flex gap-3">
                                            <button
                                                type="button"
                                                onClick={() => setView("cart")}
                                                className="px-6 py-3 rounded-full border border-stone-200 font-medium hover:bg-stone-50 transition-colors"
                                            >
                                                Back
                                            </button>
                                            <AnimatedButton
                                                // @ts-ignore
                                                onClick={(e) => {
                                                    const form = document.getElementById("checkout-form") as HTMLFormElement
                                                    if (form) form.requestSubmit()
                                                }}
                                                variant="primary"
                                                size="lg"
                                                className="flex-1 justify-center"
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting ? "Placing Order..." : "Place Order"}
                                            </AnimatedButton>
                                        </div>
                                    )}
                                </div>
                            )
                        }

                        {
                            view === "success" && (
                                <div className="p-6 bg-white border-t border-gold/10">
                                    <AnimatedButton
                                        onClick={resetCart}
                                        variant="primary"
                                        size="lg"
                                        className="w-full justify-center"
                                    >
                                        Close
                                    </AnimatedButton>
                                </div>
                            )
                        }
                    </motion.div >
                </>
            )
            }
        </AnimatePresence >
    )
}
