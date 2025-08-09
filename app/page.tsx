'use client'

import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Rooms from '../components/Rooms'
import Amenities from '../components/Amenities'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  )
}