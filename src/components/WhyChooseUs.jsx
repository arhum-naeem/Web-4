import { Clock, Users, DollarSign } from 'lucide-react'

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Clock size={24} className="text-accent" />,
      title: 'Fast Turnaround',
      description: 'We tackle most common Sub-Zero repairs in one visit, achieving 95% same-day repair completion.',
      iconBg: 'bg-orange-100',
    },
    {
      icon: <Users size={24} className="text-accent" />,
      title: 'Friendly Technicians',
      description: 'Our team is punctual, friendly, professional, clean, and respectful of your luxury home environment.',
      iconBg: 'bg-pink-100',
    },
    {
      icon: <DollarSign size={24} className="text-accent" />,
      title: 'Affordable Pricing',
      description: 'Transparent, flat-rate pricing. No hidden fees or surprisingly high charges.',
      iconBg: 'bg-green-100',
    },
  ]

  return (
    <section id="why-us" className="section-padding bg-gradient-to-br from-teal-50 to-cyan-50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
              The Smart Choice for Repairs
            </h2>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className={`${feature.iconBg} w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-dark mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-charcoal/70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-3xl p-8 md:p-12">
              <img
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=600&fit=crop"
                alt="Professional Service"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-lg">
                <p className="font-bold text-dark">PROFESSIONAL</p>
              </div>
              <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-lg">
                <p className="font-bold text-primary">SAFE FOR WORK</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
