"use client"
import { useState, useMemo } from 'react'
import { Search, Clock, ArrowRight, X, BookOpen } from 'lucide-react'
import { blogPosts } from '@/lib/data'

const CATS = ['All', 'Destinations', 'Adventure', 'Culture', 'Travel Tips']

export default function BlogPage() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = useMemo(() => {
    let list = [...blogPosts]
    if (search) list = list.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()))
    if (cat !== 'All') list = list.filter(p => p.category === cat)
    return list
  }, [search, cat])

  const featured = blogPosts.find(p => p.featured)

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', paddingTop: 64 }}>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%)', padding: '60px 24px 52px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(0,201,177,0.1) 1px,transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 16, padding: '6px 16px', borderRadius: 999, fontSize: 12, fontWeight: 700, color: '#00c9b1', background: 'rgba(0,201,177,0.1)', border: '1px solid rgba(0,201,177,0.25)', textTransform: 'uppercase' as const, letterSpacing: '0.1em' }}>
            — Stories from Paradise
          </div>
          <h1 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 'clamp(2.2rem,5vw,4rem)', color: '#fff', lineHeight: 1.1, marginBottom: 12 }}>
            Travel <span style={{ background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Blog</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, maxWidth: 480, margin: '0 auto 28px' }}>
            Travel tips, cultural insights, and hidden gems — curated by our local experts.
          </p>
          {/* Search */}
          <div style={{ maxWidth: 480, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: 999, padding: '12px 20px' }}>
            <Search size={16} color="rgba(255,255,255,0.6)" />
            <input type="text" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 14, color: '#fff', fontFamily: 'inherit' }} />
            {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.6)' }}><X size={14} /></button>}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '36px 24px' }}>

        {/* Category tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 8, marginBottom: 32 }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)}
              style={{ padding: '8px 20px', borderRadius: 999, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', background: cat === c ? '#00c9b1' : '#fff', color: cat === c ? '#fff' : '#475569', border: `1.5px solid ${cat === c ? '#00c9b1' : '#e2e8f0'}`, boxShadow: cat === c ? '0 4px 14px rgba(0,201,177,0.25)' : 'none' }}>
              {c}
            </button>
          ))}
          <span style={{ marginLeft: 'auto', fontSize: 14, color: '#64748b', display: 'flex', alignItems: 'center' }}>
            <strong style={{ color: '#0f172a' }}>{filtered.length}</strong>&nbsp;articles
          </span>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', background: '#fff', borderRadius: 20, border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>📖</div>
            <h3 style={{ color: '#0f172a', fontWeight: 700, marginBottom: 8 }}>No articles found</h3>
            <button onClick={() => { setSearch(''); setCat('All') }} style={{ marginTop: 8, padding: '10px 24px', borderRadius: 999, background: '#00c9b1', color: '#fff', fontWeight: 700, fontSize: 14, border: 'none', cursor: 'pointer' }}>Clear Filters</button>
          </div>
        ) : (
          <>
            {/* Featured big card */}
            {cat === 'All' && !search && featured && (
              <div style={{ marginBottom: 32, background: '#fff', borderRadius: 24, overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 8px 32px rgba(0,0,0,0.07)', display: 'grid', gridTemplateColumns: '1.4fr 1fr' }}>
                <div style={{ height: 360, overflow: 'hidden', position: 'relative' }}>
                  <img src={featured.image} alt={featured.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                    onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.05)' }}
                    onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
                    onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=60' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.3) 0%,transparent 50%)' }} />
                  <span style={{ position: 'absolute', top: 16, left: 16, padding: '5px 13px', borderRadius: 999, fontSize: 11, fontWeight: 700, textTransform: 'uppercase' as const, color: '#0f172a', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)' }}>{featured.category}</span>
                  <span style={{ position: 'absolute', top: 16, right: 16, padding: '5px 13px', borderRadius: 999, fontSize: 11, fontWeight: 700, color: '#fff', background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>Featured</span>
                </div>
                <div style={{ padding: '40px 36px', display: 'flex', flexDirection: 'column' as const, justifyContent: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                    <Clock size={13} color="#94a3b8" />
                    <span style={{ color: '#94a3b8', fontSize: 12 }}>{featured.date} · {featured.readTime}</span>
                  </div>
                  <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#0f172a', fontSize: 'clamp(1.4rem,2.5vw,2rem)', lineHeight: 1.3, marginBottom: 14 }}>{featured.title}</h2>
                  <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.75, marginBottom: 24 }}>{featured.excerpt}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={featured.authorAvatar} alt={featured.author} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                      <span style={{ color: '#475569', fontSize: 13, fontWeight: 600 }}>{featured.author}</span>
                    </div>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#00c9b1', fontSize: 13, fontWeight: 700 }}>
                      Read More <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 24 }}>
              {(cat === 'All' && !search ? filtered.filter(p => !p.featured) : filtered).map(post => (
                <article key={post.id} style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', cursor: 'pointer', transition: 'all 0.3s ease' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 48px rgba(0,0,0,0.1)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)' }}>
                  <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                    <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                      onMouseEnter={e => { (e.target as HTMLImageElement).style.transform = 'scale(1.07)' }}
                      onMouseLeave={e => { (e.target as HTMLImageElement).style.transform = 'scale(1)' }}
                      onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=60' }} />
                    <span style={{ position: 'absolute', top: 12, left: 12, padding: '4px 11px', borderRadius: 999, fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, color: '#00c9b1', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)' }}>{post.category}</span>
                  </div>
                  <div style={{ padding: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 9 }}>
                      <Clock size={12} color="#94a3b8" />
                      <span style={{ color: '#94a3b8', fontSize: 12 }}>{post.date} · {post.readTime}</span>
                    </div>
                    <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, color: '#0f172a', fontSize: 17, lineHeight: 1.35, marginBottom: 8 }}>{post.title}</h3>
                    <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.65, marginBottom: 16, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const, overflow: 'hidden' }}>{post.excerpt}</p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <img src={post.authorAvatar} alt={post.author} style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }} />
                        <span style={{ color: '#475569', fontSize: 12, fontWeight: 600 }}>{post.author}</span>
                      </div>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#00c9b1', fontSize: 13, fontWeight: 700 }}>
                        Read <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}