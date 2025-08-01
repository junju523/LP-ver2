import Header from "./components/Header"
import Hero from "./components/Hero"
import SolutionBanner from "./components/SolutionBanner"
import Testimonials from "./components/Testimonials"
import Pricing from "./components/Pricing"
import FAQ from "./components/FAQ"
import DiagnosisSection from "./components/DiagnosisSection"
import Footer from "./components/Footer"
import FloatingBanner from "./components/FloatingBanner"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      {/* 悩みセクション */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">AI・DX導入でこんなお悩みはありませんか？</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:scale-105 transition-transform duration-300 hover:shadow-lg border-gray-300 bg-white">
              <CardContent className="p-0">
                <img
                  src="/nayami.png"
                  alt="どこから手をつけて良いか分からない"
                  className="w-48 h-48 mx-auto mb-4 rounded-lg shadow-md"
                />
                <h3 className="text-lg font-semibold mb-2">どこから手をつけて良いか分からない</h3>
                <p className="text-gray-600">AI・DXの導入方法が分からず、最初の一歩が踏み出せない</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 hover:scale-105 transition-transform duration-300 hover:shadow-lg border-gray-300 bg-white">
              <CardContent className="p-0">
                <img
                  src="/engineer.png"
                  alt="推進人材がいない"
                  className="w-48 h-48 mx-auto mb-4 rounded-lg shadow-md"
                />
                <h3 className="text-lg font-semibold mb-2">推進人材がいない</h3>
                <p className="text-gray-600">社内にAI・DXに詳しい人材がおらず、プロジェクトが進まない</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 hover:scale-105 transition-transform duration-300 hover:shadow-lg border-gray-300 bg-white">
              <CardContent className="p-0">
                <img src="/cost.png" alt="外注はコストが高い" className="w-48 h-48 mx-auto mb-4 rounded-lg shadow-md" />
                <h3 className="text-lg font-semibold mb-2">外注はコストが高い</h3>
                <p className="text-gray-600">外部委託すると予算オーバーになってしまう</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 hover:scale-105 transition-transform duration-300 hover:shadow-lg border-gray-300 bg-white">
              <CardContent className="p-0">
                <img
                  src="/stuff.png"
                  alt="現場がシステム移行に非協力的"
                  className="w-48 h-48 mx-auto mb-4 rounded-lg shadow-md"
                />
                <h3 className="text-lg font-semibold mb-2">現場がシステム移行に非協力的</h3>
                <p className="text-gray-600">従業員の理解が得られず、導入が進まない</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <SolutionBanner />
      {/* サポートセクション */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-extrabold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI・DX導入を完全サポート
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl border-blue-200 bg-white hover:shadow-blue-500/25 hover:ring-2 hover:ring-blue-300 hover:ring-opacity-50">
              <CardContent className="p-0">
                <img src="/plan.png" alt="企画・戦略立案" className="w-48 h-48 mx-auto mb-4 rounded-lg shadow-md" />
                <h3 className="text-lg font-semibold mb-2 text-blue-700">企画・戦略立案</h3>
                <p className="text-gray-600">お客様の課題を分析し、最適なAI・DX戦略を立案します</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl border-blue-200 bg-white hover:shadow-blue-500/25 hover:ring-2 hover:ring-blue-300 hover:ring-opacity-50">
              <CardContent className="p-0">
                <img src="/tachiage.png" alt="導入・開発支援" className="w-48 h-48 mx-auto mb-4 rounded-lg shadow-md" />
                <h3 className="text-lg font-semibold mb-2 text-blue-700">導入・開発支援</h3>
                <p className="text-gray-600">システムの導入から開発まで、技術面を完全サポート</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl border-blue-200 bg-white hover:shadow-blue-500/25 hover:ring-2 hover:ring-blue-300 hover:ring-opacity-50">
              <CardContent className="p-0">
                <img src="/hoshu.png" alt="運用・保守・改善" className="w-48 h-48 mx-auto mb-4 rounded-lg shadow-md" />
                <h3 className="text-lg font-semibold mb-2 text-blue-700">運用・保守・改善</h3>
                <p className="text-gray-600">導入後の運用サポートと継続的な改善提案</p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 hover:scale-105 transition-all duration-300 hover:shadow-2xl border-blue-200 bg-white hover:shadow-blue-500/25 hover:ring-2 hover:ring-blue-300 hover:ring-opacity-50">
              <CardContent className="p-0">
                <img
                  src="/kyouiku.png"
                  alt="人材育成・定着支援"
                  className="w-48 h-48 mx-auto mb-4 rounded-lg shadow-md"
                />
                <h3 className="text-lg font-semibold mb-2 text-blue-700">人材育成・定着支援</h3>
                <p className="text-gray-600">社内人材のスキルアップと定着をサポート</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Testimonials />
      <Pricing />
      <FAQ />
      <DiagnosisSection />
      <Footer />

      {/* 移動式バナー */}
      <FloatingBanner />
    </main>
  )
}
