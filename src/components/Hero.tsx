import { Phone, MessageCircle, Star, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-700/10 via-dark-950 to-dark-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-600/8 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <MapPin className="w-3.5 h-3.5" />
            Serving Mint Hill, Matthews &amp; Charlotte
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Charlotte's Premier{' '}
            <span className="text-brand-400">Lawn Care</span> Professionals
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed">
            From weekly mowing to full property maintenance — Funderburk
            Essentials delivers reliable, high-quality lawn care and outdoor
            services across the Charlotte metro area.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="tel:+17042614311"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-base"
            >
              <Phone className="w-5 h-5" />
              Call (704) 261-4311
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-dark-800 hover:bg-dark-700 text-white font-semibold px-6 py-3.5 rounded-xl border border-dark-600 transition-colors text-base"
            >
              <MessageCircle className="w-5 h-5" />
              Get a Free Estimate
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-dark-400">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>Neighborhood Favorite</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-dark-600" />
            <div className="flex items-center gap-1.5">
              <span>Fully Insured</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-dark-600" />
            <div className="flex items-center gap-1.5">
              <span>Free Estimates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
