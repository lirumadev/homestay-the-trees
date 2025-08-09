'use client'

import { useInView } from 'react-intersection-observer'
import { CheckCircleIcon, HeartIcon, StarIcon } from '@heroicons/react/24/solid'

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const features = [
    {
      icon: HeartIcon,
      title: 'Luxury Comfort',
      description: 'Premium amenities and thoughtfully designed spaces for ultimate relaxation'
    },
    {
      icon: StarIcon,
      title: 'Nature Immersion',
      description: 'Surrounded by lush tropical greenery and serene natural landscapes'
    },
    {
      icon: CheckCircleIcon,
      title: 'Prime Location',
      description: 'Conveniently located in Damansara with easy access to city attractions'
    }
  ]

  const stats = [
    { number: '3', label: 'Bedrooms' },
    { number: '849-1025', label: 'Sq Ft' },
    { number: '2', label: 'Bathrooms' },
    { number: '2020', label: 'Completed' }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-white to-primary-50">
      <div className="container-custom">
        <div ref={ref} className={`transform transition-all duration-1000 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-800 mb-6">
              About The Trees Damansara
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover a haven of tranquility where modern luxury seamlessly blends with the beauty of nature
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Content */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-display font-semibold text-primary-700 mb-6">
                  A Sanctuary of Elegance
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Located in Damansara Perdana, The Trees Damansara is a prestigious freehold condominium development 
                  completed in 2020. This luxury unit offers an exclusive 3-bedroom, 2-bathroom home spanning 849-1,025 
                  square feet, perfect for families and groups seeking upscale accommodation in Selangor.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  As part of a modern 31-storey tower with only 408 units, you'll enjoy privacy and exclusivity while 
                  having access to world-class facilities including swimming pool, gymnasium, sauna, and 24-hour security. 
                  The strategic location provides easy access to major highways and nearby amenities.
                </p>
              </div>

              {/* Features */}
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <feature.icon className="h-8 w-8 text-accent-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-xl font-semibold text-primary-700 mb-2">{feature.title}</h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1586105251261-72a756497a11?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
                  alt="Luxury interior at The Trees Damansara"
                  className="w-full h-96 lg:h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent"></div>
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-8 -left-8 glass-effect rounded-xl p-6 max-w-xs">
                <h5 className="font-semibold text-primary-700 mb-2">Premium Experience</h5>
                <p className="text-sm text-gray-600">
                  Handpicked amenities and personalized service for an unforgettable stay
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-transform duration-300">
                  <div className="text-3xl lg:text-4xl font-display font-bold text-primary-700 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About