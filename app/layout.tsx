import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans_JP } from "next/font/google"
import "./globals.css"

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
})

export const metadata: Metadata = {
  title: "丸投げAI・DX - 初めてのAI・DXを企画・立ち上げ・運用まで全部丸投げ",
  description:
    "AI・DXの専門知識がなくても大丈夫。企画から運用まで、すべてを私たちが代行します。貴社は「丸投げ」で、AI・DXの恩恵を最大限に享受できます。",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body className={notoSansJP.className}>{children}</body>
    </html>
  )
}
