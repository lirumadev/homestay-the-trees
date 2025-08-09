'use client'

import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon, 
  ClockIcon,
  CheckCircleIcon,
  StarIcon
} from '@heroicons/react/24/outline'

const Contact = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Create WhatsApp message
    const message = `Hello! I would like to book the entire condominium unit at The Trees Damansara:
    
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Check-in: ${formData.checkIn}
Check-out: ${formData.checkOut}
Number of Guests: ${formData.guests}
Additional Message: ${formData.message}`

    const whatsappUrl = `https://wa.me/60133487332?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')

    setIsSubmitting(false)
    setSubmitStatus('success')
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        checkIn: '',
        checkOut: '',
        guests: '2',
        message: ''
      })
      setSubmitStatus('idle')
    }, 3000)
  }

  const contactInfo = [
    {
      icon: MapPinIcon,
      title: 'Location',
      details: ['The Trees Damansara', 'Damansara Perdana, Selangor', 'Near IKEA & The Curve']
    },
    {
      icon: PhoneIcon,
      title: 'Phone',
      details: ['+60 13-348 7332', 'WhatsApp Available', '9:00 AM - 10:00 PM']
    },
    {
      icon: EnvelopeIcon,
      title: 'Email',
      details: ['hello@thetreesdamansara.com', 'bookings@thetreesdamansara.com', 'Response within 2 hours']
    },
    {
      icon: ClockIcon,
      title: 'Check-in/out',
      details: ['Check-in: 3:00 PM', 'Check-out: 12:00 PM', 'Late check-out available']
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Chen',
      location: 'Johor Bahru',
      rating: 5,
      comment: 'Absolutely stunning property! The attention to detail and luxury amenities exceeded our expectations. Perfect for our family vacation.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80'
    },
    {
      name: 'James Rodriguez',
      location: 'Australia',
      rating: 5,
      comment: 'The perfect blend of luxury and tranquility. Waking up to the garden views every morning was magical. Highly recommended!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    {
      name: 'Priya Sharma',
      location: 'Kedah',
      rating: 5,
      comment: 'Exceptional hospitality and pristine facilities. The swimming pool and garden area are absolutely beautiful. Will definitely return!',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }
  ]

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-white to-primary-50">
      <div className="container-custom">
        <div ref={ref} className={`transform transition-all duration-1000 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-800 mb-6">
              Plan Your Stay
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Ready to experience luxury at The Trees Damansara? Contact us to make your reservation
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-3xl font-display font-semibold text-primary-700 mb-6">
                Booking Inquiry
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                                          placeholder="+60 13-348 7332"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkIn" className="block text-sm font-medium text-gray-700 mb-2">
                      Check-in Date *
                    </label>
                    <input
                      type="date"
                      id="checkIn"
                      name="checkIn"
                      required
                      value={formData.checkIn}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkOut" className="block text-sm font-medium text-gray-700 mb-2">
                      Check-out Date *
                    </label>
                    <input
                      type="date"
                      id="checkOut"
                      name="checkOut"
                      required
                      value={formData.checkOut}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Guests
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
                    placeholder="Any special requests or questions..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || submitStatus === 'success'}
                  className={`w-full py-4 px-6 rounded-lg font-medium text-lg transition-all duration-300 ${
                    submitStatus === 'success'
                      ? 'bg-green-500 text-white'
                      : isSubmitting
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'btn-primary'
                  }`}
                >
                  {submitStatus === 'success' ? (
                    <span className="flex items-center justify-center">
                      <CheckCircleIcon className="h-5 w-5 mr-2" />
                      Booking Sent!
                    </span>
                  ) : isSubmitting ? (
                    'Sending...'
                  ) : (
                    'Send Booking Inquiry'
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-3xl font-display font-semibold text-primary-700 mb-6">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                          <info.icon className="h-6 w-6 text-primary-600" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-primary-700 mb-2">{info.title}</h4>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-600">{detail}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-r from-accent-600 to-primary-600 rounded-2xl p-8 text-white">
                <h4 className="text-2xl font-display font-semibold mb-4">
                  Instant Booking
                </h4>
                <p className="mb-6 opacity-90">
                  Need immediate assistance? Contact us directly via WhatsApp for faster response.
                </p>
                <button 
                  onClick={() => window.open('https://wa.me/60133487332?text=Hello! I would like to inquire about immediate booking at The Trees Damansara.', '_blank')}
                  className="btn-secondary bg-white text-accent-600 hover:bg-gray-100"
                >
                  WhatsApp Us Now
                </button>
              </div>
            </div>
          </div>

          {/* Location Map */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-display font-semibold text-primary-700 mb-4">
                Our Location
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Strategically located in Damansara Perdana with easy access to major highways, shopping malls, and amenities
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="aspect-video relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.6964725068838!2d101.61746797447053!3d3.1743724529981248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc49e311678d19%3A0x6e741cf1282fd6b9!2sResidensi%20The%20Trees!5e0!3m2!1sen!2smy!4v1754712846005!5m2!1sen!2smy"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl"
                  title="The Trees Damansara Location"
                />
                <div className="absolute bottom-4 right-4">
                  <button 
                    onClick={() => window.open('https://maps.google.com?q=The+Trees+Damansara+Perdana+Selangor+Malaysia', '_blank')}
                    className="bg-white/90 backdrop-blur-sm hover:bg-white text-primary-600 px-4 py-2 rounded-lg font-medium shadow-lg transition-all duration-200 text-sm"
                  >
                    Open in Google Maps
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-3xl font-display font-semibold text-primary-700 mb-4">
                Guest Testimonials
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Hear what our guests have to say about their unforgettable experiences
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className={`bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-center mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="text-lg font-semibold text-primary-700">{testimonial.name}</h4>
                      <p className="text-gray-600">{testimonial.location}</p>
                    </div>
                  </div>

                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <p className="text-gray-700 leading-relaxed italic">
                    "{testimonial.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact