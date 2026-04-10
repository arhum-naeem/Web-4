import { Phone } from 'lucide-react'

const FinalCTA = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-64 h-64 border-4 border-white rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 border-4 border-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-4 border-white rounded-full"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Get Your Appliance Fixed Today
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Don't let a broken Sub-Zero ruin your day. Call our experts for a same-day diagnosis and expert repair.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-dark text-white px-8 py-4 rounded-lg font-semibold hover:bg-charcoal transition-all duration-300 text-lg">
              Schedule Online
            </button>
            <button className="bg-white text-dark px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 text-lg">
              <Phone size={20} />
              (310) SMART-REPAIR
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA
