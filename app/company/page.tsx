import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100">
      <div className="container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                トップページに戻る
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">会社概要</h1>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="font-semibold text-gray-700 text-lg">名称</div>
                <div className="md:col-span-2 text-gray-900 text-lg">株式会社JamOn</div>
              </div>

              <div className="border-t border-gray-200"></div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="font-semibold text-gray-700 text-lg">所在地</div>
                <div className="md:col-span-2 text-gray-900 text-lg">
                  〒141-0031
                  <br />
                  東京都品川区西五反田2-9-7
                  <br />
                  ドルミ五反田アンメゾン407号
                </div>
              </div>

              <div className="border-t border-gray-200"></div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="font-semibold text-gray-700 text-lg">代表者</div>
                <div className="md:col-span-2 text-gray-900 text-lg">佐野順也</div>
              </div>

              <div className="border-t border-gray-200"></div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="font-semibold text-gray-700 text-lg">資本金</div>
                <div className="md:col-span-2 text-gray-900 text-lg">3,000,000円</div>
              </div>

              <div className="border-t border-gray-200"></div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="font-semibold text-gray-700 text-lg">事業内容</div>
                <div className="md:col-span-2 text-gray-900 text-lg">
                  食ブランドの開発・運営、経営・マーケティング支援
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
