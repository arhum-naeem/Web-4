import { Calendar, Truck, CheckCircle } from 'lucide-react'

const Process = () => {
  const steps = [
    {
      number: '1',
      icon: <Calendar size={32} className="text-primary" />,
      title: 'Book',
      description: 'Schedule online or call us. We offer flexible windows to fit your busy LA lifestyle.',
    },
    {
      number: '2',
      icon: <Truck size={32} className="text-primary" />,
      title: 'We Arrive',
      description: 'Our technician arrives on time, in a fully-stocked and mobile service center.',
    },
    {
      number: '3',
      icon: <CheckCircle size={32} className="text-primary" />,
      title: 'Fixed Same Day',
      description: 'We diagnose and repair in one visit, leaving your kitchen as clean as we found it.',
    },
  ]

  return (
    <section id="process" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4">
            Three Steps to Peace of Mind
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            Getting your luxury appliance fixed shouldn't be a luxury itself. We make it simple.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Step Number */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {step.number}
              </div>

              <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                {step.icon}
              </div>

              <h3 className="text-xl font-bold text-dark mb-3">
                {step.title}
              </h3>
              <p className="text-charcoal/70 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
