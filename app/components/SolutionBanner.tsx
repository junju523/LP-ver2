export default function SolutionBanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 relative overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-yellow-400/80 via-orange-500/80 to-red-500/80"></div>
        <div className="absolute top-4 left-4 w-20 h-20 bg-white/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-4 right-4 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/15 rounded-full blur-lg animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <p className="text-2xl md:text-3xl text-white font-semibold animate-bounce">そんなときには</p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white drop-shadow-2xl animate-pulse">
            丸投げAI・DX
          </h2>
        </div>
      </div>
    </section>
  )
}
