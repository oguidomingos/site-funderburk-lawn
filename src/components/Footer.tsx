import { Leaf, Phone, Mail, MapPin } from 'lucide-react'

const serviceLinks = [
  'Mowing & Edging',
  'Hedge Trimming',
  'Aeration & Seeding',
  'Leaf Removal',
  'Mulch & Pine Needles',
  'Pressure Washing',
  'Gutter Cleaning',
]

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-700/50 pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-600 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-sm leading-tight">Funderburk Essentials</span>
                <span className="text-dark-400 text-[10px] leading-tight tracking-wider uppercase">Lawn Management</span>
              </div>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed">
              Professional lawn care and property maintenance for the Charlotte
              metro area. Quality work, honest prices, reliable service.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-dark-400 hover:text-white text-sm transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-dark-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+17042614311" className="flex items-center gap-2 text-dark-400 hover:text-white text-sm transition-colors">
                  <Phone className="w-4 h-4 shrink-0" />
                  (704) 261-4311
                </a>
              </li>
              <li>
                <a href="mailto:funderburkessentialslawnmgmt@gmail.com" className="flex items-center gap-2 text-dark-400 hover:text-white text-sm transition-colors">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="break-all">funderburkessentialslawnmgmt@gmail.com</span>
                </a>
              </li>
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <MapPin className="w-4 h-4 shrink-0" />
                Charlotte NC (Mint Hill / Matthews)
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-700/50 pt-6 text-center">
          <p className="text-dark-500 text-xs">
            &copy; {new Date().getFullYear()} Funderburk Essentials Lawn Management. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
