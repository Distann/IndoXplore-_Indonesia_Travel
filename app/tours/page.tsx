"use client"
import { useState, useMemo } from 'react'
import { Search, Star, MapPin, Clock, Users, ArrowRight, X, SlidersHorizontal } from 'lucide-react'
import { tours, formatPrice } from '@/lib/data'
import { useCart } from '@/lib/cart-context'

const CATEGORIES = ['All Tours', 'Adventure', 'Culture', 'Beach', 'Nature', 'Volcano']
const DURATIONS  = ['Any Duration', '< 1 Day', '1 Day', '2-3 Days', '4+ Days']

export default function ToursPage() {
  const { addItem } = useCart()
  const [search, setSearch]     = useState('')
  const [cat, setCat]           = useState('All Tours')
  const [dur, setDur]           = useState('Any Duration')
  const [maxPrice, setMaxPrice] = useState(5000000)
  const [sort, setSort]         = useState('Most Popular')
  const [added, setAdded]       = useState<string | null>(null)

  const filtered = useMemo(() => {
    let list = [...tours]
    if (search) list = list.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) || t.location.toLowerCase().includes(search.toLowerCase()))
    if (cat !== 'All Tours') list = list.filter(t => t.category === cat)
    if (dur !== 'Any Duration') {
      list = list.filter(t => {
        const d = t.duration.toLowerCase()
        if (dur === '< 1 Day') return d.includes('hour') || d.includes('jam')
        if (dur === '1 Day')   return d === '1 day' || d.includes('full day')
        if (dur === '2-3 Days') return d.includes('2') || d.includes('3')
        if (dur === '4+ Days')  return parseInt(d) >= 4
        return true
      })
    }
    list = list.filter(t => t.price <= maxPrice)
    if (sort === 'Most Popular')        list.sort((a, b) => b.reviews - a.reviews)
    else if (sort === 'Price ↑')        list.sort((a, b) => a.price - b.price)
    else if (sort === 'Price ↓')        list.sort((a, b) => b.price - a.price)
    else if (sort === 'Highest Rated')  list.sort((a, b) => b.rating - a.rating)
    return list
  }, [search, cat, dur, maxPrice, sort])

  const reset = () => { setSearch(''); setCat('All Tours'); setDur('Any Duration'); setMaxPrice(5000000) }

  const book = (t: typeof tours[0]) => {
    addItem({ id: t.id, title: t.title, price: t.price, type: 'tour', image: t.image, packageType: 'Standard Package' })
    setAdded(t.id)
    setTimeout(() => setAdded(null), 2000)
  }

  /* sidebar label */
  const L: React.CSSProperties = { display: 'block', fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f9', paddingTop: 64 }}>

      {/* ── HERO ── */}
      <div style={{ background: 'linear-gradient(135deg,#0f172a 0%,#1a2f50 100%)', padding: '56px 24px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(0,201,177,0.08) 1px,transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,rgba(0,201,177,0.4),transparent)' }} />
        <div style={{ position: 'relative' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 14, padding: '5px 14px', borderRadius: 999, fontSize: 11, fontWeight: 700, color: '#00c9b1', background: 'rgba(0,201,177,0.12)', border: '1px solid rgba(0,201,177,0.3)', textTransform: 'uppercase' as const, letterSpacing: '0.12em' }}>
            Discover Destinations
          </span>
          <h1 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 'clamp(2rem,5vw,3.6rem)', color: '#fff', lineHeight: 1.1, marginBottom: 10 }}>
            Curated{' '}
            <span style={{ background: 'linear-gradient(135deg,#00c9b1,#4ade80)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Tour Packages</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 15, maxWidth: 440, margin: '0 auto' }}>
            Hand-picked journeys across Bali, Java, Komodo and beyond — crafted by expert local guides.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 28, alignItems: 'start' }}>

          {/* ── SIDEBAR ── */}
          <aside>
            <div style={{ background: '#fff', borderRadius: 18, padding: '22px 20px', border: '1px solid #e8edf2', position: 'sticky', top: 84, boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <SlidersHorizontal size={15} color="#00c9b1" />
                  <span style={{ fontWeight: 700, color: '#0f172a', fontSize: 14 }}>Filters</span>
                </div>
                <button onClick={reset} style={{ fontSize: 12, fontWeight: 600, color: '#00c9b1', background: 'none', border: 'none', cursor: 'pointer' }}>Reset</button>
              </div>

              {/* Search */}
              <div style={{ marginBottom: 20 }}>
                <label style={L}>Keyword</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f4f6f9', border: '1.5px solid #e2e8f0', borderRadius: 10, padding: '10px 12px' }}>
                  <Search size={13} color="#94a3b8" />
                  <input type="text" placeholder="Search tours..." value={search} onChange={e => setSearch(e.target.value)}
                    style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: '#0f172a', fontFamily: 'inherit' }} />
                  {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0 }}><X size={13} /></button>}
                </div>
              </div>

              {/* Category */}
              <div style={{ marginBottom: 20 }}>
                <label style={L}>Category</label>
                {CATEGORIES.map(c => (
                  <button key={c} onClick={() => setCat(c)}
                    style={{ display: 'block', width: '100%', textAlign: 'left' as const, padding: '8px 12px', borderRadius: 9, marginBottom: 3, fontSize: 13, fontWeight: cat === c ? 700 : 500, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: cat === c ? '#0f172a' : 'transparent', color: cat === c ? '#fff' : '#475569' }}>
                    {c}
                  </button>
                ))}
              </div>

              {/* Duration */}
              <div style={{ marginBottom: 20 }}>
                <label style={L}>Duration</label>
                {DURATIONS.map(d => (
                  <button key={d} onClick={() => setDur(d)}
                    style={{ display: 'block', width: '100%', textAlign: 'left' as const, padding: '8px 12px', borderRadius: 9, marginBottom: 3, fontSize: 13, fontWeight: dur === d ? 700 : 500, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: dur === d ? '#0f172a' : 'transparent', color: dur === d ? '#fff' : '#475569' }}>
                    {d}
                  </button>
                ))}
              </div>

              {/* Price */}
              <div>
                <label style={L}>Max Price</label>
                <div style={{ fontWeight: 800, fontSize: 15, color: '#00c9b1', marginBottom: 10 }}>{formatPrice(maxPrice)}</div>
                <input type="range" min={200000} max={5000000} step={100000} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#00c9b1', cursor: 'pointer' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#94a3b8', marginTop: 5 }}>
                  <span>Rp 200k</span><span>Rp 5jt</span>
                </div>
              </div>
            </div>
          </aside>

          {/* ── RESULTS ── */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap' as const, gap: 10 }}>
              <p style={{ color: '#475569', fontSize: 14 }}>
                <strong style={{ color: '#0f172a' }}>{filtered.length}</strong> tours found
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, color: '#94a3b8' }}>Sort by:</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['Most Popular', 'Price ↑', 'Price ↓', 'Highest Rated'].map(s => (
                    <button key={s} onClick={() => setSort(s)}
                      style={{ padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none', transition: 'all 0.15s', background: sort === s ? '#0f172a' : '#fff', color: sort === s ? '#fff' : '#64748b', outline: sort === s ? 'none' : '1px solid #e2e8f0' }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 20px', background: '#fff', borderRadius: 20, border: '1px solid #e8edf2' }}>
                <div style={{ fontSize: 52, marginBottom: 16 }}>🗺️</div>
                <h3 style={{ color: '#0f172a', fontWeight: 700, marginBottom: 8 }}>No tours found</h3>
                <p style={{ color: '#64748b', marginBottom: 16 }}>Try adjusting your filters</p>
                <button onClick={reset} style={{ padding: '10px 24px', borderRadius: 999, background: '#0f172a', color: '#fff', fontWeight: 700, fontSize: 14, border: 'none', cursor: 'pointer' }}>Reset Filters</button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 20 }}>
                {filtered.map(tour => (
                  <article key={tour.id}
                    style={{ background: '#fff', borderRadius: 18, overflow: 'hidden', border: '1px solid #e8edf2', boxShadow: '0 2px 16px rgba(15,23,42,0.06)', transition: 'all 0.3s ease' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 40px rgba(15,23,42,0.12)'; (e.currentTarget as HTMLElement).style.borderColor = '#b6e8e2' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(15,23,42,0.06)'; (e.currentTarget as HTMLElement).style.borderColor = '#e8edf2' }}>

                    {/* Image — full cover no padding */}
                    <div style={{ position: 'relative', height: 210, overflow: 'hidden' }}>
                      <img src={tour.image} alt={tour.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s ease' }}
                        onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.07)' }}
                        onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
                        onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80' }} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(15,23,42,0.6) 0%,transparent 55%)' }} />
                      {/* Price */}
                      <div style={{ position: 'absolute', top: 12, right: 12, padding: '5px 12px', borderRadius: 8, fontSize: 12, fontWeight: 800, color: '#fff', background: '#00c9b1', boxShadow: '0 2px 10px rgba(0,201,177,0.4)' }}>{formatPrice(tour.price)}</div>
                      {/* Category */}
                      <span style={{ position: 'absolute', top: 12, left: 12, padding: '4px 10px', borderRadius: 7, fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.06em', color: 'rgba(255,255,255,0.9)', background: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(6px)' }}>{tour.category}</span>
                      {tour.highlight && (
                        <span style={{ position: 'absolute', bottom: 12, left: 12, padding: '4px 10px', borderRadius: 7, fontSize: 11, fontWeight: 700, color: '#fff', background: '#f97316' }}>{tour.highlight}</span>
                      )}
                    </div>

                    <div style={{ padding: '15px 17px 18px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginBottom: 6 }}>
                        {[...Array(5)].map((_, i) => <Star key={i} size={12} style={{ color: '#f59e0b', fill: '#f59e0b' }} />)}
                        <span style={{ color: '#0f172a', fontWeight: 700, fontSize: 12, marginLeft: 3 }}>{tour.rating.toFixed(1)}</span>
                        <span style={{ color: '#94a3b8', fontSize: 11 }}>({tour.reviews})</span>
                      </div>
                      <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, color: '#0f172a', fontSize: 16, marginBottom: 5, lineHeight: 1.3 }}>{tour.title}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}><MapPin size={11} color="#00c9b1" /><span style={{ color: '#64748b', fontSize: 12 }}>{tour.location}</span></div>
                      <p style={{ color: '#64748b', fontSize: 12, lineHeight: 1.6, marginBottom: 11, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' }}>{tour.description}</p>
                      <div style={{ display: 'flex', gap: 12, marginBottom: 13, paddingBottom: 12, borderBottom: '1px solid #f1f5f9' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#64748b', fontSize: 12 }}><Clock size={12} color="#00c9b1" />{tour.duration}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#64748b', fontSize: 12 }}><Users size={12} color="#00c9b1" />{tour.type}</span>
                      </div>
                      <button onClick={() => book(tour)}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '11px', borderRadius: 11, fontWeight: 700, fontSize: 13, color: '#fff', border: 'none', cursor: 'pointer', transition: 'all 0.25s', background: added === tour.id ? '#22c55e' : 'linear-gradient(135deg,#0f172a,#1e3a5f)', boxShadow: added === tour.id ? '0 4px 16px rgba(34,197,94,0.3)' : '0 4px 14px rgba(15,23,42,0.2)' }}
                        onMouseEnter={e => { if (added !== tour.id) { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg,#00c9b1,#0891b2)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(0,201,177,0.35)' } }}
                        onMouseLeave={e => { if (added !== tour.id) { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg,#0f172a,#1e3a5f)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 14px rgba(15,23,42,0.2)' } }}>
                        {added === tour.id ? '✓ Added to Cart' : (<>Book Now <ArrowRight size={14} /></>)}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}