import { Phone } from 'lucide-react'

const Hero = () => {
  return (
    <section className="pt-20 bg-gradient-to-br from-[#FFE5D9] via-[#FFD6BA] to-[#FFB88C] min-h-[90vh] flex items-center">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-16 md:py-24">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-dark leading-tight">
                Same-Day Sub-Zero Repairs Across Los Angeles
              </h1>
              <p className="text-lg md:text-xl text-charcoal/80 max-w-xl">
                Fast, reliable, and licensed experts ready to bring your premium appliances back to life today.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary bg-dark hover:bg-charcoal text-white px-8 py-4 text-lg">
                Book Now
              </button>
              <button className="btn-secondary border-2 border-dark text-dark px-8 py-4 text-lg flex items-center justify-center gap-2 hover:bg-dark hover:text-white">
                <Phone size={20} />
                Call Today
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&h=1000&fit=crop"
                alt="Sub-Zero Refrigerator"
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute -bottom-4 -left-4 bg-accent text-dark px-6 py-3 rounded-lg shadow-lg">
                <p className="font-bold text-sm">AUTHORIZED</p>
                <p className="text-xs">Sub-Zero Service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
