import {
  Scissors,
  TreePine,
  Sprout,
  Leaf,
  Wind,
  Droplets,
  Home,
  Flower2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface ServiceItem {
  icon: LucideIcon
  title: string
  description: string
}

const services: ServiceItem[] = [
  {
    icon: Scissors,
    title: 'Mowing & Edging',
    description:
      'Professional weekly and biweekly mowing with precision edging along driveways, sidewalks, and flower beds for a clean, manicured look.',
  },
  {
    icon: TreePine,
    title: 'Hedge Trimming',
    description:
      'Expert shaping and trimming of hedges, shrubs, and ornamental bushes to keep your landscape looking sharp and well-maintained.',
  },
  {
    icon: Sprout,
    title: 'Aeration & Seeding',
    description:
      'Core aeration and overseeding to promote thick, healthy grass growth. Improve water absorption and root development.',
  },
  {
    icon: Leaf,
    title: 'Leaf Removal',
    description:
      'Thorough fall and winter leaf cleanup to keep your yard tidy and prevent lawn damage from smothered grass.',
  },
  {
    icon: Flower2,
    title: 'Mulch & Pine Needles',
    description:
      'Fresh mulch and pine needle delivery and installation. Enhance your flower beds and protect soil moisture year-round.',
  },
  {
    icon: Droplets,
    title: 'Pressure Washing',
    description:
      'Professional pressure washing for driveways, patios, decks, siding, and walkways. Restore surfaces to like-new condition.',
  },
  {
    icon: Home,
    title: 'Gutter Cleaning',
    description:
      'Thorough gutter and downspout cleaning to prevent water damage, clogs, and overflow during heavy Charlotte rains.',
  },
  {
    icon: Wind,
    title: 'Trimming & Blowing',
    description:
      'Detailed string trimming around obstacles, fences, and trees with complete debris blowoff for a spotless finish.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-dark-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Our Services
          </h2>
          <p className="mt-3 text-dark-400 text-lg max-w-2xl mx-auto">
            Comprehensive lawn care and property maintenance for residential
            and commercial properties in the Charlotte metro area.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-dark-800/60 border border-dark-700/50 rounded-2xl p-6 hover:border-brand-500/30 hover:bg-dark-800 transition-all duration-300"
            >
              <div className="w-11 h-11 bg-brand-600/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-600/20 transition-colors">
                <service.icon className="w-5 h-5 text-brand-400" />
              </div>
              <h3 className="text-white font-semibold text-base mb-2">
                {service.title}
              </h3>
              <p className="text-dark-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
