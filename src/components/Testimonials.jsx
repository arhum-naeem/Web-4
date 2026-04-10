import { Star } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      rating: 5,
      text: "Called at 9 AM because my freezer was thawing. A technician was at my door in Palisades by 1 PM. Fixed by 2 PM. Incredible service!",
      name: 'Sarah Miller',
      location: 'Pacific Palisades, CA',
      avatar: 'SM',
      avatarBg: 'bg-orange-500',
      borderColor: 'border-orange-500',
    },
    {
      rating: 5,
      text: "Professional, clean, and knowledgeable. They knew exactly what was wrong with my Sub-Zero wine cooler within 5 minutes. Highly recommend!",
      name: 'James Chen',
      location: 'Culver City, CA',
      avatar: 'JC',
      avatarBg: 'bg-pink-500',
      borderColor: 'border-pink-500',
    },
    {
      rating: 5,
      text: "Best repair experience in LA. They treat your home like their own. Competitive pricing for such premium specialized knowledge.",
      name: 'Linda Thompson',
      location: 'Long Beach, CA',
      avatar: 'LT',
      avatarBg: 'bg-yellow-500',
      borderColor: 'border-yellow-500',
    },
  ]

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-br from-rose-50 to-orange-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            What Neighbors Say
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border-l-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
              style={{ borderColor: testimonial.borderColor.replace('border-', '') }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-charcoal/80 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 ${testimonial.avatarBg} rounded-full flex items-center justify-center text-white font-bold`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-bold text-dark">{testimonial.name}</p>
                  <p className="text-sm text-charcoal/60">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
