import { Phone, MessageCircle } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-20 sm:py-28 bg-dark-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative bg-gradient-to-br from-brand-700/20 to-brand-600/5 border border-brand-500/20 rounded-3xl p-8 sm:p-14 text-center overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Ready for a Better-Looking Lawn?
            </h2>
            <p className="mt-3 text-dark-300 text-lg max-w-xl mx-auto">
              Get a free estimate today. We offer flexible scheduling and
              competitive rates for all lawn care and property maintenance needs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+17042614311"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/10 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Send a Message
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
