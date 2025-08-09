'use client'

import { useInView } from 'react-intersection-observer'
import { 
  WifiIcon,
  TvIcon,
  TruckIcon,
  ShieldCheckIcon,
  CakeIcon,
  FireIcon,
  HomeIcon,
  SparklesIcon,
  SunIcon,
  MusicalNoteIcon
} from '@heroicons/react/24/outline'

const Amenities = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const amenityCategories = [
    {
      title: 'Building Facilities',
      description: 'Exclusive amenities for residents and guests',
      amenities: [
        { icon: SunIcon, name: 'Swimming Pool', description: 'Main swimming pool for residents' },
        { icon: SunIcon, name: 'Wading Pool', description: 'Shallow pool area for children' },
        { icon: SparklesIcon, name: 'Gymnasium', description: 'Fully equipped fitness center' },
        { icon: SparklesIcon, name: 'Sauna', description: 'Relaxing sauna facilities' }
      ]
    },
    {
      title: 'Family & Community',
      description: 'Spaces designed for families and community living',
      amenities: [
        { icon: HomeIcon, name: 'Children\'s Playground', description: 'Safe play area for kids' },
        { icon: FireIcon, name: 'Barbecue Area', description: 'Outdoor BBQ facilities for gatherings' },
        { icon: HomeIcon, name: 'Nursery', description: 'Dedicated space for young children' },
        { icon: HomeIcon, name: 'Surau', description: 'Prayer room for Muslim residents' }
      ]
    },
    {
      title: 'Essential Services',
      description: 'Convenient services for daily needs',
      amenities: [
        { icon: ShieldCheckIcon, name: '24-Hour Security', description: 'Round-the-clock security and access control' },
        { icon: SparklesIcon, name: 'Launderette', description: 'On-site laundry facilities' },
        { icon: TruckIcon, name: 'Covered Parking', description: 'Secure parking spaces' },
        { icon: WifiIcon, name: 'High-Speed Internet', description: 'Fiber internet connectivity' }
      ]
    }
  ]

  const highlights = [
    {
      image: 'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80',
      title: 'Swimming Pool',
      description: 'Crystal-clear waters surrounded by tropical gardens'
    },
    {
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      title: 'Gourmet Kitchen',
      description: 'State-of-the-art appliances for culinary enthusiasts'
    },
    {
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      title: 'Garden Terrace',
      description: 'Peaceful outdoor sanctuary for relaxation'
    }
  ]

  return (
    <section id="amenities" className="section-padding bg-gradient-to-b from-primary-50 to-white">
      <div className="container-custom">
        <div ref={ref} className={`transform transition-all duration-1000 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-800 mb-6">
              Premium Amenities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Indulge in world-class facilities designed to enhance your every moment
            </p>
          </div>

          {/* Amenity Categories */}
          <div className="space-y-16 mb-20">
            {amenityCategories.map((category, categoryIndex) => (
              <div 
                key={categoryIndex}
                className={`transform transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                style={{ transitionDelay: `${categoryIndex * 300}ms` }}
              >
                <div className="text-center mb-10">
                  <h3 className="text-3xl font-display font-semibold text-primary-700 mb-4">
                    {category.title}
                  </h3>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    {category.description}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.amenities.map((amenity, index) => (
                    <div 
                      key={index}
                      className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    >
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                        <amenity.icon className="h-8 w-8 text-primary-600" />
                      </div>
                      <h4 className="text-xl font-semibold text-primary-700 mb-2">
                        {amenity.name}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {amenity.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Featured Amenities Gallery */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-display font-semibold text-primary-700 mb-4">
                Featured Spaces
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our most beloved amenities through these stunning spaces
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {highlights.map((highlight, index) => (
                <div 
                  key={index}
                  className={`group transform transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-xl">
                    <img
                      src={highlight.image}
                      alt={highlight.title}
                      className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <h4 className="text-2xl font-display font-semibold mb-2">
                          {highlight.title}
                        </h4>
                        <p className="text-gray-200">
                          {highlight.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nearby Amenities */}
          <div className="bg-gradient-to-r from-accent-600 to-primary-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-3xl font-display font-semibold mb-4">
              Prime Location Benefits
            </h3>
            <p className="text-xl mb-6 opacity-90 max-w-3xl mx-auto">
              Located in Damansara Perdana with easy access to major highways (PLUS, MRR2, Penchala Link) 
              and walking distance to premium shopping and dining
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/20 px-4 py-3 rounded-lg">
                <div className="font-semibold text-sm">Shopping & Dining</div>
                <div className="text-xs opacity-90">IKEA, The Curve, IPC</div>
              </div>
              <div className="bg-white/20 px-4 py-3 rounded-lg">
                <div className="font-semibold text-sm">Grocery</div>
                <div className="text-xs opacity-90">Tesco Damansara</div>
              </div>
              <div className="bg-white/20 px-4 py-3 rounded-lg">
                <div className="font-semibold text-sm">Healthcare</div>
                <div className="text-xs opacity-90">Damansara Specialist</div>
              </div>
              <div className="bg-white/20 px-4 py-3 rounded-lg">
                <div className="font-semibold text-sm">Transport</div>
                <div className="text-xs opacity-90">MRT, Bus, Taxi</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Amenities