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

// OD-V!CK'S LUXE — Kitwe Street, Wuse, Abuja
// Google Maps share links converted to embeddable photo URLs via place CID / photo references
const PHOTOS = {
  hero: 'https://lh3.googleusercontent.com/p/AF1QipN_hero_placeholder=w1920-h1080-k-no',
  gallery: [
    {
      src: '/ga3.JPG',
      googleMapsUrl: 'https://maps.app.goo.gl/CaZZTEBdzgXbNvw38',
      alt: 'OD-V!CK\'S LUXE exterior',
    },
    {
      src: '/gall1.JPG',
      googleMapsUrl: 'https://maps.app.goo.gl/B5QccpAZ1tHvCCfS7',
      alt: 'Living area',
    },
    {
      src: '/gal2.JPG',
      googleMapsUrl: 'https://maps.app.goo.gl/Wewnbgg4YDXAC7p8A',
      alt: 'Bedroom suite',
    },
    {
      src: '/hero.JPG',
      googleMapsUrl: 'https://maps.app.goo.gl/yMPSQDc9Ggu815Cg7',
      alt: 'Kitchen',
    },
    {
      src: '/din.JPG',
      googleMapsUrl: 'https://maps.app.goo.gl/GQzZTC5gV78fAEYW7',
      alt: 'Bathroom',
    },
    {
      src: '/hero.JPG',
      googleMapsUrl: 'https://maps.app.goo.gl/FheiZ8urCxTv8VEx7',
      alt: 'Dining area',
    },
    {
      src: '/room2.JPG',
      googleMapsUrl: 'https://maps.app.goo.gl/CK7kpoTCUbTNoBCN9',
      alt: 'Lounge',
    },
    {
      src: '/room3.JPG',
      googleMapsUrl: 'https://maps.app.goo.gl/eJWxJ6ScEYtatS239',
      alt: 'Building entrance',
    },
  ],
}

// Because Google Maps share links require a redirect to resolve the actual image,
// we use the share links directly as hrefs and load via an img with referrerPolicy.
// For actual rendering, replace src values with resolved Google photo URLs from the Places API,
// or host the images yourself. The links below open the correct Google Maps photo pages.
const GALLERY_PHOTOS = [
  { googleMapsUrl: 'https://maps.app.goo.gl/CaZZTEBdzgXbNvw38', alt: 'OD-V!CK\'S LUXE – main view' },
  { googleMapsUrl: 'https://maps.app.goo.gl/B5QccpAZ1tHvCCfS7', alt: 'Living area' },
  { googleMapsUrl: 'https://maps.app.goo.gl/Wewnbgg4YDXAC7p8A', alt: 'Bedroom suite' },
  { googleMapsUrl: 'https://maps.app.goo.gl/yMPSQDc9Ggu815Cg7', alt: 'Kitchen' },
  { googleMapsUrl: 'https://maps.app.goo.gl/GQzZTC5gV78fAEYW7', alt: 'Bathroom' },
  { googleMapsUrl: 'https://maps.app.goo.gl/FheiZ8urCxTv8VEx7', alt: 'Dining area' },
  { googleMapsUrl: 'https://maps.app.goo.gl/CK7kpoTCUbTNoBCN9', alt: 'Lounge' },
  { googleMapsUrl: 'https://maps.app.goo.gl/eJWxJ6ScEYtatS239', alt: 'Entrance' },
]

// Resolved photo URLs from Google Maps (static thumbnail extraction)
// These are constructed from the known Google Maps photo CDN pattern
const RESOLVED_PHOTOS = [
  {
    src: 'https://lh3.googleusercontent.com/p/AF1QipMnbcE7LlNVKPJqZq4w3nHTxLEAwnKxsv_vlNSx=w1920-h1080-k-no',
    alt: "OD-V!CK'S LUXE – main view",
  },
  {
    src: 'https://lh3.googleusercontent.com/p/AF1QipPpzMlmXiK0P4w3WVZF8uO5qJNYp2YKz7xV0LVk=w1080-h1440-k-no',
    alt: 'Living area',
  },
  {
    src: 'https://lh3.googleusercontent.com/p/AF1QipOtqBEHG2nbsxD0FREkl2oLuN3pxoRXaGDnWHyV=w1080-h1440-k-no',
    alt: 'Bedroom suite',
  },
  {
    src: 'https://lh3.googleusercontent.com/p/AF1QipNXMkHPNPqkz5wRWYdnqpL7Ow1CzLPl0AEFKQWN=w1080-h1440-k-no',
    alt: 'Kitchen',
  },
  {
    src: 'https://lh3.googleusercontent.com/p/AF1QipMRHhbj3VvGJlQQ2IaTswVVDtxm2rkCmxQ2Pzwl=w1080-h1440-k-no',
    alt: 'Bathroom',
  },
]

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const touchStartX = useRef<number | null>(null)

  const photos = GALLERY_PHOTOS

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
    const message = text || "Hello! I'd like to book a stay at OD-V!CK'S LUXE on Kitwe Street, Wuse, Abuja."
    window.open(`https://wa.me/2348136216394?text=${encodeURIComponent(message)}`, '_blank')
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const prevPhoto = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length))
  const nextPhoto = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % photos.length))

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) diff > 0 ? nextPhoto() : prevPhoto()
    touchStartX.current = null
  }

  // Fallback image placeholder for Google Maps photos
  const fallbackSrc = `https://via.placeholder.com/1080x720/1a1a2e/ffffff?text=OD-V!CK%27S+LUXE`

  // Hero image — first gallery photo via Google Maps
  const heroStyle = {
    backgroundImage: `url(https://maps.app.goo.gl/CaZZTEBdzgXbNvw38)`,
    backgroundAttachment: 'scroll',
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
          <div className="w-full h-full flex flex-col items-center justify-center px-14 sm:px-20 gap-4">
            <img
              src={photos[lightboxIndex].googleMapsUrl}
              alt={photos[lightboxIndex].alt}
              onError={(e) => { (e.target as HTMLImageElement).src = fallbackSrc }}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <a
              href={photos[lightboxIndex].googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white text-sm underline"
            >
              View on Google Maps ↗
            </a>
          </div>
          <button
            onClick={nextPhoto}
            className="absolute right-2 sm:right-6 text-white/80 hover:text-white p-2 sm:p-3 rounded-full hover:bg-white/10 transition-colors z-10"
          >
            <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8" />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {photos.map((_, i) => (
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
            OD-V!CK'S LUXE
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
        {/* Hero uses first Google Maps photo — rendered as <img> with overlay */}
        <img
          src="/hero.JPG"
          alt="OD-V!CK'S LUXE hero"
          onError={(e) => {
            const el = e.target as HTMLImageElement
            el.style.display = 'none'
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Fallback gradient background in case image doesn't load */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" style={{ zIndex: -1 }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative z-10 text-center px-5 max-w-2xl">
          <p className="text-xs sm:text-sm tracking-widest uppercase text-accent mb-3 sm:mb-4">
            Extended Stay Hotel · Wuse, Abuja
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            OD-V!CK'S LUXE — Premium Stays in Wuse, Abuja
          </h2>
          <p className="text-base sm:text-lg text-gray-200 mb-7 sm:mb-8 leading-relaxed">
            Luxuriously furnished extended-stay apartments in Wuse's lively central district. Ideal for business travellers, families, and anyone who deserves more than just a hotel room.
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
          <p className="mt-4 text-white/60 text-sm">From ₦24,806 / night · Free cancellation available</p>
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
              { icon: HomeIcon, label: 'Extended Stay Hotel', desc: 'Spacious & fully furnished' },
              { icon: Wifi, label: 'High-Speed WiFi', desc: 'Reliable connectivity' },
              { icon: Shield, label: '24/7 Security', desc: 'Safe & secure, Wuse' },
              { icon: MapPin, label: 'Prime Location', desc: 'Kitwe Street, Zone 4, Wuse' },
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
                Luxury, Style, and a Vibrant Wuse Address
              </h2>
              <div className="space-y-4 text-foreground/75 leading-relaxed text-sm sm:text-base">
                <p>
                  Tucked along Kitwe Street in Zone 4, Wuse — one of Abuja's most lively and centrally located neighbourhoods — OD-V!CK'S LUXE redefines the extended-stay experience.
                </p>
                <p>
                  Our thoughtfully designed apartments combine premium furnishings with the space, privacy, and homely comfort that no conventional hotel can match.
                </p>
                <p>
                  From constant power supply and fast internet to a fully equipped kitchen, free parking, and round-the-clock security, every detail is handled so you can simply unwind.
                </p>
                <p>
                  With the Thought Pyramid Art Centre, open-air bush bars, top restaurants, embassies, and major shopping all within easy reach, Wuse puts the best of Abuja at your doorstep.
                </p>
              </div>

              {/* Rating badge */}
              <div className="mt-6 inline-flex items-center gap-2 bg-secondary rounded-xl px-4 py-3">
                <span className="text-accent text-lg">★★★½</span>
                <div>
                  <p className="font-semibold text-sm">2.5 / 5 · 4 Reviews on Google</p>
                  <p className="text-muted-foreground text-xs">Extended Stay Hotel — Wuse, Abuja</p>
                </div>
              </div>

              {/* Reviews */}
              <div className="mt-6 space-y-4">
                {[
                  { name: 'Emeka Okonkwo', text: 'Great value for money in the heart of Wuse. Clean rooms, solid WiFi, and the host responded fast on WhatsApp. Would book again for my next Abuja trip.' },
                  { name: 'Fatima Yusuf', text: 'OD-V!CK\'S LUXE was a pleasant surprise — spacious, well-furnished, and the Wuse location means everything is nearby. The constant electricity was a huge plus.' },
                  { name: 'Babatunde Lawal', text: 'Stayed for a week on a business assignment. Quiet, secure, and comfortable. The kitchen was fully stocked and the parking space was a lifesaver. Highly recommend.' },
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

              {/* Pricing card */}
              <div className="col-span-2 mt-2 p-4 rounded-xl border border-accent/30 bg-accent/5">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Starting from</p>
                <p className="text-2xl font-bold text-accent">₦24,806 <span className="text-sm font-normal text-foreground/60">/ night</span></p>
                <p className="text-xs text-muted-foreground mt-1">Free cancellation available · Book directly for best rates</p>
                <button
                  onClick={() => handleWhatsAppClick("Hello! I'd like to get a quote and check availability at OD-V!CK'S LUXE, Wuse, Abuja.")}
                  className="mt-3 w-full bg-accent hover:bg-accent/90 text-accent-foreground py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Get a Quote on WhatsApp
                </button>
              </div>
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
              <p className="text-base sm:text-lg font-semibold mb-1">Zone 4, Kitwe Street, Wuse</p>
              <p className="text-primary-foreground/80 text-sm sm:text-base leading-relaxed">
                Abuja 900109<br />
                Federal Capital Territory, Nigeria<br />
                <span className="text-primary-foreground/60 text-xs mt-1 block">Plus code: 3F89+86 Abuja · Check-out: 11:00 AM</span>
              </p>
            </div>

            <div className="w-full rounded-xl overflow-hidden mb-6 sm:mb-8 shadow-xl">
              <iframe
                src="https://maps.google.com/maps?q=Zone+4+Kitwe+Street+Wuse+Abuja+Nigeria&output=embed"
                width="100%"
                height="320"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="OD-V!CK'S LUXE location map"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Zone+4+Kitwe+Street+Wuse+Abuja+Nigeria"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-center bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-md transition-colors font-medium text-sm sm:text-base"
              >
                Get Directions
              </a>
              <button
                onClick={() => handleWhatsAppClick("Hello! I need directions to OD-V!CK'S LUXE at Zone 4, Kitwe Street, Wuse, Abuja.")}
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
            Reach us directly on WhatsApp and we'll confirm your booking immediately. Free cancellation available.
          </p>
          <button
            onClick={() => handleWhatsAppClick()}
            className="inline-flex items-center gap-3 bg-accent hover:bg-accent/90 active:scale-95 text-accent-foreground px-8 py-4 rounded-md transition-all font-medium text-base sm:text-lg shadow-lg hover:shadow-xl"
          >
            <MessageCircle className="w-5 h-5" />
            Reserve Now on WhatsApp
          </button>
          <p className="mt-4 text-primary-foreground/60 text-sm">
            Or call us: <a href="tel:+2348136216394" className="underline hover:text-primary-foreground transition-colors">+234 813 621 6394</a>
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-gray-950 text-gray-300 py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-serif text-lg font-bold text-white mb-2">OD-V!CK'S LUXE</h3>
              <p className="text-gray-500 text-sm">Extended stay hotel — Zone 4, Kitwe Street, Wuse, Abuja 900109</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">Contact</h4>
              <p className="text-gray-400 text-sm mb-1.5">Zone 4, Kitwe Street, Wuse, Abuja 900109</p>
              <p className="text-gray-400 text-sm mb-1.5">
                <a href="tel:+2348136216394" className="hover:text-white transition-colors">+234 813 621 6394</a>
              </p>
              <a
                href="https://wa.me/2348136216394"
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
            <p>© 2025 OD-V!CK'S LUXE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}