import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

const plans = [
  {
    name: "ライトプラン",
    price: "¥50,000",
    period: "/月",
    description: "小規模企業向けAI・DX導入プラン",
    features: ["基本的なAI導入支援", "月1回の定例ミーティング", "メール・チャットサポート", "社内共有マニュアル作成"],
    popular: false,
  },
  {
    name: "スタンダードプラン",
    price: "¥100,000",
    period: "/月",
    description: "中小企業に最適な包括的プラン",
    features: [
      "包括的なAI・DX戦略立案",
      "月2回の定例ミーティング",
      "優先サポート対応",
      "従業員研修プログラム",
      "カスタムAI開発",
    ],
    popular: true,
  },
  {
    name: "エンタープライズプラン",
    price: "応相談",
    period: "",
    description: "フルサポートプラン",
    features: [
      "御社に合わせたシステム・AI開発をサポート",
      "全社的なDX戦略コンサルティング",
      "従業員研修プログラム",
      "高度なAI・機械学習導入",
    ],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            料金プラン
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            貴社の規模と目標に合わせた最適なAI・DX導入プランをご提案します。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative ${plan.popular ? "border-2 border-blue-500 shadow-2xl bg-gradient-to-br from-white to-blue-50" : "border border-gray-200 shadow-xl bg-white hover:shadow-2xl"} transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    人気No.1
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-8">
                <CardTitle className={`text-2xl font-bold ${plan.popular ? "text-blue-700" : "text-gray-900"}`}>
                  {plan.name}
                </CardTitle>
                <div className="mt-4">
                  <span
                    className={`text-4xl font-bold ${plan.popular ? "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" : "text-gray-900"}`}
                  >
                    {plan.price}
                  </span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
                <p className="text-gray-600 mt-2">{plan.description}</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className={`h-5 w-5 flex-shrink-0 ${plan.popular ? "text-blue-600" : "text-green-500"}`} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
