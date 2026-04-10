const ServiceAreas = () => {
  const areas = [
    'Culver City',
    'Playa Vista',
    'Long Beach',
    'Santa Monica',
    'Beverly Hills',
    'Venice',
    'Malibu',
    'Brentwood',
  ]

  return (
    <section id="areas" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4">
            We're in Your Neighborhood
          </h2>
        </div>

        {/* Area Tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {areas.map((area, index) => (
            <span
              key={index}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                index % 4 === 0
                  ? 'bg-teal-100 text-teal-800'
                  : index % 4 === 1
                  ? 'bg-orange-100 text-orange-800'
                  : index % 4 === 2
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-green-100 text-green-800'
              }`}
            >
              {area}
            </span>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-96 flex items-center justify-center">
          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=600&fit=crop"
              alt="Service Area Map"
              className="w-full h-full object-cover rounded-2xl opacity-50"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceAreas
