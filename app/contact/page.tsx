"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    content: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // フォーム送信処理をここに実装
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100">
      <div className="container mx-auto px-4 py-24">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                トップページに戻る
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">お問い合わせ</h1>
            <p className="text-xl text-gray-700">下記フォームにご記入ください。</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="company" className="text-lg font-semibold text-gray-900">
                  貴社名 <span className="text-red-500">必須</span>
                </Label>
                <Input
                  id="company"
                  name="company"
                  type="text"
                  required
                  placeholder="例）（株）JamOn"
                  value={formData.company}
                  onChange={handleChange}
                  className="mt-2 text-lg py-3"
                />
              </div>

              <div>
                <Label htmlFor="name" className="text-lg font-semibold text-gray-900">
                  ご担当者様 <span className="text-red-500">必須</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="例）ジャムオン太郎"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2 text-lg py-3"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-lg font-semibold text-gray-900">
                  メールアドレス <span className="text-red-500">必須</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="例）sample@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-2 text-lg py-3"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-lg font-semibold text-gray-900">
                  電話番号 <span className="text-red-500">必須</span>
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="例）03xx12xx34"
                  value={formData.phone}
                  onChange={handleChange}
                  className="mt-2 text-lg py-3"
                />
              </div>

              <div>
                <Label htmlFor="content" className="text-lg font-semibold text-gray-900">
                  内容 <span className="text-red-500">必須</span>
                </Label>
                <Textarea
                  id="content"
                  name="content"
                  required
                  placeholder="例）無料診断をオンラインで実施したい。"
                  value={formData.content}
                  onChange={handleChange}
                  className="mt-2 text-lg py-3 min-h-[120px]"
                />
              </div>

              <div className="pt-6">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-xl py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl"
                >
                  送信する
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
