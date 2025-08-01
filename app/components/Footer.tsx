import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">丸</span>
            </div>
            <span className="text-xl font-bold">丸投げAI・DX</span>
          </div>

          <div className="flex space-x-8">
            <Link href="/company" className="text-gray-400 hover:text-white transition-colors">
              会社概要
            </Link>
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
              プライバシーポリシー
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 丸投げAI・DX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
