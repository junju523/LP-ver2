"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import Link from "next/link"

export default function FloatingBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isManuallyHidden, setIsManuallyHidden] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (isManuallyHidden) return

      // Helper function to find section by text content
      const findSectionByText = (text: string) => {
        const headings = document.querySelectorAll("h2, h3")
        for (const heading of headings) {
          if (heading.textContent?.includes(text)) {
            return heading.closest("section")
          }
        }
        return null
      }

      const problemsSection = findSectionByText("AI・DX導入でこんなお悩みはありませんか？")
      const diagnosisSection = findSectionByText("まずは無料診断")

      if (problemsSection && diagnosisSection) {
        const problemsRect = problemsSection.getBoundingClientRect()
        const diagnosisRect = diagnosisSection.getBoundingClientRect()

        // Show when problems section is visible, hide when diagnosis section is visible
        const shouldShow = problemsRect.top < window.innerHeight && diagnosisRect.top > 0
        setIsVisible(shouldShow)
      } else {
        // Fallback: use scroll position
        const scrollY = window.scrollY
        const windowHeight = window.innerHeight
        const documentHeight = document.documentElement.scrollHeight

        const showStart = windowHeight * 1.5
        const hideStart = documentHeight - windowHeight * 2

        setIsVisible(scrollY > showStart && scrollY < hideStart)
      }
    }

    handleScroll() // Initial check
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isManuallyHidden])

  const handleClose = () => {
    setIsManuallyHidden(true)
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-bottom-4 duration-300 px-4">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-full shadow-2xl flex items-center space-x-4 w-80 max-w-[calc(100vw-2rem)]">
        <div className="flex-1 text-center min-w-0">
          <p className="font-semibold text-sm whitespace-nowrap">まずは無料診断</p>
        </div>
        <Link
          href="https://forms.gle/j6wF9ZiqJ8YY55qb9"
          className="bg-white text-blue-600 px-4 py-2 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors whitespace-nowrap flex-shrink-0"
        >
          相談する
        </Link>
        <button
          onClick={handleClose}
          className="text-white hover:text-gray-200 transition-colors flex-shrink-0"
          aria-label="バナーを閉じる"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
