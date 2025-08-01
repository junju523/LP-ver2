import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <Link href="/contact">
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-8 py-4 text-lg"
          >
            お問い合わせ
          </Button>
        </Link>
      </div>
    </section>
  )
}
