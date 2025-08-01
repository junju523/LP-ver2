import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    name: "S.K",
    role: "代表取締役, 食品製造業M社",
    content:
      "AI・DXの知識が全くありませんでしたが、丸投げで勤怠・給与計算システムの導入ができました。業務効率が向上し、コストも大幅削減できています。",
    rating: 5,
    image: "/S.K.png",
  },
  {
    name: "N.T",
    role: "代表取締役, 人材サービスA社",
    content:
      "企画から運用まで全てお任せできるので安心でした。支払通知書の作成・振込を自動化し、創造的な業務に集中できるようになりました。",
    rating: 5,
    image: "/N.T.png",
  },
  {
    name: "Y.K",
    role: "代表取締役CEO, 飲食業X社",
    content:
      "右も左もわからなかったAI活用が、親身に伴走いただいたおかげで社内全体に浸透しました。今では自分でAIサービスを活用するようになりました。",
    rating: 5,
    image: "/Y.K.png",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            AI・DX導入成功事例
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            丸投げAI・DXで成功を収めたお客様の声をご紹介します。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-0 shadow-xl bg-white hover:shadow-2xl transition-all duration-300 hover:scale-105 h-full flex flex-col"
            >
              <CardContent className="p-8 space-y-6 flex-1 flex flex-col">
                <div className="flex justify-center mb-4">
                  <div className="w-48 h-48 relative rounded-full overflow-hidden shadow-lg">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={`${testimonial.name}様`}
                      fill
                      className="object-cover"
                      sizes="192px"
                    />
                  </div>
                </div>
                <div className="flex space-x-1 justify-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed italic flex-1 text-center">「{testimonial.content}」</p>
                <div className="text-center mt-auto">
                  <h4 className="font-semibold text-gray-900 text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
