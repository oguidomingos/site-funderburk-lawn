import { Star } from 'lucide-react'

interface Review {
  name: string
  text: string
  rating: number
}

const reviews: Review[] = [
  {
    name: 'Michelle T.',
    text: "Brian and his team have been taking care of our lawn for over a year now. Always on time, always thorough. Our yard has never looked better!",
    rating: 5,
  },
  {
    name: 'James R.',
    text: "Excellent service from start to finish. They did aeration, seeding, and a full mulch install. The attention to detail is top-notch. Highly recommend.",
    rating: 5,
  },
  {
    name: 'Karen D.',
    text: "We needed pressure washing and gutter cleaning done before selling our home. Funderburk Essentials made everything look brand new. Fair price, great work.",
    rating: 5,
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }, (_, i) => (
        <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-dark-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it — hear from homeowners across
            Charlotte who trust Funderburk Essentials.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-dark-800/60 border border-dark-700/50 rounded-2xl p-6"
            >
              <Stars count={review.rating} />
              <p className="mt-4 text-dark-300 text-sm leading-relaxed">
                "{review.text}"
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-9 h-9 bg-brand-600/20 rounded-full flex items-center justify-center text-brand-400 font-semibold text-xs">
                  {review.name.charAt(0)}
                </div>
                <span className="text-white font-medium text-sm">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
