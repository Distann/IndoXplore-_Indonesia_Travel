"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Compass, ShoppingBag, Menu, X } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { useLang, LANGUAGES, LangCode } from '@/lib/lang-context'
import { LanguageSwitcher } from '@/components/language-switcher'

export function Navbar() {
  const pathname = usePathname()
  const { totalItems, openCart } = useCart()
  const { t } = useLang()
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isHeroPage = pathname === '/'
  const useDark    = isHeroPage && !scrolled

  const NAV_LINKS = [
    { href: '/',           label: t('nav_home') },
    { href: '/tours',      label: t('nav_tours') },
    { href: '/activities', label: t('nav_activities') },
    { href: '/car-rental', label: t('nav_car_rental') },
    { href: '/blog',       label: t('nav_blog') },
    { href: '/contact',    label: t('nav_contact') },
  ]

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, height: 64,
        background: scrolled ? 'rgba(255,255,255,0.97)' : isHeroPage ? 'transparent' : 'rgba(255,255,255,0.97)',
        backdropFilter: scrolled || !isHeroPage ? 'blur(24px)' : 'none',
        WebkitBackdropFilter: scrolled || !isHeroPage ? 'blur(24px)' : 'none',
        borderBottom: scrolled || !isHeroPage ? '1px solid #e2e8f0' : 'none',
        boxShadow: scrolled || !isHeroPage ? '0 2px 16px rgba(0,0,0,0.07)' : 'none',
        transition: 'all 0.35s ease',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(0,201,177,0.35)' }}>
              <Compass size={20} color="#fff" strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 18, lineHeight: 1, color: useDark ? '#fff' : '#0f172a' }}>
                Indo<span style={{ background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Xplore</span>
              </div>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: useDark ? 'rgba(255,255,255,0.45)' : '#94a3b8', marginTop: 2 }}>
                Indonesia Travel
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 1 }} className="desktop-nav">
            {NAV_LINKS.map(link => {
              const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
              return (
                <Link key={link.href} href={link.href} style={{
                  padding: '7px 11px', borderRadius: 999, fontSize: 13, fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s',
                  color: active ? '#00c9b1' : useDark ? 'rgba(255,255,255,0.8)' : '#475569',
                  background: active ? 'rgba(0,201,177,0.1)' : 'transparent',
                  whiteSpace: 'nowrap' as const,
                }}>
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>

            {/* 🌐 Language Switcher — desktop only */}
            <div className="lang-sw">
              <LanguageSwitcher dark={useDark} />
            </div>

            {/* Cart */}
            <button onClick={openCart} style={{
              position: 'relative', width: 40, height: 40, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `1.5px solid ${useDark ? 'rgba(255,255,255,0.2)' : '#e2e8f0'}`,
              background: useDark ? 'rgba(255,255,255,0.08)' : '#f8fafc',
              color: useDark ? '#fff' : '#475569', cursor: 'pointer', transition: 'all 0.25s',
            }}>
              <ShoppingBag size={18} />
              {totalItems > 0 && (
                <span style={{ position: 'absolute', top: -4, right: -4, width: 18, height: 18, borderRadius: '50%', fontSize: 10, fontWeight: 800, background: '#f97316', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid white' }}>
                  {totalItems}
                </span>
              )}
            </button>

            {/* Book Now */}
            <Link href="/contact" className="book-btn" style={{
              padding: '9px 18px', borderRadius: 999, fontSize: 13, fontWeight: 700, textDecoration: 'none', color: '#fff',
              background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 4px 14px rgba(249,115,22,0.35)',
              transition: 'all 0.25s', whiteSpace: 'nowrap' as const,
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 20px rgba(249,115,22,0.45)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.transform = 'none'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 14px rgba(249,115,22,0.35)' }}
            >
              {t('nav_book_now')}
            </Link>

            {/* Hamburger */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="mobile-menu-btn" style={{
              width: 40, height: 40, borderRadius: 10, display: 'none', alignItems: 'center', justifyContent: 'center',
              border: `1.5px solid ${useDark ? 'rgba(255,255,255,0.2)' : '#e2e8f0'}`,
              background: 'transparent', cursor: 'pointer', color: useDark ? '#fff' : '#475569',
            }}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', top: 64, left: 0, right: 0, zIndex: 999,
          background: 'rgba(255,255,255,0.99)', backdropFilter: 'blur(24px)',
          borderBottom: '1px solid #e2e8f0', boxShadow: '0 16px 40px rgba(0,0,0,0.1)',
          padding: '16px 24px 24px',
        }}>
          {NAV_LINKS.map(link => {
            const active = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
            return (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} style={{
                display: 'block', padding: '13px 16px', borderRadius: 12, marginBottom: 4,
                fontSize: 15, fontWeight: 600, textDecoration: 'none',
                color: active ? '#00c9b1' : '#475569',
                background: active ? 'rgba(0,201,177,0.08)' : 'transparent',
                borderLeft: active ? '3px solid #00c9b1' : '3px solid transparent',
              }}>
                {link.label}
              </Link>
            )
          })}

          {/* Language selector in mobile menu */}
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' as const, letterSpacing: '0.1em', marginBottom: 10 }}>Language</p>
            <MobileLangGrid onClose={() => setMobileOpen(false)} />
          </div>

          <Link href="/contact" onClick={() => setMobileOpen(false)} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 12,
            padding: '13px', borderRadius: 12, fontWeight: 700, fontSize: 15,
            color: '#fff', background: 'linear-gradient(135deg,#f97316,#ea580c)', textDecoration: 'none',
          }}>
            {t('nav_book_now')}
          </Link>
        </div>
      )}

      <style>{`
        .desktop-nav  { display: flex !important; }
        .lang-sw      { display: flex !important; }
        .book-btn     { display: inline-flex !important; }
        .mobile-menu-btn { display: none !important; }
        @media (max-width: 900px) {
          .desktop-nav  { display: none !important; }
          .lang-sw      { display: none !important; }
          .book-btn     { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}

function MobileLangGrid({ onClose }: { onClose: () => void }) {
  const { lang, setLang } = useLang()
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 8 }}>
      {LANGUAGES.map(l => (
        <button key={l.code} onClick={() => { setLang(l.code); onClose() }}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 10, border: `1.5px solid ${lang === l.code ? '#00c9b1' : '#e2e8f0'}`, background: lang === l.code ? 'rgba(0,201,177,0.08)' : '#f8fafc', cursor: 'pointer', fontFamily: 'inherit' }}>
          <span style={{ fontSize: 18 }}>{l.flag}</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: lang === l.code ? '#00c9b1' : '#64748b' }}>{l.code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  )
}