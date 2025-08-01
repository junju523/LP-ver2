import type React from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const Hero: React.FC = () => {
  return (
    <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 relative overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-300/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-300/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-indigo-300/20 rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-2 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-black">中小企業の</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
                  AI活用・DXを
                </span>
                <br />
                <span className="text-blue-800 relative">
                  すべて丸投げ
                  <span className="absolute bottom-0 left-0 w-full h-3 bg-yellow-300 opacity-70 -z-10"></span>
                </span>
              </h1>

              <div className="space-y-4">
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                  専門知識不要で企画から運用まで
                  <br />
                  すべてを私たちにお任せください
                </p>

                <div className="flex flex-wrap items-center gap-6 text-lg text-gray-600">
                  <span className="flex items-center">
                    <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
                    相談無料
                  </span>
                  <span className="flex items-center">
                    <span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
                    無理な営業一切なし
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="https://forms.gle/j6wF9ZiqJ8YY55qb9">
                <Button
                  size="lg"
                  className="text-xl px-10 py-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl"
                >
                  御社に合わせたAI活用・DXを無料診断
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              {/* 画像サイズを大きくして空白を減らす */}
              <div className="w-full max-w-3xl mx-auto aspect-[3/2] rounded-2xl shadow-2xl border-4 border-white overflow-hidden">
                <Image
                  src="/LPヒーロー.png"
                  alt="AI・DX導入支援のイメージ"
                  width={900}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
            <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-2xl opacity-20 max-w-3xl mx-auto"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
