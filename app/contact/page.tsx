"use client"
import { useState } from 'react'
import { MapPin, Mail, Clock, Send, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react'

function Field({ label, type, placeholder, value, onChange }: { label: string; type: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: 7 }}>{label}</label>
      <input type={type} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}
        style={{ width: '100%', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 12, padding: '13px 16px', fontSize: 14, color: '#0f172a', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' as const, transition: 'border-color 0.2s' }}
        onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
    </div>
  )
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  const submit = () => {
    if (!form.name || !form.message) return
    const msg = `Halo IndoXplore! 👋%0A%0A*Nama:* ${form.name}%0A*Email:* ${form.email || '-'}%0A*Telepon:* ${form.phone || '-'}%0A%0A*Pesan:*%0A${form.message}`
    window.open(`https://wa.me/6285329338167?text=${msg}`, '_blank')
    setSent(true)
  }

  const contacts = [
    { icon: MessageCircle, label: 'WhatsApp', value: '+62 853-2933-8167', sub: 'Available 24/7 — fastest response', href: 'https://wa.me/6285329338167', color: '#25d366' },
    { icon: Mail, label: 'Email', value: 'distanbudiutomo@gmail.com', sub: 'Reply within 24 hours', href: 'mailto:distanbudiutomo@gmail.com', color: '#00c9b1' },
    { icon: MapPin, label: 'Office', value: 'Jl. Griya Anyar, Kuta\nDenpasar Selatan, Bali 80221', sub: '', href: '#', color: '#f97316' },
    { icon: Clock, label: 'Hours', value: 'Mon–Fri  8AM – 8PM\nSat–Sun  8AM – 6PM', sub: 'WhatsApp available 24/7', href: '#', color: '#38bdf8' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', paddingTop: 64 }}>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#0f172a 100%)', padding: '64px 24px 96px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(0,201,177,0.1) 1px,transparent 1px)', backgroundSize: '30px 30px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle,rgba(0,201,177,0.07),transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 18, padding: '7px 18px', borderRadius: 999, fontSize: 12, fontWeight: 700, color: '#00c9b1', background: 'rgba(0,201,177,0.1)', border: '1px solid rgba(0,201,177,0.25)', textTransform: 'uppercase' as const, letterSpacing: '0.12em' }}>
            ✦ Get in Touch
          </div>
          <h1 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 'clamp(2.4rem,5vw,4rem)', color: '#fff', lineHeight: 1.08, marginBottom: 14 }}>
            Let&apos;s Plan Your{' '}
            <span style={{ background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Dream Holiday</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.58)', fontSize: 16, lineHeight: 1.75 }}>
            Our team of Indonesia travel experts is here to craft your perfect custom itinerary. We respond within 2 hours.
          </p>
        </div>
      </div>

      {/* Card pulled up over hero */}
      <div style={{ maxWidth: 1060, margin: '-56px auto 0', padding: '0 24px 80px', position: 'relative', zIndex: 10 }}>
        <div style={{ borderRadius: 28, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,0.14)', display: 'grid', gridTemplateColumns: '2fr 3fr', background: '#fff' }}>

          {/* LEFT dark panel */}
          <div style={{ background: 'linear-gradient(160deg,#0f172a 0%,#162035 100%)', padding: '48px 36px', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#fff', fontSize: 22, marginBottom: 8 }}>Contact Us</h2>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, lineHeight: 1.7, marginBottom: 36 }}>
              Reach us via WhatsApp, email, or visit our office in Kuta, Bali.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22, flex: 1 }}>
              {contacts.map(c => (
                <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  style={{ display: 'flex', gap: 14, textDecoration: 'none', opacity: 1, transition: 'opacity 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.75' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: `${c.color}18`, border: `1.5px solid ${c.color}35` }}>
                    <c.icon size={17} color={c.color} />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' as const, letterSpacing: '0.1em', marginBottom: 3 }}>{c.label}</div>
                    <div style={{ color: '#e2e8f0', fontSize: 13, fontWeight: 600, lineHeight: 1.55, whiteSpace: 'pre-line' as const }}>{c.value}</div>
                    {c.sub && <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, marginTop: 2 }}>{c.sub}</div>}
                  </div>
                </a>
              ))}
            </div>

            <a href="https://wa.me/6285329338167" target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 36, padding: '13px', borderRadius: 14, background: 'linear-gradient(135deg,#25d366,#128c7e)', color: '#fff', fontWeight: 700, fontSize: 14, textDecoration: 'none', boxShadow: '0 6px 20px rgba(37,211,102,0.3)' }}>
              <MessageCircle size={17} /> Chat via WhatsApp
            </a>
          </div>

          {/* RIGHT form */}
          <div style={{ padding: '48px 44px' }}>
            {sent ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 18, textAlign: 'center' }}>
                <div style={{ width: 76, height: 76, borderRadius: '50%', background: 'rgba(0,201,177,0.08)', border: '2px solid #00c9b1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckCircle size={36} color="#00c9b1" />
                </div>
                <div>
                  <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#0f172a', fontSize: 24, marginBottom: 8 }}>Message Sent! 🎉</h3>
                  <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.7 }}>WhatsApp has opened with your message. Our team will reply within 2 hours.</p>
                </div>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', message: '' }) }}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 28px', borderRadius: 999, background: 'linear-gradient(135deg,#0f172a,#1e3a5f)', color: '#fff', fontWeight: 700, fontSize: 14, border: 'none', cursor: 'pointer' }}>
                  Send Another <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <>
                <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#0f172a', fontSize: 24, marginBottom: 6 }}>Send a Message</h2>
                <p style={{ color: '#64748b', fontSize: 14, marginBottom: 28 }}>We will connect you via WhatsApp after submission.</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                  <Field label="Full Name *" type="text" placeholder="John Doe" value={form.name} onChange={v => set('name', v)} />
                  <Field label="Phone / WhatsApp" type="tel" placeholder="+62 812 xxx" value={form.phone} onChange={v => set('phone', v)} />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <Field label="Email Address" type="email" placeholder="john@example.com" value={form.email} onChange={v => set('email', v)} />
                </div>
                <div style={{ marginBottom: 28 }}>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: 7 }}>Your Message *</label>
                  <textarea placeholder="Tell us about your dream trip — destination, dates, group size, budget..." value={form.message} onChange={e => set('message', e.target.value)} rows={5}
                    style={{ width: '100%', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 14, padding: '13px 16px', fontSize: 14, color: '#0f172a', outline: 'none', fontFamily: 'inherit', resize: 'vertical' as const, boxSizing: 'border-box' as const, transition: 'border-color 0.2s' }}
                    onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
                </div>

                <button onClick={submit} disabled={!form.name || !form.message}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, width: '100%', padding: '15px', borderRadius: 14, fontWeight: 700, fontSize: 15, color: '#fff', border: 'none', cursor: form.name && form.message ? 'pointer' : 'not-allowed', background: form.name && form.message ? 'linear-gradient(135deg,#25d366,#128c7e)' : '#cbd5e1', transition: 'all 0.25s', boxShadow: form.name && form.message ? '0 6px 20px rgba(37,211,102,0.3)' : 'none' }}>
                  <Send size={16} /> Send via WhatsApp
                </button>
                <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 12, marginTop: 12 }}>🔒 Your information is private and secure</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}