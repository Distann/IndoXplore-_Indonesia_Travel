"use client"

import Link from 'next/link'
import { useState, useEffect, useCallback, useRef } from 'react'
import {
  MapPin, Calendar, Compass, Search, ArrowRight, Star,
  Clock, Users, ChevronLeft, ChevronRight, ChevronDown,
  Shield, Headphones, Navigation, Zap, Globe, TrendingUp, Award, Play, Car
} from 'lucide-react'
import { tours, vehicles, blogPosts, heroSlides, stats, formatPrice } from '@/lib/data'
import { useCart } from '@/lib/cart-context'
import { useLang } from '@/lib/lang-context'

/* ══════════════════════════════
   HERO
══════════════════════════════ */
function HeroSection() {
  const { t } = useLang()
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
    <section style={{ position: 'relative', minHeight: '100svh', display: 'flex', flexDirection: 'column' }}>
      {/* BG */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
        {heroSlides.map((s, i) => (
          <div key={s.id} style={{ position: 'absolute', inset: 0, opacity: i === current ? 1 : 0, transition: 'opacity 1.2s ease' }}>
            <img src={s.image} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: i === current ? 'scale(1.06)' : 'scale(1)', transition: 'transform 8s ease' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(5,15,35,0.88) 0%, rgba(5,15,35,0.5) 50%, rgba(5,15,35,0.2) 100%)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,15,35,0.7) 0%, transparent 55%)' }} />
          </div>
        ))}
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, flex: 1, display: 'flex', alignItems: 'center', padding: '120px 80px 60px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%' }}>
          <div style={{ maxWidth: 640 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, marginBottom: 18, padding: '7px 15px', borderRadius: 999, fontSize: 13, fontWeight: 600, color: '#00e5c8', background: 'rgba(0,229,200,0.15)', border: '1px solid rgba(0,229,200,0.3)', backdropFilter: 'blur(8px)' }}>
              <MapPin size={14} />{slide.location}
            </div>
            <h1 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, color: '#fff', lineHeight: 0.92, marginBottom: 18, fontSize: 'clamp(3.2rem,8.5vw,6.5rem)', textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
              {slide.title.split(' ').slice(0, -1).join(' ')}{' '}
              <span style={{ background: 'linear-gradient(135deg,#00e5c8,#4ade80)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {slide.title.split(' ').slice(-1)}
              </span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 17, maxWidth: 480, lineHeight: 1.7, marginBottom: 32 }}>{slide.subtitle}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 44 }}>
              <Link href={slide.ctaHref} className="btn-orange" style={{ padding: '14px 30px', fontSize: 15, borderRadius: 999 }}>
                {t('hero_cta')} <ArrowRight size={16} />
              </Link>
              <button className="btn-ghost" style={{ padding: '14px 30px', fontSize: 15, borderRadius: 999 }}>
                <Play size={14} style={{ fill: 'white' }} /> {t('hero_watch')}
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28 }}>
              {stats.map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 24, color: '#00e5c8', lineHeight: 1 }}>{s.value}</div>
                  <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, marginTop: 3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Search Widget */}
      <div style={{ position: 'relative', zIndex: 10, padding: '0 32px 48px' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div style={{ background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(24px)', borderRadius: 20, padding: '24px 28px', boxShadow: '0 24px 64px rgba(0,0,0,0.35)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 0, alignItems: 'end' }}>
            {/* Location */}
            <div style={{ paddingRight: 20, borderRight: '1px solid #e2e8f0' }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>Location</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f8fafc', borderRadius: 12, padding: '12px 14px', border: '1.5px solid #e2e8f0' }}>
                <MapPin size={16} color="#00c9b1" style={{ flexShrink: 0 }} />
                <input type="text" placeholder={t('hero_search_location')} value={location} onChange={e => setLocation(e.target.value)}
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: '#0f172a', fontFamily: 'inherit', minWidth: 0 }} />
              </div>
            </div>
            {/* Date */}
            <div style={{ padding: '0 20px', borderRight: '1px solid #e2e8f0' }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>Date</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f8fafc', borderRadius: 12, padding: '12px 14px', border: '1.5px solid #e2e8f0' }}>
                <Calendar size={16} color="#00c9b1" style={{ flexShrink: 0 }} />
                <input type="date" value={date} onChange={e => setDate(e.target.value)}
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: date ? '#0f172a' : '#94a3b8', fontFamily: 'inherit', minWidth: 0 }} />
              </div>
            </div>
            {/* Interest */}
            <div style={{ padding: '0 20px' }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 }}>Interest</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f8fafc', borderRadius: 12, padding: '12px 14px', border: '1.5px solid #e2e8f0' }}>
                <Compass size={16} color="#00c9b1" style={{ flexShrink: 0 }} />
                <select value={interest} onChange={e => setInterest(e.target.value)}
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: '#0f172a', fontFamily: 'inherit', cursor: 'pointer', minWidth: 0 }}>
                  {['Tours', 'Activities', 'Car Rental'].map(i => <option key={i}>{i}</option>)}
                </select>
                <ChevronDown size={14} color="#94a3b8" style={{ flexShrink: 0 }} />
              </div>
            </div>
            {/* Search Btn */}
            <div style={{ paddingLeft: 20 }}>
              <Link href={`/${interest.toLowerCase().replace(' ', '-')}`}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '14px 28px', borderRadius: 14, fontSize: 15, fontWeight: 700, color: '#fff', textDecoration: 'none', whiteSpace: 'nowrap', background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', boxShadow: '0 8px 24px rgba(0,201,177,0.4)', transition: 'all 0.25s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 14px 32px rgba(0,201,177,0.55)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'none'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 24px rgba(0,201,177,0.4)' }}>
                <Search size={16} /> {t('hero_search_btn')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
        {heroSlides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`}
            style={{ width: i === current ? 28 : 8, height: 8, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 0, transition: 'all 0.35s ease', background: i === current ? '#00c9b1' : 'rgba(255,255,255,0.4)' }} />
        ))}
      </div>
      <button onClick={prev} style={{ position: 'absolute', left: 20, top: '42%', transform: 'translateY(-50%)', zIndex: 20, width: 44, height: 44, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white', transition: 'all 0.25s ease' }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,201,177,0.3)'; (e.currentTarget as HTMLButtonElement).style.borderColor = '#00c9b1' }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.25)' }}>
        <ChevronLeft size={20} />
      </button>
      <button onClick={next} style={{ position: 'absolute', right: 20, top: '42%', transform: 'translateY(-50%)', zIndex: 20, width: 44, height: 44, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white', transition: 'all 0.25s ease' }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,201,177,0.3)'; (e.currentTarget as HTMLButtonElement).style.borderColor = '#00c9b1' }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.25)' }}>
        <ChevronRight size={20} />
      </button>
    </section>
  )
}

/* ══════════════════════════════
   TICKER
══════════════════════════════ */
function TickerSection() {
  const items = ['Mount Batur Sunrise','Nusa Penida','Komodo Dragons','Tegalalang Terraces','Uluwatu Temple','Ayung River Rafting','Mount Bromo','Gili Islands','Kecak Fire Dance','Jimbaran Seafood','Ubud Art Market','Raja Ampat']
  const doubled = [...items, ...items]
  return (
    <div style={{ overflow: 'hidden', padding: '13px 0', background: 'linear-gradient(90deg,#00c9b1,#38bdf8)' }}>
      <div className="animate-marquee">
        {doubled.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: '#fff', fontWeight: 800, fontSize: 12, letterSpacing: '0.1em', margin: '0 20px', whiteSpace: 'nowrap' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.5)', flexShrink: 0 }} />
            {item.toUpperCase()}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ══════════════════════════════
   TOURS SECTION
══════════════════════════════ */
function ToursSection() {
  const { addItem } = useCart()
  const { t } = useLang()
  return (
    <section style={{ padding: '80px 0', background: '#ffffff' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 48 }}>
          <div>
            <div className="section-label" style={{ marginBottom: 12 }}>{t('section_tours_label')}</div>
            <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, color: '#0f172a', fontSize: 'clamp(2rem,4.5vw,3.2rem)', lineHeight: 1.1 }}>
              {t('section_tours_title')} <span className="gradient-text">{t('section_tours_title2')}</span>
            </h2>
            <p style={{ color: '#64748b', marginTop: 8, maxWidth: 400, lineHeight: 1.7, fontSize: 14 }}>{t('section_tours_sub')}</p>
          </div>
          <Link href="/tours" className="btn-outline">{t('section_tours_view')} <ArrowRight size={15} /></Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: 22 }}>
          {tours.slice(0, 6).map(tour => (
            <article key={tour.id} className="tour-card">
              <div style={{ position: 'relative', height: 210, overflow: 'hidden' }}>
                <img src={tour.image} alt={tour.title} className="tour-card-img"
                  onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=60' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.5) 0%,transparent 55%)' }} />
                <div style={{ position: 'absolute', top: 12, right: 12 }} className="price-badge">{formatPrice(tour.price)}</div>
                <span className="cat-pill" style={{ position: 'absolute', top: 12, left: 12 }}>{tour.category}</span>
                {tour.highlight && (
                  <span style={{ position: 'absolute', bottom: 12, left: 12, padding: '4px 11px', borderRadius: 999, fontSize: 11, fontWeight: 700, color: '#fff', background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
                    {tour.highlight}
                  </span>
                )}
              </div>
              <div style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={13} className="star-fill" />)}
                  <span style={{ color: '#0f172a', fontWeight: 700, fontSize: 13, marginLeft: 4 }}>{tour.rating.toFixed(1)}</span>
                  <span style={{ color: '#94a3b8', fontSize: 12 }}>({tour.reviews})</span>
                </div>
                <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, color: '#0f172a', fontSize: 16, marginBottom: 7, lineHeight: 1.3 }}>{tour.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 8 }}>
                  <MapPin size={12} color="#00c9b1" />
                  <span style={{ color: '#64748b', fontSize: 12 }}>{tour.location}</span>
                </div>
                <p style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.6, marginBottom: 14, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{tour.description}</p>
                <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#64748b', fontSize: 12 }}><Clock size={13} color="#00c9b1" />{tour.duration}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#64748b', fontSize: 12 }}><Users size={13} color="#00c9b1" />{tour.type}</span>
                </div>
                <button onClick={() => addItem({ id: tour.id, title: tour.title, price: tour.price, type: 'tour', image: tour.image, packageType: 'Standard Package' })}
                  className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '11px', borderRadius: 12, fontSize: 13 }}>
                  {t('card_book_now')} <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   FLEET SECTION
══════════════════════════════ */
function FleetSection() {
  const { addItem } = useCart()
  const { t } = useLang()
  return (
    <section style={{ padding: '80px 0', background: '#f8fafc' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', maxWidth: 520, margin: '0 auto 48px' }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: 12 }}>{t('section_fleet_label')}</div>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, color: '#0f172a', fontSize: 'clamp(2rem,4.5vw,3rem)' }}>
            {t('section_fleet_title')} <span className="gradient-text">{t('section_fleet_title2')}</span>
          </h2>
          <p style={{ color: '#64748b', marginTop: 10, lineHeight: 1.7, fontSize: 14 }}>{t('section_fleet_sub')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: 22 }}>
          {vehicles.slice(0, 3).map(v => (
            <div key={v.id} className="card-light">
              <div style={{ height: 200, overflow: 'hidden', borderRadius: '20px 20px 0 0', position: 'relative', background: '#1a2f50' }}>
                {v.badge && <span style={{ position: 'absolute', top: 12, left: 12, padding: '4px 12px', borderRadius: 8, fontSize: 11, fontWeight: 700, color: '#fff', background: '#00c9b1', zIndex: 1 }}>{v.badge}</span>}
                <img src={v.image} alt={v.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }}
                  onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.06)' }}
                  onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
                  onError={e => { (e.target as HTMLImageElement).style.opacity = '0.3' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(15,23,42,0.4) 0%,transparent 60%)' }} />
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <span className="cat-pill" style={{ marginBottom: 6, display: 'inline-block' }}>{v.category}</span>
                    <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, color: '#0f172a', fontSize: 15 }}>{v.name}</h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Star size={13} className="star-fill" />
                    <span style={{ fontWeight: 700, fontSize: 13, color: '#0f172a' }}>{v.rating.toFixed(1)}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#64748b' }}><Users size={13} color="#00c9b1" />{v.seats} Seats</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#64748b' }}><Car size={13} color="#00c9b1" />{v.fuel}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
                  {[
                    { label: t('car_half_day'), price: v.halfDayPrice, main: false },
                    { label: t('car_full_day'), price: v.fullDayPrice, main: true }
                  ].map(p => (
                    <div key={p.label} style={{ borderRadius: 10, padding: '10px 12px', background: p.main ? 'rgba(0,201,177,0.08)' : '#f8fafc', border: `1.5px solid ${p.main ? 'rgba(0,201,177,0.3)' : '#e2e8f0'}` }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: p.main ? '#00c9b1' : '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>{p.label}</div>
                      <div style={{ fontWeight: 800, fontSize: 13, color: p.main ? '#00c9b1' : '#0f172a' }}>{formatPrice(p.price)}</div>
                    </div>
                  ))}
                </div>
                <button onClick={() => addItem({ id: v.id, title: v.name, price: v.fullDayPrice, type: 'vehicle', image: v.image, packageType: 'Full Day (12H)' })}
                  className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '11px', borderRadius: 12, fontSize: 13 }}>
                  {t('card_book_vehicle')} <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <Link href="/car-rental" className="btn-outline">{t('section_fleet_view')} <ArrowRight size={15} /></Link>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   BLOG SECTION
══════════════════════════════ */
function BlogSection() {
  const { t } = useLang()
  return (
    <section style={{ padding: '80px 0', background: '#ffffff' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 48 }}>
          <div>
            <div className="section-label" style={{ marginBottom: 12 }}>{t('section_blog_label')}</div>
            <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, color: '#0f172a', fontSize: 'clamp(2rem,4.5vw,3rem)' }}>
              {t('section_blog_title')} <span className="gradient-text">{t('section_blog_title2')}</span>
            </h2>
          </div>
          <Link href="/blog" className="btn-outline">{t('section_blog_view')} <ArrowRight size={15} /></Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 22 }}>
          {blogPosts.slice(0, 3).map(post => (
            <Link href="/blog" key={post.id} style={{ textDecoration: 'none' }}>
              <article className="card-light" style={{ overflow: 'hidden', cursor: 'pointer' }}>
                <div style={{ height: 195, overflow: 'hidden', position: 'relative' }}>
                  <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.06)' }}
                    onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }} />
                  <span className="cat-pill" style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}>{post.category}</span>
                </div>
                <div style={{ padding: 18 }}>
                  <p style={{ color: '#94a3b8', fontSize: 12, marginBottom: 8 }}>{post.date} · {post.readTime}</p>
                  <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, color: '#0f172a', fontSize: 16, lineHeight: 1.4, marginBottom: 8 }}>{post.title}</h3>
                  <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.6, marginBottom: 14, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{post.excerpt}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <img src={post.authorAvatar} alt={post.author} style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }} />
                      <span style={{ color: '#475569', fontSize: 12, fontWeight: 500 }}>{post.author}</span>
                    </div>
                    <span style={{ color: '#00c9b1', fontSize: 13, fontWeight: 700 }}>{t('card_read_more')}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   WHY US SECTION
══════════════════════════════ */
function WhyUsSection() {
  const { t } = useLang()
  const features = [
    { icon: Shield,      titleKey: 'feat_insured' as const,  descKey: 'feat_insured_desc' as const },
    { icon: Headphones,  titleKey: 'feat_support' as const,  descKey: 'feat_support_desc' as const },
    { icon: Navigation,  titleKey: 'feat_guides' as const,   descKey: 'feat_guides_desc' as const },
    { icon: Award,       titleKey: 'feat_rated' as const,    descKey: 'feat_rated_desc' as const },
    { icon: TrendingUp,  titleKey: 'feat_price' as const,    descKey: 'feat_price_desc' as const },
    { icon: Globe,       titleKey: 'feat_coverage' as const, descKey: 'feat_coverage_desc' as const },
  ]
  return (
    <section style={{ padding: '80px 0', background: '#f8fafc' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', maxWidth: 480, margin: '0 auto 48px' }}>
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: 12 }}>{t('section_why_label')}</div>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, color: '#0f172a', fontSize: 'clamp(2rem,4.5vw,3rem)' }}>
            {t('section_why_title')} <span className="gradient-text">{t('section_why_title2')}</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: 20 }}>
          {features.map(f => (
            <div key={f.titleKey} className="card-light" style={{ padding: 24 }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,201,177,0.25)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = '#f1f5f9' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, background: 'rgba(0,201,177,0.08)', border: '1.5px solid rgba(0,201,177,0.2)' }}>
                <f.icon size={22} color="#00c9b1" />
              </div>
              <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, color: '#0f172a', fontSize: 16, marginBottom: 7 }}>{t(f.titleKey)}</h3>
              <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.7 }}>{t(f.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   CTA SECTION
══════════════════════════════ */
function CTASection() {
  const { t } = useLang()
  return (
    <section style={{ padding: '80px 0', background: '#0f172a', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,rgba(0,201,177,0.08),transparent)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 20, padding: '7px 16px', borderRadius: 999, fontSize: 13, fontWeight: 600, color: '#00c9b1', background: 'rgba(0,201,177,0.1)', border: '1px solid rgba(0,201,177,0.2)' }}>
          <Zap size={14} /> {t('cta_badge')}
        </div>
        <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, color: '#fff', fontSize: 'clamp(2.2rem,5.5vw,4.5rem)', marginBottom: 16, lineHeight: 1.1 }}>
          {t('cta_title')} <span style={{ background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{t('cta_title2')}</span>
        </h2>
        <p style={{ color: '#64748b', fontSize: 16, maxWidth: 480, margin: '0 auto 32px', lineHeight: 1.7 }}>{t('cta_sub')}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <Link href="/contact" className="btn-orange" style={{ padding: '15px 32px', fontSize: 15, borderRadius: 999 }}>
            {t('cta_plan')} <ArrowRight size={17} />
          </Link>
          <a href="https://wa.me/6285329338167" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ padding: '15px 32px', fontSize: 15, borderRadius: 999 }}>
            {t('cta_whatsapp')}
          </a>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════
   PAGE EXPORT
══════════════════════════════ */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TickerSection />
      <ToursSection />
      <FleetSection />
      <BlogSection />
      <WhyUsSection />
      <CTASection />
    </>
  )
}