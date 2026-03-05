"use client"
import { useState, useMemo } from 'react'
import { Search, Star, MapPin, Clock, Users, ArrowRight, X, ChevronDown, Flame } from 'lucide-react'
import { activities, formatPrice } from '@/lib/data'
import { useCart } from '@/lib/cart-context'

const CATS = ['All', 'adventure', 'culture', 'culinary', 'nature', 'wellness']
const SORTS = ['Most Popular', 'Price: Low to High', 'Price: High to Low', 'Highest Rated']

export default function ActivitiesPage() {
  const { addItem } = useCart()
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('Most Popular')

  const filtered = useMemo(() => {
    let list = [...activities]
    if (search) list = list.filter(a => a.title.toLowerCase().includes(search.toLowerCase()) || a.location.toLowerCase().includes(search.toLowerCase()))
    if (cat !== 'All') list = list.filter(a => a.category === cat)
    if (sort === 'Most Popular') list.sort((a, b) => b.reviews - a.reviews)
    else if (sort === 'Price: Low to High') list.sort((a, b) => a.price - b.price)
    else if (sort === 'Price: High to Low') list.sort((a, b) => b.price - a.price)
    else list.sort((a, b) => b.rating - a.rating)
    return list
  }, [search, cat, sort])

  const catLabel = (c: string) => c === 'All' ? 'All Activities' : c.charAt(0).toUpperCase() + c.slice(1)

  // Most popular = highest reviews
  const mostPopular = [...activities].sort((a, b) => b.reviews - a.reviews).slice(0, 3)

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', paddingTop: 64 }}>

      {/* ── HERO ── */}
      <div style={{ background: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%)', padding: '60px 24px 52px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(0,201,177,0.1) 1px,transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 16, padding: '6px 16px', borderRadius: 999, fontSize: 12, fontWeight: 700, color: '#00c9b1', background: 'rgba(0,201,177,0.1)', border: '1px solid rgba(0,201,177,0.25)', textTransform: 'uppercase' as const, letterSpacing: '0.1em' }}>
            — Things To Do
          </div>
          <h1 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 'clamp(2.2rem,5vw,4rem)', color: '#fff', lineHeight: 1.1, marginBottom: 12 }}>
            Bali <span style={{ background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Activities</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, maxWidth: 460, margin: '0 auto' }}>
            From sunrise treks to sunset cruises — unforgettable experiences for every traveler.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px' }}>

        {/* ── MOST POPULAR SECTION ── */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#f97316,#ea580c)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Flame size={18} color="#fff" />
            </div>
            <div>
              <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#0f172a', fontSize: 22, lineHeight: 1 }}>Most Popular Activities</h2>
              <p style={{ color: '#64748b', fontSize: 13, marginTop: 3 }}>Top-rated by our travelers this season</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {mostPopular.map((act, i) => (
              <div key={act.id} style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', cursor: 'pointer', aspectRatio: i === 0 ? '4/3' : '4/3', boxShadow: '0 8px 32px rgba(0,0,0,0.15)', transition: 'all 0.35s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 24px 60px rgba(0,0,0,0.22)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.15)' }}>
                {/* BG Image - full cover */}
                <img src={act.image} alt={act.title}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                  onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.08)' }}
                  onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
                  onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80' }} />
                {/* Gradient overlay - bottom heavy */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)' }} />

                {/* Top badges */}
                <div style={{ position: 'absolute', top: 14, left: 14, display: 'flex', gap: 8 }}>
                  <span style={{ padding: '5px 12px', borderRadius: 999, fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, color: '#fff', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)' }}>{act.category}</span>
                  <span style={{ padding: '5px 12px', borderRadius: 999, fontSize: 10, fontWeight: 700, color: '#0f172a', background: 'linear-gradient(135deg,#f59e0b,#fbbf24)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    🔥 Popular
                  </span>
                </div>
                {/* Price badge top right */}
                <div style={{ position: 'absolute', top: 14, right: 14, padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 800, color: '#fff', background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', boxShadow: '0 4px 14px rgba(0,201,177,0.4)' }}>
                  {formatPrice(act.price)}
                </div>

                {/* Bottom content */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                    {[...Array(5)].map((_, j) => <Star key={j} size={13} style={{ color: '#f59e0b', fill: '#f59e0b' }} />)}
                    <span style={{ color: '#fff', fontWeight: 700, fontSize: 13, marginLeft: 3 }}>{act.rating.toFixed(1)}</span>
                    <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12 }}>({act.reviews})</span>
                  </div>
                  <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#fff', fontSize: 18, lineHeight: 1.2, marginBottom: 8 }}>{act.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', gap: 12 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,0.75)', fontSize: 12 }}><MapPin size={12} />{act.location}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,0.75)', fontSize: 12 }}><Clock size={12} />{act.duration}</span>
                    </div>
                    <button onClick={() => addItem({ id: act.id, title: act.title, price: act.price, type: 'activity', image: act.image, packageType: 'Standard' })}
                      style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 999, background: '#fff', color: '#0f172a', fontWeight: 700, fontSize: 12, border: 'none', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#00c9b1'; (e.currentTarget as HTMLElement).style.color = '#fff' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#fff'; (e.currentTarget as HTMLElement).style.color = '#0f172a' }}>
                      Book <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div style={{ borderTop: '1px solid #e2e8f0', marginBottom: 40 }} />

        {/* ── FILTER BAR ── */}
        <div style={{ background: '#fff', borderRadius: 18, padding: '16px 20px', border: '1px solid #e2e8f0', marginBottom: 28, display: 'flex', flexWrap: 'wrap' as const, alignItems: 'center', gap: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 11, padding: '9px 14px', flex: '1 1 180px', minWidth: 160 }}>
            <Search size={14} color="#94a3b8" />
            <input type="text" placeholder="Search activities..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, color: '#0f172a', fontFamily: 'inherit' }} />
            {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0 }}><X size={13} /></button>}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 6 }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                style={{ padding: '7px 16px', borderRadius: 999, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', background: cat === c ? '#00c9b1' : '#f8fafc', color: cat === c ? '#fff' : '#475569', border: `1.5px solid ${cat === c ? '#00c9b1' : '#e2e8f0'}`, boxShadow: cat === c ? '0 3px 10px rgba(0,201,177,0.25)' : 'none' }}>
                {catLabel(c)}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 11, padding: '9px 14px', marginLeft: 'auto' }}>
            <span style={{ fontSize: 13, color: '#64748b', whiteSpace: 'nowrap' as const }}>Sort:</span>
            <select value={sort} onChange={e => setSort(e.target.value)}
              style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: 13, fontWeight: 600, color: '#0f172a', cursor: 'pointer', fontFamily: 'inherit' }}>
              {SORTS.map(s => <option key={s}>{s}</option>)}
            </select>
            <ChevronDown size={14} color="#64748b" />
          </div>
        </div>

        <p style={{ color: '#64748b', fontSize: 14, marginBottom: 20 }}>
          <strong style={{ color: '#0f172a' }}>{filtered.length}</strong> activities found
        </p>

        {/* ── GRID ── */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', background: '#fff', borderRadius: 20, border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>🏄</div>
            <h3 style={{ color: '#0f172a', fontWeight: 700, marginBottom: 8 }}>No activities found</h3>
            <button onClick={() => { setSearch(''); setCat('All') }} style={{ marginTop: 8, padding: '10px 24px', borderRadius: 999, background: '#00c9b1', color: '#fff', fontWeight: 700, fontSize: 14, border: 'none', cursor: 'pointer' }}>Clear Filters</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 22 }}>
            {filtered.map(act => (
              <article key={act.id}
                style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', transition: 'all 0.3s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 48px rgba(0,0,0,0.12)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,201,177,0.2)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)'; (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0' }}>

                {/* Image — full cover, no padding */}
                <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                  <img src={act.image} alt={act.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s ease' }}
                    onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.07)' }}
                    onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
                    onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.45) 0%,transparent 55%)' }} />
                  {/* Price badge */}
                  <div style={{ position: 'absolute', top: 12, right: 12, padding: '5px 13px', borderRadius: 999, fontSize: 12, fontWeight: 800, color: '#fff', background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', boxShadow: '0 3px 10px rgba(0,201,177,0.4)' }}>
                    {formatPrice(act.price)}
                  </div>
                  {/* Category */}
                  <span style={{ position: 'absolute', top: 12, left: 12, padding: '4px 10px', borderRadius: 999, fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, color: '#fff', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)' }}>
                    {act.category}
                  </span>
                </div>

                <div style={{ padding: '16px 18px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginBottom: 7 }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} style={{ color: '#f59e0b', fill: '#f59e0b' }} />)}
                    <span style={{ color: '#0f172a', fontWeight: 700, fontSize: 13, marginLeft: 3 }}>{act.rating.toFixed(1)}</span>
                    <span style={{ color: '#94a3b8', fontSize: 12 }}>({act.reviews})</span>
                  </div>
                  <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, color: '#0f172a', fontSize: 16, marginBottom: 6, lineHeight: 1.3 }}>{act.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}><MapPin size={12} color="#00c9b1" /><span style={{ color: '#64748b', fontSize: 12 }}>{act.location}</span></div>
                  <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.6, marginBottom: 12, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' }}>{act.description}</p>
                  <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#64748b', fontSize: 12 }}><Clock size={12} color="#00c9b1" />{act.duration}</span>
                  </div>
                  <button
                    onClick={() => addItem({ id: act.id, title: act.title, price: act.price, type: 'activity', image: act.image, packageType: 'Standard' })}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '11px', borderRadius: 12, fontWeight: 700, fontSize: 13, color: '#fff', background: 'linear-gradient(135deg,#0f172a,#1e3a5f)', border: 'none', cursor: 'pointer', transition: 'all 0.25s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg,#00c9b1,#38bdf8)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(0,201,177,0.3)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg,#0f172a,#1e3a5f)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none' }}>
                    Book Now <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}