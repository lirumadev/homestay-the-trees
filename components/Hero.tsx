'use client'

import { useState, useEffect } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleBooking = () => {
    window.open('https://wa.me/60133487332?text=Hello! I would like to inquire about booking at The Trees Damansara.', '_blank')
  }

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
          }}
        />
      </div>

      {/* Content */}
      <div className={`relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
            <span className="block">Welcome to</span>
            <span className="block text-accent-300">The Trees Damansara</span>
          </h1>
          
          <p className="text-xl sm:text-2xl lg:text-3xl mb-8 text-gray-200 font-light leading-relaxed">
            Where luxury meets nature in perfect harmony
          </p>
          
          <p className="text-lg sm:text-xl mb-12 text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Experience luxury living in this modern 3-bedroom, 2-bathroom condominium unit. 
            Enjoy exclusive access to premium facilities including swimming pool, gymnasium, and 24-hour security.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={handleBooking}
              className="btn-primary text-lg px-10 py-4 w-full sm:w-auto"
            >
              Book Entire Unit
            </button>
            <button 
              onClick={scrollToAbout}
              className="btn-secondary text-lg px-10 py-4 w-full sm:w-auto"
            >
              Discover More
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <button 
          onClick={scrollToAbout}
          className="text-white hover:text-accent-300 transition-colors duration-300 animate-bounce"
        >
          <ChevronDownIcon className="h-8 w-8" />
        </button>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent-400/20 rounded-full animate-float"></div>
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-primary-400/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-earth-400/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>
    </section>
  )
}

export default Hero