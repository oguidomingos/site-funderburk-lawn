import { useState, type FormEvent } from 'react'
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Get In Touch
          </h2>
          <p className="mt-3 text-dark-400 text-lg max-w-2xl mx-auto">
            Ready for a cleaner, greener yard? Reach out for a free estimate —
            we respond quickly.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-dark-800/60 border border-brand-500/30 rounded-2xl p-10 text-center">
                <CheckCircle className="w-12 h-12 text-brand-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Message Received!
                </h3>
                <p className="text-dark-400">
                  Thanks for reaching out. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-dark-800/60 border border-dark-700/50 rounded-2xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark-300 mb-1.5">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-dark-500 focus:outline-none focus:border-brand-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-dark-300 mb-1.5">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-dark-500 focus:outline-none focus:border-brand-500 transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark-300 mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-dark-500 focus:outline-none focus:border-brand-500 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-dark-300 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-brand-500 transition-colors"
                  >
                    <option value="">Select a service</option>
                    <option value="mowing">Mowing &amp; Edging</option>
                    <option value="hedge">Hedge Trimming</option>
                    <option value="aeration">Aeration &amp; Seeding</option>
                    <option value="leaf">Leaf Removal</option>
                    <option value="mulch">Mulch / Pine Needles</option>
                    <option value="pressure">Pressure Washing</option>
                    <option value="gutter">Gutter Cleaning</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-2.5 text-white text-sm placeholder:text-dark-500 focus:outline-none focus:border-brand-500 transition-colors resize-none"
                    placeholder="Tell us about your lawn care needs..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <a
              href="tel:+17042614311"
              className="flex items-center gap-4 bg-dark-800/60 border border-dark-700/50 rounded-2xl p-5 hover:border-brand-500/30 transition-colors"
            >
              <div className="w-11 h-11 bg-brand-600/10 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-brand-400" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">(704) 261-4311</div>
                <div className="text-dark-400 text-xs">Call or text anytime</div>
              </div>
            </a>
            <a
              href="mailto:funderburkessentialslawnmgmt@gmail.com"
              className="flex items-center gap-4 bg-dark-800/60 border border-dark-700/50 rounded-2xl p-5 hover:border-brand-500/30 transition-colors"
            >
              <div className="w-11 h-11 bg-brand-600/10 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-brand-400" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm break-all">funderburkessentialslawnmgmt@gmail.com</div>
                <div className="text-dark-400 text-xs">Email us anytime</div>
              </div>
            </a>
            <div className="flex items-center gap-4 bg-dark-800/60 border border-dark-700/50 rounded-2xl p-5">
              <div className="w-11 h-11 bg-brand-600/10 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-brand-400" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">Charlotte Metro Area</div>
                <div className="text-dark-400 text-xs">Mint Hill, Matthews &amp; surrounding areas</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
