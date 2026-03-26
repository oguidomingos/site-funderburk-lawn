import { ThumbsUp, Clock, ShieldCheck, DollarSign } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Reason {
  icon: LucideIcon
  title: string
  description: string
}

const reasons: Reason[] = [
  {
    icon: ThumbsUp,
    title: 'Neighborhood Trusted',
    description:
      'Recommended by homeowners across Mint Hill, Matthews, and greater Charlotte on Nextdoor and Facebook. Our reputation speaks for itself.',
  },
  {
    icon: Clock,
    title: 'Reliable & On Time',
    description:
      'We show up when we say we will. Consistent scheduling you can count on, rain or shine, so your lawn always looks its best.',
  },
  {
    icon: ShieldCheck,
    title: 'Fully Insured',
    description:
      'Complete liability coverage for your peace of mind. Every job is performed by experienced professionals with proper insurance.',
  },
  {
    icon: DollarSign,
    title: 'Honest Pricing',
    description:
      'Transparent, competitive rates with no hidden fees. We provide clear quotes before any work begins — what you see is what you pay.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Why Choose Funderburk Essentials
          </h2>
          <p className="mt-3 text-dark-400 text-lg max-w-2xl mx-auto">
            We've built our business on reliability, quality, and honest
            service — here's why Charlotte homeowners keep coming back.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-dark-800/60 border border-dark-700/50 rounded-2xl p-7 flex gap-5"
            >
              <div className="shrink-0 w-12 h-12 bg-brand-600/10 rounded-xl flex items-center justify-center">
                <reason.icon className="w-6 h-6 text-brand-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-1.5">
                  {reason.title}
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
