import { Refrigerator, Snowflake, Wine } from 'lucide-react'
import { ArrowRight } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: <Refrigerator size={32} className="text-primary" />,
      title: 'Refrigerator',
      description: 'Maintaining temperature control, compressor issues, and seal integrity for all Sub-Zero models.',
      iconBg: 'bg-red-50',
    },
    {
      icon: <Snowflake size={32} className="text-primary" />,
      title: 'Freezer',
      description: 'Expert diagnostics for ice-maker failures, frost buildup, and temperature regulation malfunctions.',
      iconBg: 'bg-blue-50',
    },
    {
      icon: <Wine size={32} className="text-primary" />,
      title: 'Wine Cooler',
      description: 'Dedicated care for vibration control, UV protection systems, and multi-zone cooling precision.',
      iconBg: 'bg-yellow-50',
    },
  ]

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-2">EXPERTISE</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            Precision Repair Services
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300"
            >
              <div className={`${service.iconBg} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">
                {service.title}
              </h3>
              <p className="text-charcoal/70 mb-6 leading-relaxed">
                {service.description}
              </p>
              <button className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300">
                Learn More
                <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
