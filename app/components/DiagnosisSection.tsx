import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DiagnosisSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-100 via-blue-100 to-teal-100 relative overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-24 h-24 bg-green-200/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-200/30 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-teal-200/30 rounded-full blur-lg animate-pulse delay-500"></div>
        <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-green-300/40 rounded-full blur-xl animate-bounce"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent drop-shadow-sm">
            まずは無料診断
          </h2>
          <div className="space-y-6 text-2xl md:text-3xl text-gray-800 leading-relaxed font-medium">
            <p>貴社の現状をお聞かせください。</p>
            <p>AI・DX導入の最適なプランを無料でご提案いたします。</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <Link href="https://forms.gle/j6wF9ZiqJ8YY55qb9">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-xl px-10 py-6 shadow-lg">
                無料診断を申し込む
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
