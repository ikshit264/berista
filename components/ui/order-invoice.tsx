"use client"

import { useRef } from "react"
import { Download } from "lucide-react"

interface InvoiceItem {
    label: string
    value: string | number
    isPrice?: boolean
}

interface OrderInvoiceProps {
    orderId: string
    date: string
    customerDetails: {
        name: string
        phone: string
        email?: string
        address?: string
    }
    items: InvoiceItem[]
    total?: number
    title?: string
    note?: string
}

export function OrderInvoice({
    orderId,
    date,
    customerDetails,
    items,
    total,
    title = "Tax Invoice",
    note
}: OrderInvoiceProps) {
    const invoiceRef = useRef<HTMLDivElement>(null)

    const handlePrint = () => {
        window.print()
    }

    return (
        <div className="w-full max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg border border-stone-200 my-6">
            <div id="printable-invoice" ref={invoiceRef} className="bg-white p-4">
                {/* Wrap the invoice content in an additional div for print styling */}
                <div>
                    {/* Header */}
                    <div className="text-center border-b border-dashed border-stone-300 pb-4 mb-4">
                        <h2 className="font-serif text-2xl font-bold text-maroon">Berista Vercel</h2>
                        <p className="text-xs text-stone-500 uppercase tracking-wider">Royal Bakes & Crafted Brews</p>
                        <p className="text-xs text-stone-500 mt-1">Jubilee Hills, Hyderabad</p>
                        <div className="mt-4">
                            <h3 className="font-bold text-charcoal text-lg uppercase tracking-widest">{title}</h3>
                            <p className="text-sm text-stone-500">#{orderId}</p>
                            <p className="text-xs text-stone-400">{date}</p>
                        </div>
                    </div>

                    {/* Customer Details */}
                    <div className="mb-6 text-sm">
                        <p><span className="font-semibold text-stone-700">Bill To:</span> {customerDetails.name}</p>
                        <p><span className="font-semibold text-stone-700">Phone:</span> {customerDetails.phone}</p>
                        {customerDetails.address && (
                            <p><span className="font-semibold text-stone-700">Address:</span> {customerDetails.address}</p>
                        )}
                        {customerDetails.email && (
                            <p><span className="font-semibold text-stone-700">Email:</span> {customerDetails.email}</p>
                        )}
                    </div>

                    {/* Items */}
                    <div className="mb-4">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-stone-200 text-left">
                                    <th className="pb-2 font-semibold text-stone-700">Item</th>
                                    <th className="pb-2 font-semibold text-stone-700 text-right">Value</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-100">
                                {items.map((item, index) => (
                                    <tr key={index}>
                                        <td className="py-2 text-stone-600 pr-2">{item.label}</td>
                                        <td className="py-2 text-right font-medium text-charcoal whitespace-nowrap">
                                            {item.isPrice && typeof item.value === 'number'
                                                ? `₹${item.value.toLocaleString("en-IN")}`
                                                : item.value}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Total */}
                    {total !== undefined && (
                        <div className="border-t border-dashed border-stone-300 pt-4 mb-6">
                            <div className="flex justify-between items-center text-lg font-bold text-maroon">
                                <span>Total Amount</span>
                                <span>₹{total.toLocaleString("en-IN")}</span>
                            </div>
                        </div>
                    )}

                    {note && (
                        <div className="text-xs text-stone-500 text-center italic mt-4 border-t border-stone-100 pt-2">
                            {note}
                        </div>
                    )}

                    {/* QR and Barcode Section */}
                    <div className="mt-8 pt-6 border-t border-stone-200 flex items-end justify-between">
                        <div className="flex flex-col gap-2">
                            <p className="text-[10px] font-semibold text-charcoal uppercase tracking-wider mb-1">Scan to Visit</p>
                            {/* QR Code */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=https://website.com`}
                                alt="QR Code"
                                className="w-20 h-20"
                            />
                        </div>

                        <div className="flex flex-col items-end gap-2">
                            {/* Barcode */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={`https://bwipjs-api.metafloor.com/?bcid=code128&text=${orderId}&scale=2&height=10&includetext`}
                                alt="Barcode"
                                className="h-12 opacity-80"
                            />
                            <p className="text-[10px] text-stone-400">Order Verification</p>
                        </div>
                    </div>

                    <div className="text-center mt-6">
                        <p className="font-serif text-maroon font-medium">Thank you for your order!</p>
                        <p className="text-xs text-stone-400 mt-1">Visit us again</p>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex gap-3 print:hidden">
                <button
                    onClick={handlePrint}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-stone-100 hover:bg-stone-200 text-charcoal rounded-lg transition-colors font-medium text-sm"
                >
                    <Download className="w-4 h-4" />
                    Print / Download Invoice
                </button>
            </div>

            <style jsx global>{`
        @media print {
          /* Hide all direct children of body except the sidebar container */
          body > *:not(#cart-sidebar-container) {
            display: none !important;
          }

          /* Ensure body and html don't have weird heights */
          html, body {
            height: auto !important;
            overflow: visible !important;
            background: white !important;
          }

          /* Reset sidebar container styles for print */
          #cart-sidebar-container {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            max-width: none !important;
            background: white !important;
            transform: none !important;
            display: block !important;
            z-index: 9999 !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
          }

          /* Hide everything inside sidebar by default */
          #cart-sidebar-container * {
            visibility: hidden;
          }

          /* Show the printable invoice and its children */
          #printable-invoice, #printable-invoice * {
            visibility: visible;
          }

          /* Position and center the invoice */
          #printable-invoice {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
          }

          #printable-invoice > div {
             width: 100%;
             max-width: 800px;
             margin: 0 auto;
             border: 1px solid #e5e5e5;
             border-radius: 8px;
             padding: 40px;
             /* Ensure content fits on one page if possible */
             page-break-inside: avoid;
          }

          /* Hide scrollbars */
          ::-webkit-scrollbar {
            display: none;
          }
          
          @page {
            margin: 10mm;
            size: auto;
          }
        }
      `}</style>
        </div>
    )
}
