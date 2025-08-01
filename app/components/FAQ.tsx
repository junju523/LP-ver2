"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    question: "AI・DXの知識が全くありませんが、本当に大丈夫ですか？",
    answer:
      "はい、全く問題ありません。私たちのサービスは、AI・DXの専門知識がない経営者の方を対象としています。企画から運用まで、すべてを私たちが代行いたしますので、ご安心ください。",
  },
  {
    question: "導入にはどのくらいの期間がかかりますか？",
    answer:
      "企業規模や導入するAI・DXの内容によって異なりますが、通常3〜6ヶ月程度です。初回ヒアリング後、具体的なスケジュールをご提示いたします。",
  },
  {
    question: "導入後のサポート体制はどうなっていますか？",
    answer:
      "導入後も継続的なサポートを提供します。システムの最適化、トラブル対応、従業員研修など、長期にわたってお客様のAI・DX活用を支援いたします。",
  },
  {
    question: "どのような業種に対応していますか？",
    answer:
      "製造業、サービス業、小売業など、幅広い業種での導入実績があります。業種に関わらず、お客様のビジネスに最適なAI・DXソリューションをご提案いたします。",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">よくあるご質問</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            丸投げAI・DXについてよくお寄せいただく質問にお答えします。
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="border shadow-lg">
              <CardContent className="p-0">
                <button
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
