'use client'

import { useInView } from 'react-intersection-observer'
import { 
  UserGroupIcon, 
  WifiIcon, 
  TvIcon, 
  BookOpenIcon,
  HomeIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'

const Rooms = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const spaces = [
    {
      id: 1,
      name: 'Master Bedroom',
      description: 'Luxurious master bedroom with king-size bed and en-suite bathroom',
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      size: '~ 32 sqm',
      features: ['King Size Bed', 'En-suite Bathroom', 'Walk-in Closet', 'Balcony Access'],
      amenities: [WifiIcon, TvIcon, BookOpenIcon, HomeIcon]
    },
    {
      id: 2,
      name: 'Guest Bedrooms',
      description: 'Two additional comfortable bedrooms for family and friends',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2126&q=80',
      size: '~ 15 sqm each',
      features: ['Queen Size Beds', 'Garden Views', 'Built-in Storage', 'Study Area'],
      amenities: [WifiIcon, TvIcon, SparklesIcon, HomeIcon]
    },
    {
      id: 3,
      name: 'Living & Common Areas',
      description: 'Spacious living room, dining area, and fully equipped kitchen',
      image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2016&q=80',
      size: '~ 30 sqm',
      features: ['Open Plan Living', 'Modern Kitchen', 'Dining for 8', 'Entertainment Area'],
      amenities: [WifiIcon, TvIcon, UserGroupIcon, HomeIcon]
    }
  ]

  return (
    <section id="rooms" className="section-padding bg-white">
      <div className="container-custom">
        <div ref={ref} className={`transform transition-all duration-1000 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-800 mb-6">
              Your Complete Home Away From Home
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience the entire luxury condominium unit with multiple bedrooms and spacious living areas
            </p>
          </div>

          {/* Spaces Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {spaces.map((space, index) => (
              <div 
                key={space.id} 
                className={`group transform transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                  {/* Space Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={space.image}
                      alt={space.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {space.size}
                    </div>
                  </div>

                  {/* Space Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-display font-semibold text-primary-700 mb-3">
                      {space.name}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {space.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-primary-600 mb-3">Features</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {space.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-600">
                            <div className="w-2 h-2 bg-accent-500 rounded-full mr-2"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Amenities Icons */}
                    <div className="flex justify-center space-x-4">
                      {space.amenities.map((Icon, idx) => (
                        <div key={idx} className="p-2 bg-primary-100 rounded-lg">
                          <Icon className="h-5 w-5 text-primary-600" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 text-white">
              <h3 className="text-3xl font-display font-semibold mb-4">
                Ready to Book the Entire Unit?
              </h3>
              <p className="text-xl mb-6 opacity-90">
                Experience luxury and privacy with the complete condominium for your exclusive use
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => window.open('https://wa.me/60133487332?text=Hello! I would like to book the entire condominium unit at The Trees Damansara.', '_blank')}
                  className="btn-secondary bg-white text-primary-600 hover:bg-gray-100"
                >
                  Book Entire Unit
                </button>
                <button 
                  onClick={() => window.open('https://wa.me/60133487332?text=Hello! I have questions about the condominium unit at The Trees Damansara.', '_blank')}
                  className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600"
                >
                  Ask Questions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Rooms