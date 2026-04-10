import { Star, Shield, Zap } from 'lucide-react'

const TrustStrip = () => {
  const features = [
    {
      icon: <Star className="text-accent" size={24} />,
      text: '5-STAR RATED',
    },
    {
      icon: <Shield className="text-white" size={24} />,
      text: 'LICENSED & INSURED',
    },
    {
      icon: <Zap className="text-accent" size={24} />,
      text: 'FAST RESPONSE',
    },
  ]

  return (
    <section className="bg-primary py-6">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-white"
            >
              <div className="bg-white/20 p-2 rounded-full">
                {feature.icon}
              </div>
              <span className="font-semibold text-sm md:text-base">
                {feature.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustStrip
