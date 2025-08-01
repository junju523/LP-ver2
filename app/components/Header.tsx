"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-blue-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* ロゴとブランド名を変更 */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">丸</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              丸投げAI・DX
            </span>
          </Link>

          {/* デスクトップナビゲーション */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              サービス
            </Link>
            <Link href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              成功事例
            </Link>
            <Link href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              料金プラン
            </Link>
            <Link href="#faq" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              よくある質問
            </Link>
            <Link href="https://forms.gle/j6wF9ZiqJ8YY55qb9">
              <Button
                size="sm"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                無料診断
              </Button>
            </Link>
          </nav>

          {/* モバイルメニューボタン */}
          <button className="md:hidden text-blue-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* モバイルナビゲーション */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-blue-200 bg-white/95 backdrop-blur-sm">
            <nav className="flex flex-col space-y-4">
              <Link href="#features" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                サービス
              </Link>
              <Link href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                成功事例
              </Link>
              <Link href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                料金プラン
              </Link>
              <Link href="#faq" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                よくある質問
              </Link>
              <Link href="https://forms.gle/j6wF9ZiqJ8YY55qb9">
                <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600">
                  無料診断
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
