"use client"

import Link from 'next/link'
import { useState, useEffect, useCallback, useRef } from 'react'
import {
  MapPin, Calendar, Compass, Search, ArrowRight, Star,
  Clock, Users, ChevronLeft, ChevronRight, Shield, Headphones,
  Car, Navigation, CheckSquare, UserCheck, Play, Zap, Globe,
  TrendingUp, Award
} from 'lucide-react'
import { tours, vehicles, blogPosts, heroSlides, stats, formatPrice } from '@/lib/data'
// vehicles is now exported from data.ts as alias for cars
import { useCart } from '@/lib/cart-context'

const INTERESTS = ['Tours', 'Activities', 'Car Rental']

/* ══════════════════════════════════════════
   HERO SLIDER
══════════════════════════════════════════ */
function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const [interest, setInterest] = useState('Tours')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const goTo = useCallback((idx: number) => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrent(idx)
    setTimeout(() => setIsAnimating(false), 900)
  }, [isAnimating])

  const next = useCallback(() => goTo((current + 1) % heroSlides.length), [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + heroSlides.length) % heroSlides.length), [current, goTo])

  useEffect(() => {
    timerRef.current = setInterval(next, 6000)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [next])

  const slide = heroSlides[current]

  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* ── Slide backgrounds ── */}
      {heroSlides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
        >
          <img
            src={s.image}
            alt={s.title}
            className={`w-full h-full object-cover ${i === current ? 'animate-ken-burns' : ''}`}
          />
          {/* Multi-layer overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050d1f] via-[#050d1f]/40 to-[#050d1f]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050d1f]/60 via-transparent to-transparent" />
        </div>
      ))}

      {/* ── Orbital decorations ── */}
      <div className="absolute right-16 top-1/4 w-64 h-64 rounded-full border border-[#00e5c8]/6 hidden xl:block animate-spin-slow" />
      <div className="absolute right-24 top-1/3 w-40 h-40 rounded-full border border-[#38bdf8]/8 hidden xl:block animate-spin-reverse" />

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-12">
        <div className="max-w-2xl">
          {/* Location tag */}
          <div
            key={`loc-${current}`}
            className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full text-sm font-semibold text-[#00e5c8] animate-slide-up"
            style={{ background: 'rgba(0,229,200,0.1)', border: '1px solid rgba(0,229,200,0.25)', animationDelay: '0.1s', animationFillMode: 'both' }}
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            {slide.location}
          </div>

          {/* Heading */}
          <h1
            key={`h1-${current}`}
            className="font-serif font-black text-white leading-[0.95] mb-5 text-balance text-shadow-lg animate-slide-up"
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', animationDelay: '0.2s', animationFillMode: 'both' }}
          >
            {slide.title.split(' ').map((word, i) => (
              <span key={i} className={i === slide.title.split(' ').length - 1 ? 'gradient-text' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p
            key={`sub-${current}`}
            className="text-white/70 text-lg max-w-xl leading-relaxed mb-10 animate-slide-up"
            style={{ animationDelay: '0.35s', animationFillMode: 'both' }}
          >
            {slide.subtitle}
          </p>

          {/* CTAs */}
          <div
            key={`cta-${current}`}
            className="flex flex-wrap items-center gap-3 mb-12 animate-slide-up"
            style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
          >
            <Link href={slide.ctaHref} className="btn-primary px-7 py-3.5 text-base rounded-full">
              {slide.cta} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="btn-ghost px-7 py-3.5 text-base rounded-full">
              <Play className="w-4 h-4 fill-current" /> Watch Film
            </Link>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap gap-6 animate-slide-up"
            style={{ animationDelay: '0.65s', animationFillMode: 'both' }}
          >
            {stats.map(s => (
              <div key={s.label}>
                <p className="font-black text-white text-2xl gradient-text leading-none">{s.value}</p>
                <p className="text-[#4a6585] text-xs mt-0.5 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Search widget ── */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-2xl p-4 sm:p-5"
            style={{ background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(24px)', boxShadow: '0 30px 80px rgba(0,0,0,0.4)' }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              <label className="flex items-center gap-2.5 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00e5c8] focus-within:ring-2 focus-within:ring-[#00e5c8]/10 transition-all cursor-text">
                <MapPin className="w-4 h-4 text-[#00e5c8] shrink-0" />
                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="flex-1 text-sm bg-transparent outline-none placeholder:text-gray-400 text-gray-800 font-medium"
                />
              </label>
              <label className="flex items-center gap-2.5 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00e5c8] focus-within:ring-2 focus-within:ring-[#00e5c8]/10 transition-all cursor-text">
                <Calendar className="w-4 h-4 text-[#00e5c8] shrink-0" />
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="flex-1 text-sm bg-transparent outline-none text-gray-500 font-medium"
                />
              </label>
              <label className="flex items-center gap-2.5 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#00e5c8] focus-within:ring-2 focus-within:ring-[#00e5c8]/10 transition-all cursor-pointer">
                <Compass className="w-4 h-4 text-[#00e5c8] shrink-0" />
                <select
                  value={interest}
                  onChange={e => setInterest(e.target.value)}
                  className="flex-1 text-sm bg-transparent outline-none text-gray-700 font-medium cursor-pointer"
                >
                  {INTERESTS.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </label>
            </div>
            <Link
              href={`/${interest.toLowerCase().replace(' ', '-')}`}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all"
              style={{ background: 'linear-gradient(135deg, #050d1f, #0d1e3d)' }}
            >
              <Search className="w-4 h-4" /> Search Experiences
            </Link>
          </div>
        </div>
      </div>

      {/* ── Slider controls ── */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-3 hidden md:flex">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`slide-dot ${i === current ? 'active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full glass-light border border-white/10 flex items-center justify-center text-white hover:scale-110 transition-all hidden sm:flex"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 sm:right-16 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full glass-light border border-white/10 flex items-center justify-center text-white hover:scale-110 transition-all hidden sm:flex"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Mobile dots */}
      <div className="absolute bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:hidden">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`slide-dot ${i === current ? 'active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   TICKER BAND
══════════════════════════════════════════ */
function TickerSection() {
  const items = [
    'Mount Batur Sunrise', 'Nusa Penida', 'Komodo Dragons', 'Tegallalang Terraces',
    'Uluwatu Temple', 'Ayung River Rafting', 'Mount Bromo', 'Gili Islands',
    'Kecak Fire Dance', 'Jimbaran Seafood', 'Ubud Art Market', 'Raja Ampat',
  ]
  const doubled = [...items, ...items]
  return (
    <div className="relative py-4 overflow-hidden" style={{ background: 'linear-gradient(90deg, #00e5c8, #38bdf8)' }}>
      <div className="ticker-wrap">
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 text-[#050d1f] font-black text-sm tracking-wide mx-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#050d1f]/40 flex-shrink-0" />
              {item.toUpperCase()}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   TOURS — 3D cards
══════════════════════════════════════════ */
function ToursSection() {
  const { addItem } = useCart()
  const featured = tours.slice(0, 6)
  return (
    <section className="py-20 sm:py-28 mesh-bg relative overflow-hidden">
      {/* bg orbs */}
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-5 blur-3xl" style={{ background: 'radial-gradient(circle, #00e5c8, transparent)' }} />
      <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full opacity-4 blur-3xl" style={{ background: 'radial-gradient(circle, #38bdf8, transparent)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <span className="section-label mb-3 block">Discover Destinations</span>
            <h2 className="font-serif font-black text-white text-4xl sm:text-5xl leading-tight text-balance">
              Curated Travel<br />
              <span className="gradient-text">Experiences</span>
            </h2>
            <p className="text-[#4a6585] mt-3 max-w-md leading-relaxed">
              Hand-picked journeys across Bali, Java, Lombok, Komodo and beyond — crafted by local experts.
            </p>
          </div>
          <Link href="/tours" className="btn-outline px-6 py-3 text-sm rounded-full shrink-0 self-start sm:self-auto">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
          {featured.map(tour => (
            <article
              key={tour.id}
              className="tour-card animate-slide-up"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-56">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="tour-card-img w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050d1f] via-transparent to-transparent" />
                {/* Price badge */}
                <div className="absolute top-4 right-4 price-badge">
                  {formatPrice(tour.price)}
                </div>
                {/* Category pill */}
                <div className="absolute top-4 left-4">
                  <span className="cat-pill">{tour.category}</span>
                </div>
                {/* Highlight badge */}
                {tour.highlight && (
                  <div
                    className="absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-[#050d1f]"
                    style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }}
                  >
                    {tour.highlight}
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-5">
                {/* Rating */}
                <div className="flex items-center gap-1.5 mb-2.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 star-fill" />
                  ))}
                  <span className="text-white font-bold text-sm ml-1">{tour.rating.toFixed(1)}</span>
                  <span className="text-[#4a6585] text-sm">({tour.reviews})</span>
                </div>

                <h3 className="font-serif font-bold text-white text-lg leading-snug mb-2 text-balance">{tour.title}</h3>
                <p className="text-[#4a6585] text-sm leading-relaxed line-clamp-2 mb-4">{tour.description}</p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs text-[#4a6585] mb-5">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#00e5c8]" />
                    {tour.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#00e5c8]" />
                    {tour.type}
                  </span>
                </div>

                {/* Book button */}
                <button
                  onClick={() => addItem({
                    id: tour.id,
                    title: tour.title,
                    price: tour.price,
                    type: 'tour',
                    image: tour.image,
                    duration: tour.duration,
                    packageType: 'Standard Package',
                  })}
                  className="btn-primary w-full py-3 rounded-xl justify-center text-sm"
                >
                  Book Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   FLEET — dark section with 3D cards
══════════════════════════════════════════ */
function FleetSection() {
  const { addItem } = useCart()
  const featured = vehicles.slice(0, 3)
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #0a1628 0%, #050d1f 50%, #0a1628 100%)' }}>
      {/* Decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00e5c8]/20 to-transparent" />

      {/* Orbital rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-[#00e5c8]/4 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[#38bdf8]/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-label mb-4 justify-center">Premium Fleet</span>
          <h2 className="font-serif font-black text-white text-4xl sm:text-5xl mb-4 text-balance">
            Choose Your <span className="gradient-text">Ride</span>
          </h2>
          <p className="text-[#4a6585] leading-relaxed">
            From comfortable city cars to spacious luxury vans — every vehicle is meticulously maintained with professional licensed drivers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((v, idx) => (
            <div
              key={v.id}
              className="card-3d rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(13,30,61,0.7)',
                border: '1px solid rgba(0,229,200,0.08)',
                animationDelay: `${idx * 0.1}s`,
              }}
            >
              {/* Image area */}
              <div
                className="relative h-48 flex items-center justify-center p-4"
                style={{ background: 'radial-gradient(ellipse at center, rgba(0,229,200,0.05) 0%, transparent 70%)' }}
              >
                {v.badge && (
                  <span
                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-[#050d1f] z-10"
                    style={{ background: 'linear-gradient(135deg, #00e5c8, #38bdf8)' }}
                  >
                    {v.badge}
                  </span>
                )}
                <img
                  src={v.image}
                  alt={v.name}
                  className="h-36 w-full object-contain drop-shadow-2xl"
                />
              </div>

              {/* Content */}
              <div className="p-5" style={{ borderTop: '1px solid rgba(0,229,200,0.06)' }}>
                <span className="cat-pill mb-2">{v.category}</span>
                <h3 className="font-serif font-bold text-white text-base mb-3 leading-snug">{v.name}</h3>

                <div className="flex items-center gap-4 text-xs text-[#4a6585] mb-4">
                  <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-[#00e5c8]" />{v.seats} Seats</span>
                  <span className="flex items-center gap-1.5"><Car className="w-3.5 h-3.5 text-[#00e5c8]" />{v.fuel}</span>
                </div>

                {/* Pricing */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="rounded-xl p-3" style={{ background: 'rgba(0,229,200,0.06)', border: '1px solid rgba(0,229,200,0.1)' }}>
                    <p className="text-[#4a6585] text-[10px] font-semibold uppercase tracking-wider">Half Day</p>
                    <p className="text-white font-bold text-sm mt-0.5">{formatPrice(v.halfDayPrice)}</p>
                  </div>
                  <div className="rounded-xl p-3" style={{ background: 'rgba(0,229,200,0.1)', border: '1px solid rgba(0,229,200,0.2)' }}>
                    <p className="text-[#00e5c8] text-[10px] font-semibold uppercase tracking-wider">Full Day</p>
                    <p className="gradient-text font-bold text-sm mt-0.5">{formatPrice(v.fullDayPrice)}</p>
                  </div>
                </div>

                <button
                  onClick={() => addItem({
                    id: v.id,
                    title: v.name,
                    price: v.fullDayPrice,
                    type: 'vehicle',
                    image: v.image,
                    packageType: 'Full Day (12H)',
                  })}
                  className="vehicle-select-btn w-full py-2.5 text-sm"
                >
                  Select Vehicle
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/car-rental" className="btn-outline px-8 py-3.5 text-sm rounded-full">
            View All Vehicles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   WHY US — glassmorphism feature cards
══════════════════════════════════════════ */
function WhyUsSection() {
  const features = [
    { icon: Shield, title: 'Fully Insured', desc: 'All tours, activities, and vehicles carry comprehensive insurance for your complete peace of mind.' },
    { icon: Headphones, title: '24/7 Support', desc: 'Our team is reachable around the clock via WhatsApp, email, or phone — wherever you are.' },
    { icon: Navigation, title: 'Expert Local Guides', desc: 'Born-and-raised guides with deep cultural knowledge, spoken languages, and insider secrets.' },
    { icon: Award, title: '5-Star Rated', desc: 'Consistently rated 5 stars on TripAdvisor and Google by thousands of returning travellers.' },
    { icon: TrendingUp, title: 'Best Price Guarantee', desc: "Find the same tour cheaper elsewhere? We'll match it — plus give you a 10% discount." },
    { icon: Globe, title: 'Island-Wide Coverage', desc: 'From Bali and Java to Lombok, Komodo, and Raja Ampat — we cover all of Indonesia.' },
  ]
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden section-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="section-label mb-3 justify-center" style={{ color: '#050d1f' }}>
            <span className="text-[#00e5c8]">Why</span>&nbsp;Choose Us
          </span>
          <h2 className="font-serif font-black text-[#050d1f] text-4xl sm:text-5xl text-balance">
            Your Trusted Indonesia Partner
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="card-3d-subtle p-6 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(0,229,200,0.15)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'linear-gradient(135deg, rgba(0,229,200,0.15), rgba(56,189,248,0.1))', border: '1px solid rgba(0,229,200,0.2)' }}
              >
                <f.icon className="w-5 h-5 text-[#00e5c8]" />
              </div>
              <h3 className="font-serif font-bold text-[#050d1f] text-lg mb-2">{f.title}</h3>
              <p className="text-[#4a6585] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   BLOG — dark editorial
══════════════════════════════════════════ */
function BlogSection() {
  const featured = blogPosts.slice(0, 3)
  return (
    <section className="py-20 sm:py-28 mesh-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <span className="section-label mb-3 block">Travel Blog</span>
            <h2 className="font-serif font-black text-white text-4xl sm:text-5xl text-balance">
              Stories from the <span className="gradient-text">Island</span>
            </h2>
          </div>
          <Link href="/blog" className="btn-outline px-6 py-3 text-sm rounded-full shrink-0 self-start sm:self-auto">
            View All Stories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((post, i) => (
            <Link
              href="/blog"
              key={post.id}
              className={`group block rounded-2xl overflow-hidden card-3d-subtle ${i === 0 ? 'md:row-span-2 md:col-span-1' : ''}`}
              style={{ background: 'rgba(10,22,40,0.8)', border: '1px solid rgba(0,229,200,0.08)' }}
            >
              <div className={`relative overflow-hidden ${i === 0 ? 'h-64 md:h-80' : 'h-48'}`}>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050d1f] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 cat-pill">{post.category}</span>
              </div>
              <div className="p-5">
                <p className="text-[#4a6585] text-xs mb-2">{post.date} &bull; {post.readTime}</p>
                <h3 className="font-serif font-bold text-white leading-snug mb-2 group-hover:text-[#00e5c8] transition-colors text-balance">
                  {post.title}
                </h3>
                {i === 0 && <p className="text-[#4a6585] text-sm leading-relaxed line-clamp-3 mb-3">{post.excerpt}</p>}
                <span className="flex items-center gap-1 text-[#00e5c8] text-sm font-semibold">
                  Read More <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   CTA BAND
══════════════════════════════════════════ */
function CTASection() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #050d1f 0%, #0a1e3d 50%, #050d1f 100%)' }}
      />
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-4"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,229,200,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,200,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00e5c8]/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00e5c8]/25 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-semibold text-[#00e5c8]" style={{ background: 'rgba(0,229,200,0.08)', border: '1px solid rgba(0,229,200,0.2)' }}>
          <Zap className="w-3.5 h-3.5" />
          Limited Availability — Book Early
        </div>
        <h2 className="font-serif font-black text-white text-4xl sm:text-6xl mb-6 text-balance">
          Ready to Explore <span className="gradient-text">Indonesia?</span>
        </h2>
        <p className="text-[#4a6585] text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Let our local experts craft your perfect custom itinerary. From budget backpacker to luxury honeymoon — we make every trip extraordinary.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact" className="btn-primary px-8 py-4 text-base rounded-full">
            Plan My Trip <ArrowRight className="w-5 h-5" />
          </Link>
          <a
            href="https://wa.me/6281337742281"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost px-8 py-4 text-base rounded-full"
          >
            WhatsApp Us Now
          </a>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════
   PAGE EXPORT
══════════════════════════════════════════ */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TickerSection />
      <ToursSection />
      <FleetSection />
      <WhyUsSection />
      <BlogSection />
      <CTASection />
    </>
  )
}
