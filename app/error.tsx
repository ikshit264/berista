"use client"

import { useEffect } from "react"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("App error:", error)
  }, [error])

  return (
    <html lang="en">
      <body className="font-sans antialiased overflow-x-hidden bg-cream text-charcoal">
        <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
          <h1 className="text-2xl md:text-3xl font-semibold mb-4 text-red-600">
            Something went wrong while loading this page.
          </h1>
          <p className="mb-6 text-muted-foreground max-w-md">
            The content for this page failed to load. You can try again, or navigate to a different page.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="px-4 py-2 rounded-md bg-maroon text-cream hover:bg-maroon-light transition-colors"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={() => (window.location.href = "/")}
              className="px-4 py-2 rounded-md border border-maroon text-maroon hover:bg-maroon/5 transition-colors"
            >
              Go home
            </button>
          </div>
        </main>
      </body>
    </html>
  )
}