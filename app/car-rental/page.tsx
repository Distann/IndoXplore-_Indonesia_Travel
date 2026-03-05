"use client"
import { useState, useMemo } from 'react'
import { Star, Users, Fuel, ArrowRight, Shield, Headphones, MapPin, UserCheck } from 'lucide-react'
import { vehicles, formatPrice } from '@/lib/data'
import { useCart } from '@/lib/cart-context'

const CATS = ['All Vehicles', 'Economy', 'Comfort', 'Comfort / Van', 'Premium Luxury']

// Better car images - all full landscape photos
const VEHICLE_IMAGES: Record<string, string> = {
  'v1': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',  // Avanza-style MPV
  'v2': 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',  // Innova-style SUV
  'v3': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',      // Van
  'v4': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',      // Luxury
}

export default function CarRentalPage() {
  const { addItem } = useCart()
  const [cat, setCat] = useState('All Vehicles')
  const [added, setAdded] = useState<string | null>(null)

  const filtered = useMemo(() => {
    if (cat === 'All Vehicles') return vehicles
    return vehicles.filter(v => v.category === cat)
  }, [cat])

  const handleBook = (v: typeof vehicles[0]) => {
    addItem({ id: v.id, title: v.name, price: v.fullDayPrice, type: 'vehicle', image: VEHICLE_IMAGES[v.id] ?? v.image, packageType: 'Full Day (12H)' })
    setAdded(v.id)
    setTimeout(() => setAdded(null), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f9', paddingTop: 64 }}>

      {/* ── HERO ── */}
      <div style={{ background: 'linear-gradient(135deg,#0f172a 0%,#1a2f50 100%)', padding: '56px 24px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(0,201,177,0.08) 1px,transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,rgba(0,201,177,0.4),transparent)' }} />
        <div style={{ position: 'relative' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 14, padding: '5px 14px', borderRadius: 999, fontSize: 11, fontWeight: 700, color: '#00c9b1', background: 'rgba(0,201,177,0.12)', border: '1px solid rgba(0,201,177,0.3)', textTransform: 'uppercase' as const, letterSpacing: '0.12em' }}>
            Premium Fleet
          </span>
          <h1 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 'clamp(2rem,5vw,3.6rem)', color: '#fff', lineHeight: 1.1, marginBottom: 10 }}>
            Explore Bali in{' '}
            <span style={{ background: 'linear-gradient(135deg,#00c9b1,#4ade80)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Comfort</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 15, maxWidth: 440, margin: '0 auto' }}>
            All vehicles include a licensed English-speaking driver, fuel, and door-to-door service.
          </p>
        </div>
      </div>

      {/* ── PERKS BAR ── */}
      <div style={{ background: '#ffffff', borderBottom: '1px solid #e8edf2' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 24px', display: 'flex', flexWrap: 'wrap' as const, gap: 0, justifyContent: 'center' }}>
          {[
            { icon: Shield, text: 'Fully insured' },
            { icon: Headphones, text: '24/7 support' },
            { icon: MapPin, text: 'Free pickup anywhere in Bali' },
            { icon: UserCheck, text: 'Licensed professional driver' },
            { icon: Fuel, text: 'Fuel included' },
          ].map((p, i) => (
            <div key={p.text} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '6px 18px', borderRight: i < 4 ? '1px solid #e8edf2' : 'none' }}>
              <p.icon size={14} color="#00c9b1" />
              <span style={{ fontSize: 13, color: '#475569', fontWeight: 500 }}>{p.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px 60px' }}>

        {/* ── CATEGORY TABS ── */}
        <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 8, marginBottom: 32 }}>
          {CATS.map(c => {
            const active = cat === c
            return (
              <button key={c} onClick={() => setCat(c)}
                style={{ padding: '9px 20px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', border: 'none', background: active ? '#0f172a' : '#ffffff', color: active ? '#ffffff' : '#64748b', boxShadow: active ? '0 4px 16px rgba(15,23,42,0.25)' : '0 1px 4px rgba(0,0,0,0.06)', outline: active ? 'none' : '1px solid #e2e8f0' }}>
                {c}
              </button>
            )
          })}
        </div>

        {/* ── VEHICLE GRID ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 24 }}>
          {filtered.map(v => {
            const img = VEHICLE_IMAGES[v.id] ?? v.image
            const isAdded = added === v.id
            return (
              <div key={v.id}
                style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 16px rgba(15,23,42,0.07)', border: '1px solid #e8edf2', transition: 'all 0.32s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 48px rgba(15,23,42,0.14)'; (e.currentTarget as HTMLElement).style.borderColor = '#b6e8e2' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(15,23,42,0.07)'; (e.currentTarget as HTMLElement).style.borderColor = '#e8edf2' }}>

                {/* Image — full cover */}
                <div style={{ position: 'relative', height: 210, overflow: 'hidden', background: '#1a2f50' }}>
                  <img src={img} alt={v.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s ease' }}
                    onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.06)' }}
                    onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
                    onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80' }} />
                  {/* Gradient bottom */}
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.55) 0%, transparent 50%)' }} />
                  {/* Badge */}
                  {v.badge && (
                    <span style={{ position: 'absolute', top: 12, left: 12, padding: '4px 12px', borderRadius: 8, fontSize: 11, fontWeight: 700, color: '#fff', background: '#00c9b1', letterSpacing: '0.04em' }}>
                      {v.badge}
                    </span>
                  )}
                  {/* Category bottom-left */}
                  <span style={{ position: 'absolute', bottom: 12, left: 14, padding: '3px 10px', borderRadius: 6, fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.9)', background: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(8px)' }}>
                    {v.category}
                  </span>
                  {/* Rating bottom-right */}
                  <div style={{ position: 'absolute', bottom: 12, right: 14, display: 'flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 6, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
                    <Star size={12} style={{ color: '#fbbf24', fill: '#fbbf24' }} />
                    <span style={{ fontWeight: 700, fontSize: 12, color: '#fff' }}>{v.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '18px 20px 20px' }}>
                  <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#0f172a', fontSize: 18, marginBottom: 10 }}>{v.name}</h3>

                  {/* Specs */}
                  <div style={{ display: 'flex', gap: 16, marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid #f1f5f9' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#64748b' }}><Users size={13} color="#00c9b1" />{v.seats} Seats</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#64748b' }}><Fuel size={13} color="#00c9b1" />{v.fuel}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#64748b' }}><UserCheck size={13} color="#00c9b1" />Driver incl.</span>
                  </div>

                  {/* Pricing */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                    <div style={{ borderRadius: 10, padding: '11px 14px', background: '#f8fafc', border: '1px solid #e8edf2' }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: 4 }}>Half Day · 6H</div>
                      <div style={{ fontWeight: 800, fontSize: 15, color: '#0f172a' }}>{formatPrice(v.halfDayPrice)}</div>
                    </div>
                    <div style={{ borderRadius: 10, padding: '11px 14px', background: 'rgba(0,201,177,0.05)', border: '1.5px solid rgba(0,201,177,0.25)' }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: '#00c9b1', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: 4 }}>Full Day · 12H</div>
                      <div style={{ fontWeight: 800, fontSize: 15, color: '#00c9b1' }}>{formatPrice(v.fullDayPrice)}</div>
                    </div>
                  </div>

                  <button onClick={() => handleBook(v)}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '12px', borderRadius: 12, fontWeight: 700, fontSize: 13, color: '#fff', border: 'none', cursor: 'pointer', transition: 'all 0.25s', background: isAdded ? '#22c55e' : 'linear-gradient(135deg,#0f172a,#1e3a5f)', boxShadow: isAdded ? '0 4px 16px rgba(34,197,94,0.3)' : '0 4px 16px rgba(15,23,42,0.25)' }}
                    onMouseEnter={e => { if (!isAdded) { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg,#00c9b1,#0891b2)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,201,177,0.35)' } }}
                    onMouseLeave={e => { if (!isAdded) { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg,#0f172a,#1e3a5f)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(15,23,42,0.25)' } }}>
                    {isAdded ? '✓ Added to Cart' : (<>Book Vehicle <ArrowRight size={14} /></>)}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── WHY SECTION ── */}
        <div style={{ marginTop: 56 }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#0f172a', fontSize: 26, marginBottom: 6 }}>Why Rent with IndoXplore?</h2>
            <p style={{ color: '#64748b', fontSize: 14 }}>Transparent pricing, professional service, zero stress.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {[
              { emoji: '🧑‍✈️', title: 'Professional Drivers', desc: 'Licensed, English-speaking drivers with deep local knowledge.' },
              { emoji: '⛽', title: 'Fuel Included', desc: 'All prices include fuel — no hidden charges or surprises.' },
              { emoji: '📍', title: 'Door-to-Door', desc: 'Free pickup and drop-off anywhere in Bali.' },
              { emoji: '📱', title: '24/7 WhatsApp', desc: 'Reach us anytime for immediate on-trip assistance.' },
            ].map(f => (
              <div key={f.title} style={{ textAlign: 'center', padding: '24px 18px', borderRadius: 16, background: '#fff', border: '1px solid #e8edf2', boxShadow: '0 2px 12px rgba(15,23,42,0.04)', transition: 'all 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#b6e8e2'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,201,177,0.1)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e8edf2'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 12px rgba(15,23,42,0.04)' }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.emoji}</div>
                <h4 style={{ fontWeight: 700, color: '#0f172a', fontSize: 15, marginBottom: 6 }}>{f.title}</h4>
                <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}