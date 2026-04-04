'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Home as HomeIcon,
  Wifi,
  Shield,
  MapPin,
  Wind,
  UtensilsCrossed,
  Car,
  Tv,
  Zap,
  Lock,
  MessageCircle,
  ChevronDown,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

// Nwogu Homes & Shortlet Apartments — Wuse 2, Abuja
const PHOTOS = {
  hero: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweoU9pV6libwt0XcOVEL0_IurqlUujdSkVtXfVZ4vqDRjvvYWPsD1xkp1Z8SWo9LX3U9FfFxkxoS1AUC0vFQOKuQm7gUufI2qKvyztodBGuy6jlyupXVNqc0hMzorAbiLn_buC_vtKjKQ1QM=w1920-h2560-k-no',
  gallery: [
    {
      src: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweoU9pV6libwt0XcOVEL0_IurqlUujdSkVtXfVZ4vqDRjvvYWPsD1xkp1Z8SWo9LX3U9FfFxkxoS1AUC0vFQOKuQm7gUufI2qKvyztodBGuy6jlyupXVNqc0hMzorAbiLn_buC_vtKjKQ1QM=w1080-h1440-k-no',
      alt: 'Apartment exterior',
    },
    {
      src: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepFgswQmGvi4DfHygc2thThFlDV4B0Ss3qNJhughmvwVRNWJrGql_Pv_E2R-jxWdxZLPa7dPeFox7r1hjJheL5Th3jwbxPI71OfdBYJffw58ItoU6Ed3O1tUbT4Dc8W-odXjmuU7GFXPQo=w1080-h1440-k-no',
      alt: 'Kitchen',
    },
    {
      src: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweo-Pua3LBQr5Ky-4dHvvIJ6P7CQSsDfNbyZoPztxA5YU0iqptHbNuyQbZh2xSfIHFrgvMYYeqKZ-ghKqcoAN0V_Vw9ZkABdUkZWf0goXUwq_9X3lQ84yqu2EVKB1cfM6fAb6IffuLpO7_Cz=w1080-h1440-k-no',
      alt: 'Living area',
    },
    {
      src: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwerRN0oWM22Ut-kGexHH5WVBHxp-CJfTXhWY-qUhPmJXdQ8av-keS1QfT6hxUrvklfWf9sOj6x1MXIQr92GNHJyduDh1znI72D6Trhaq-Caph62CdTxTH6MKsjigfhZImdV9iJ9HSyyTK7iG=w1080-h1440-k-no',
      alt: 'Bedroom',
    },
    {
      src: 'https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=1600&h=900&pitch=-2.53&panoid=b1F64KXqfmX1rsdQGEG7OQ&yaw=301.59',
      alt: 'Street view — Adetokunbo Ademola Crescent, Wuse 2',
    },
  ],
}

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [lightboxIndex])

  const handleWhatsAppClick = (text = '') => {
    const message = text || "Hello! I'd like to book a shortlet apartment at Nwogu Homes, Wuse 2, Abuja."
    window.open(`https://wa.me/2348108445644?text=${encodeURIComponent(message)}`, '_blank')
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  const prevPhoto = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + PHOTOS.gallery.length) % PHOTOS.gallery.length))
  const nextPhoto = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % PHOTOS.gallery.length))

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) diff > 0 ? nextPhoto() : prevPhoto()
    touchStartX.current = null
  }

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── Floating WhatsApp CTA ── */}
      <button
        onClick={() => handleWhatsAppClick()}
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 z-40 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full p-4 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline text-sm font-semibold pr-1">Chat with us</span>
      </button>

      {/* ── Lightbox ── */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            onClick={prevPhoto}
            className="absolute left-2 sm:left-6 text-white/80 hover:text-white p-2 sm:p-3 rounded-full hover:bg-white/10 transition-colors z-10"
          >
            <ChevronLeft className="w-7 h-7 sm:w-8 sm:h-8" />
          </button>
          <div className="w-full h-full flex items-center justify-center px-14 sm:px-20">
            <img
              src={PHOTOS.gallery[lightboxIndex].src}
              alt={PHOTOS.gallery[lightboxIndex].alt}
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
          <button
            onClick={nextPhoto}
            className="absolute right-2 sm:right-6 text-white/80 hover:text-white p-2 sm:p-3 rounded-full hover:bg-white/10 transition-colors z-10"
          >
            <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8" />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {PHOTOS.gallery.map((_, i) => (
              <button
                key={i}
                onClick={() => setLightboxIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${i === lightboxIndex ? 'bg-white' : 'bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Navigation ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-background/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between">
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-primary leading-none">
            Nwogu Homes
          </h1>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <button onClick={() => scrollTo('gallery')} className="text-foreground/70 hover:text-foreground transition-colors">Gallery</button>
              <button onClick={() => scrollTo('about')} className="text-foreground/70 hover:text-foreground transition-colors">Amenities</button>
              <button onClick={() => scrollTo('location')} className="text-foreground/70 hover:text-foreground transition-colors">Location</button>
            </div>
            <button
              onClick={() => handleWhatsAppClick()}
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-4 sm:px-6 py-2 rounded-md transition-colors text-sm sm:text-base font-medium whitespace-nowrap"
            >
              Reserve Now
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative h-[100svh] min-h-[560px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${PHOTOS.hero})`,
            backgroundAttachment: 'scroll',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative z-10 text-center px-5 max-w-2xl">
          <p className="text-xs sm:text-sm tracking-widest uppercase text-accent mb-3 sm:mb-4">
            Short Term Rental Agency · Wuse 2, Abuja
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Premium Shortlet Apartments in Wuse 2, Abuja
          </h2>
          <p className="text-base sm:text-lg text-gray-200 mb-7 sm:mb-8 leading-relaxed">
            Fully furnished, serviced apartments in the heart of Abuja's most prestigious district. Perfect for business travellers, families, and extended stays.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button
              onClick={() => handleWhatsAppClick()}
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3.5 rounded-md transition-colors font-medium text-base"
            >
              Reserve Now
            </button>
            <button
              onClick={() => scrollTo('gallery')}
              className="border-2 border-white text-white hover:bg-white/10 active:bg-white/20 px-8 py-3.5 rounded-md transition-colors font-medium text-base"
            >
              View Gallery
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/70" />
        </div>
      </section>

      {/* ── Feature Strip ── */}
      <section className="bg-background py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { icon: HomeIcon, label: 'Serviced Apartments', desc: 'Spacious & fully furnished' },
              { icon: Wifi, label: 'High-Speed WiFi', desc: 'Reliable connectivity' },
              { icon: Shield, label: '24/7 Security', desc: 'Safe & secure, Wuse 2' },
              { icon: MapPin, label: 'Prime Location', desc: 'Adetokunbo Ademola Crescent' },
            ].map((f, i) => {
              const Icon = f.icon
              return (
                <div key={i} className="text-center px-2">
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-accent mx-auto mb-3" />
                  <h3 className="font-serif text-sm sm:text-base font-bold mb-1">{f.label}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section id="gallery" className="bg-secondary py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Take a Look Inside</h2>
            <div className="w-14 h-1 bg-accent mx-auto" />
          </div>

          {/* Desktop Bento Grid */}
          <div className="hidden lg:grid grid-cols-4 grid-rows-2 gap-3 h-[580px]">
            <div
              className="col-span-2 row-span-2 overflow-hidden rounded-xl cursor-pointer group"
              onClick={() => setLightboxIndex(0)}
            >
              <img src={PHOTOS.gallery[0].src} alt={PHOTOS.gallery[0].alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            {PHOTOS.gallery.slice(1).map((photo, i) => (
              <div key={i}
                className="col-span-1 row-span-1 overflow-hidden rounded-xl cursor-pointer group"
                onClick={() => setLightboxIndex(i + 1)}
              >
                <img src={photo.src} alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>

          {/* Mobile: 2-col grid */}
          <div className="lg:hidden grid grid-cols-2 gap-2 sm:gap-3">
            {PHOTOS.gallery.map((photo, i) => (
              <div
                key={i}
                className={`overflow-hidden rounded-xl cursor-pointer group ${i === 0 ? 'col-span-2 h-56 sm:h-72' : 'h-36 sm:h-48'}`}
                onClick={() => setLightboxIndex(i)}
              >
                <img src={photo.src} alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 active:opacity-80" />
              </div>
            ))}
          </div>

          <p className="text-center text-muted-foreground text-xs sm:text-sm mt-6 sm:mt-8">
            Tap any photo to enlarge. Contact us to see current availability.
          </p>
        </div>
      </section>

      {/* ── About / Amenities ── */}
      <section id="about" className="bg-background py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 leading-tight">
                Comfort, Style, and an Unbeatable Address
              </h2>
              <div className="space-y-4 text-foreground/75 leading-relaxed text-sm sm:text-base">
                <p>
                  Located on Adetokunbo Ademola Crescent in Wuse 2 — one of Abuja's most sought-after addresses — Nwogu Homes & Shortlet Apartments delivers a true home-away-from-home experience.
                </p>
                <p>
                  Our apartments are thoughtfully furnished and fully serviced, combining modern comfort with the privacy and space that hotels simply can't offer.
                </p>
                <p>
                  With constant power supply, fast internet, a fully equipped kitchen, and dedicated parking, every detail is taken care of so you can focus on what matters.
                </p>
                <p>
                  Whether you're in Abuja for business or leisure, our central Wuse 2 location puts embassies, restaurants, shopping, and the city's best attractions right on your doorstep.
                </p>
              </div>

              {/* Reviews */}
              <div className="mt-8 space-y-4">
                {[
                  { name: 'Chukwuemeka Eze', text: 'Stayed here for two weeks on a work assignment. The apartment was immaculate, the WiFi was fast, and the location in Wuse 2 is unbeatable. Will definitely book again.' },
                  { name: 'Amina Suleiman', text: 'Nwogu Homes exceeded our expectations. Fully equipped kitchen, clean rooms, and the host was incredibly responsive. Felt like a five-star home.' },
                  { name: 'Tunde Adeyemi', text: 'Best shortlet experience in Abuja by far. Constant power, great security, and so close to everything in Wuse 2. Highly recommended for any visitor to Abuja.' },
                ].map((r, i) => (
                  <div key={i} className="bg-secondary rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-semibold text-sm">{r.name}</span>
                      <span className="text-accent text-xs">★★★★★</span>
                    </div>
                    <p className="text-foreground/70 text-sm leading-relaxed">"{r.text}"</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleWhatsAppClick()}
                className="mt-8 inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-md transition-colors font-medium text-sm sm:text-base"
              >
                <MessageCircle className="w-4 h-4" />
                Check Availability
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 content-start">
              {[
                { icon: Wind, label: 'Air Conditioning' },
                { icon: UtensilsCrossed, label: 'Equipped Kitchen' },
                { icon: Car, label: 'Free Parking' },
                { icon: Tv, label: 'Smart TV' },
                { icon: Zap, label: 'Constant Power' },
                { icon: Lock, label: 'Secure & Private' },
              ].map((a, i) => {
                const Icon = a.icon
                return (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-secondary">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0" />
                    <span className="font-medium text-xs sm:text-sm leading-snug">{a.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Location ── */}
      <section id="location" className="bg-primary text-primary-foreground py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-12 text-center">Find Us Easily</h2>

          <div className="max-w-3xl mx-auto">
            <div className="bg-primary/60 rounded-xl p-5 sm:p-8 mb-6 sm:mb-8">
              <p className="text-base sm:text-lg font-semibold mb-1">House 2, Adetokunbo Ademola Crescent</p>
              <p className="text-primary-foreground/80 text-sm sm:text-base leading-relaxed">
                Wuse 2, Abuja 900001<br />
                Federal Capital Territory, Nigeria
              </p>
            </div>

            <div className="w-full rounded-xl overflow-hidden mb-6 sm:mb-8 shadow-xl">
              <iframe
                src="https://maps.google.com/maps?q=House+2+Adetokunbo+Ademola+Crescent+Wuse+2+Abuja+Nigeria&output=embed"
                width="100%"
                height="320"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Apartment location map"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=House+2+Adetokunbo+Ademola+Crescent+Wuse+2+Abuja+Nigeria"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-center bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-md transition-colors font-medium text-sm sm:text-base"
              >
                Get Directions
              </a>
              <button
                onClick={() => handleWhatsAppClick("Hello! I need directions to Nwogu Homes & Shortlet Apartments at House 2, Adetokunbo Ademola Crescent, Wuse 2, Abuja.")}
                className="inline-flex justify-center items-center gap-2 border-2 border-primary-foreground/40 hover:border-primary-foreground text-primary-foreground px-8 py-3 rounded-md transition-colors font-medium text-sm sm:text-base"
              >
                <MessageCircle className="w-4 h-4" />
                Ask for Directions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Ready to Book Your Stay?
          </h2>
          <p className="text-base sm:text-lg text-primary-foreground/85 mb-8 leading-relaxed">
            Reach us directly on WhatsApp and we'll confirm your booking immediately.
          </p>
          <button
            onClick={() => handleWhatsAppClick()}
            className="inline-flex items-center gap-3 bg-accent hover:bg-accent/90 active:scale-95 text-accent-foreground px-8 py-4 rounded-md transition-all font-medium text-base sm:text-lg shadow-lg hover:shadow-xl"
          >
            <MessageCircle className="w-5 h-5" />
            Reserve Now on WhatsApp
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-gray-950 text-gray-300 py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-serif text-lg font-bold text-white mb-2">Nwogu Homes & Shortlet Apartments</h3>
              <p className="text-gray-500 text-sm">Short term apartment rental agency — House 2, Adetokunbo Ademola Crescent, Wuse 2, Abuja</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">Contact</h4>
              <p className="text-gray-400 text-sm mb-1.5">House 2, Adetokunbo Ademola Crescent, Wuse 2, Abuja 900001</p>
              <p className="text-gray-400 text-sm mb-1.5">
                <a href="tel:+2348108445644" className="hover:text-white transition-colors">+234 810 844 5644</a>
              </p>
              <a
                href="https://wa.me/2348108445644"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 text-sm transition-colors"
              >
                Message on WhatsApp ↗
              </a>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Gallery', action: () => scrollTo('gallery') },
                  { label: 'Amenities', action: () => scrollTo('about') },
                  { label: 'Location', action: () => scrollTo('location') },
                  { label: 'Reserve', action: () => handleWhatsAppClick() },
                ].map(({ label, action }) => (
                  <li key={label}>
                    <button onClick={action} className="text-gray-400 hover:text-white transition-colors">
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-gray-600 text-xs sm:text-sm">
            <p>© 2025 Nwogu Homes & Shortlet Apartments. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}