import { Leaf, MapPin, Calendar } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-dark-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              About Funderburk Essentials
            </h2>
            <p className="mt-5 text-dark-300 leading-relaxed">
              Founded by Brian Funderburk, Funderburk Essentials Lawn Management
              has become a trusted name for lawn care and property maintenance in
              the Mint Hill and Matthews communities. We take pride in treating
              every yard like our own.
            </p>
            <p className="mt-4 text-dark-300 leading-relaxed">
              From basic mowing and trimming to full-service property maintenance
              including pressure washing and gutter cleaning, we offer everything
              you need to keep your home looking its best — all from one reliable
              local provider.
            </p>

            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-600/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <div className="text-white font-bold text-lg">Charlotte NC</div>
                  <div className="text-dark-400 text-xs">Mint Hill &amp; Matthews</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-600/10 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <div className="text-white font-bold text-lg">Year-Round</div>
                  <div className="text-dark-400 text-xs">Service Available</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-dark-800 border border-dark-700/50 rounded-2xl p-8 sm:p-10">
              <div className="w-16 h-16 bg-brand-600/10 rounded-2xl flex items-center justify-center mb-6">
                <Leaf className="w-8 h-8 text-brand-400" />
              </div>
              <blockquote className="text-xl sm:text-2xl font-bold text-white leading-snug">
                "Your lawn is the first thing people see — we make sure it leaves a great impression."
              </blockquote>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  BF
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Brian Funderburk</div>
                  <div className="text-dark-400 text-xs">Owner &amp; Operator</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
