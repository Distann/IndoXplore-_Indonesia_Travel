"use client"

import Link from 'next/link'
import { Compass, Instagram, MessageCircle, MapPin, Phone, Mail, ArrowRight } from 'lucide-react'

export function Footer() {
  return (
    <footer style={{ background: '#0f172a', color: '#ffffff' }}>
      {/* Top glow line */}
      <div style={{ height: 2, background: 'linear-gradient(90deg, transparent, #00c9b1, #38bdf8, transparent)' }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>

          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(0,201,177,0.3)', flexShrink: 0 }}>
                <Compass size={22} color="#ffffff" strokeWidth={2.5} />
              </div>
              <div>
                <div style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 18, color: '#ffffff', lineHeight: 1 }}>
                  Indo<span style={{ background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Xplore</span>
                </div>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Bali & Indonesia</div>
              </div>
            </Link>
            <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.8, marginBottom: 20, maxWidth: 260 }}>
              Your trusted partner for unforgettable Bali & Indonesia experiences — premium tours, car rentals, and exclusive activities.
            </p>
            {/* Social */}
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/6281337742281' },
              ].map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  style={{
                    width: 38, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                    color: '#94a3b8', transition: 'all 0.25s ease', textDecoration: 'none',
                  }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = 'rgba(0,201,177,0.15)'; el.style.borderColor = 'rgba(0,201,177,0.3)'; el.style.color = '#00c9b1' }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = 'rgba(255,255,255,0.06)'; el.style.borderColor = 'rgba(255,255,255,0.1)'; el.style.color = '#94a3b8' }}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#ffffff', marginBottom: 18 }}>Explore</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { href: '/',           label: 'Home' },
                { href: '/tours',      label: 'Tours' },
                { href: '/activities', label: 'Activities' },
                { href: '/car-rental', label: 'Car Rental' },
                { href: '/blog',       label: 'Blog' },
                { href: '/contact',    label: 'Contact' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} style={{ color: '#64748b', fontSize: 13, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6, transition: 'all 0.2s ease' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#00c9b1'; (e.currentTarget as HTMLAnchorElement).style.paddingLeft = '4px' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#64748b'; (e.currentTarget as HTMLAnchorElement).style.paddingLeft = '0' }}
                  >
                    <ArrowRight size={12} style={{ flexShrink: 0 }} /> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#ffffff', marginBottom: 18 }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { icon: Phone,  text: '+62 813-3774-2281', href: 'tel:+6281337742281' },
                { icon: Mail,   text: 'arbalitourandtravel@gmail.com', href: 'mailto:arbalitourandtravel@gmail.com' },
                { icon: MapPin, text: 'Jl. Griya Anyar, Kuta, Denpasar Selatan, Bali 80221', href: '#' },
              ].map(({ icon: Icon, text, href }) => (
                <a key={text} href={href} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 10, textDecoration: 'none', color: '#64748b', fontSize: 13, lineHeight: 1.5, transition: 'color 0.2s ease',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#00c9b1' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#64748b' }}
                >
                  <div style={{ width: 32, height: 32, borderRadius: 9, background: 'rgba(0,201,177,0.1)', border: '1px solid rgba(0,201,177,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={14} color="#00c9b1" />
                  </div>
                  {text}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <p style={{ color: '#475569', fontSize: 12 }}>© 2026 IndoXplore — AR Bali Tour & Travel. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Service'].map(label => (
              <a key={label} href="#" style={{ color: '#475569', fontSize: 12, textDecoration: 'none', transition: 'color 0.2s ease' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#00c9b1' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#475569' }}
              >{label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}