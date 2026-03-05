"use client"
import { useState } from 'react'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/data'
import Link from 'next/link'
import { ArrowRight, Shield, Trash2, CheckCircle, User, Plane, MessageCircle } from 'lucide-react'

const COUNTRIES = ['Indonesia', 'Australia', 'Singapore', 'Malaysia', 'United States', 'United Kingdom', 'Germany', 'France', 'Japan', 'China', 'Other']
const HOTEL_AREAS = ['Kuta', 'Seminyak', 'Canggu', 'Ubud', 'Nusa Dua', 'Sanur', 'Jimbaran', 'Uluwatu', 'Legian', 'Other']

function FieldRow({ children }: { children: React.ReactNode }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>{children}</div>
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: 7 }}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      {children}
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 12,
  padding: '13px 16px', fontSize: 14, color: '#0f172a', outline: 'none',
  fontFamily: 'inherit', boxSizing: 'border-box', transition: 'border-color 0.2s'
}

export default function CheckoutPage() {
  const { items, removeItem, totalPrice, clearCart } = useCart()

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    country: '', nationality: '',
    arrivalDate: '', departureDate: '', hotelName: '', hotelArea: '',
    emergency: '', specialRequests: '',
    agreeTerms: false, newsletter: false,
  })
  const [done, setDone] = useState(false)

  const set = (k: string, v: string | boolean) => setForm(p => ({ ...p, [k]: v }))

  const canSubmit = form.firstName && form.lastName && form.email && form.phone && form.agreeTerms && items.length > 0

  const handleConfirm = () => {
    if (!canSubmit) return
    const itemsList = items.map(i => `• ${i.title} (${i.packageType}) x${i.quantity} = ${formatPrice(i.price * i.quantity)}`).join('%0A')
    const msg =
      `🏝️ *Booking Confirmation — IndoXplore*%0A%0A` +
      `*Personal Info*%0A` +
      `Name: ${form.firstName} ${form.lastName}%0A` +
      `Email: ${form.email}%0A` +
      `Phone: ${form.phone}%0A` +
      `Country: ${form.country || '-'}%0A` +
      `Nationality: ${form.nationality || '-'}%0A%0A` +
      `*Travel Info*%0A` +
      `Arrival: ${form.arrivalDate || '-'}%0A` +
      `Departure: ${form.departureDate || '-'}%0A` +
      `Hotel: ${form.hotelName || '-'} (${form.hotelArea || '-'})%0A%0A` +
      `*Order Summary*%0A${itemsList}%0A%0A` +
      `*Total: ${formatPrice(totalPrice)}*%0A%0A` +
      (form.specialRequests ? `*Special Requests:* ${form.specialRequests}%0A` : '') +
      (form.emergency ? `*Emergency Contact:* ${form.emergency}%0A` : '')

    window.open(`https://wa.me/6285329338167?text=${msg}`, '_blank')
    setDone(true)
    clearCart()
  }

  if (done) {
    return (
      <div style={{ minHeight: '100vh', background: '#f8fafc', paddingTop: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px' }}>
        <div style={{ maxWidth: 480, textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(0,201,177,0.1)', border: '2px solid #00c9b1', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <CheckCircle size={40} color="#00c9b1" />
          </div>
          <h1 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, color: '#0f172a', fontSize: 32, marginBottom: 12 }}>Booking Confirmed! 🎉</h1>
          <p style={{ color: '#64748b', fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>Your booking request has been sent via WhatsApp. Our team will confirm your reservation within 2 hours.</p>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 32px', borderRadius: 999, background: 'linear-gradient(135deg,#0f172a,#1e3a5f)', color: '#fff', fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>
            Back to Home <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div style={{ minHeight: '100vh', background: '#f8fafc', paddingTop: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px' }}>
        <div style={{ textAlign: 'center', maxWidth: 420 }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>🛒</div>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#0f172a', fontSize: 28, marginBottom: 12 }}>Your cart is empty</h2>
          <p style={{ color: '#64748b', marginBottom: 28 }}>Add some tours or activities to get started.</p>
          <Link href="/tours" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 999, background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', color: '#fff', fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>
            Browse Tours <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', paddingTop: 64 }}>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%)', padding: '44px 24px 48px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle,rgba(0,201,177,0.1) 1px,transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', maxWidth: 1100, margin: '0 auto' }}>
          <h1 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 'clamp(2rem,4vw,3rem)', color: '#fff', marginBottom: 8 }}>
            Complete Your <span style={{ background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Booking</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15 }}>
            Review your items and provide your details to confirm the booking.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px 60px', display: 'grid', gridTemplateColumns: '1fr 380px', gap: 28 }}>

        {/* LEFT — Form */}
        <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 20 }}>

          {/* Personal Info */}
          <Section title="Personal Information" icon={<User size={18} color="#00c9b1" />}>
            <FieldRow>
              <Field label="First Name" required>
                <input style={inputStyle} placeholder="John" value={form.firstName} onChange={e => set('firstName', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
              </Field>
              <Field label="Last Name" required>
                <input style={inputStyle} placeholder="Doe" value={form.lastName} onChange={e => set('lastName', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
              </Field>
            </FieldRow>
            <FieldRow>
              <Field label="Email Address" required>
                <input style={inputStyle} type="email" placeholder="john@example.com" value={form.email} onChange={e => set('email', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
              </Field>
              <Field label="Phone Number" required>
                <input style={inputStyle} type="tel" placeholder="+62 812 xxx" value={form.phone} onChange={e => set('phone', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
              </Field>
            </FieldRow>
            <FieldRow>
              <Field label="Country">
                <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.country} onChange={e => set('country', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'}>
                  <option value="">Select Country</option>
                  {COUNTRIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="Nationality">
                <input style={inputStyle} placeholder="e.g. Australian" value={form.nationality} onChange={e => set('nationality', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
              </Field>
            </FieldRow>
          </Section>

          {/* Travel Info */}
          <Section title="Travel Information" icon={<Plane size={18} color="#00c9b1" />}>
            <FieldRow>
              <Field label="Arrival Date">
                <input style={inputStyle} type="date" value={form.arrivalDate} onChange={e => set('arrivalDate', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
              </Field>
              <Field label="Departure Date">
                <input style={inputStyle} type="date" value={form.departureDate} onChange={e => set('departureDate', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
              </Field>
            </FieldRow>
            <FieldRow>
              <Field label="Hotel Name (if known)">
                <input style={inputStyle} placeholder="e.g. The Mulia Bali" value={form.hotelName} onChange={e => set('hotelName', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
              </Field>
              <Field label="Hotel Location">
                <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.hotelArea} onChange={e => set('hotelArea', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'}>
                  <option value="">Select Area</option>
                  {HOTEL_AREAS.map(a => <option key={a}>{a}</option>)}
                </select>
              </Field>
            </FieldRow>
          </Section>

          {/* Additional */}
          <Section title="Additional Information" icon={<Shield size={18} color="#00c9b1" />}>
            <div style={{ marginBottom: 14 }}>
              <Field label="Emergency Contact">
                <input style={inputStyle} placeholder="Name and Phone Number" value={form.emergency} onChange={e => set('emergency', e.target.value)}
                  onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
              </Field>
            </div>
            <Field label="Special Requests">
              <textarea style={{ ...inputStyle, resize: 'vertical' as const, minHeight: 90 }} placeholder="Dietary restrictions, accessibility needs, celebration occasions, etc." value={form.specialRequests} onChange={e => set('specialRequests', e.target.value)}
                onFocus={e => e.target.style.borderColor = '#00c9b1'} onBlur={e => e.target.style.borderColor = '#e2e8f0'} />
            </Field>
          </Section>

          {/* Checkboxes */}
          <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 12 }}>
            {[
              { key: 'agreeTerms', label: <>I agree to the <a href="#" style={{ color: '#00c9b1' }}>Terms and Conditions</a> and <a href="#" style={{ color: '#00c9b1' }}>Cancellation Policy</a></>, required: true },
              { key: 'newsletter', label: 'I would like to receive promotional emails and special offers' },
            ].map(cb => (
              <label key={cb.key} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
                <input type="checkbox" checked={!!(form as Record<string, unknown>)[cb.key]} onChange={e => set(cb.key, e.target.checked)}
                  style={{ marginTop: 2, accentColor: '#00c9b1', width: 16, height: 16, flexShrink: 0 }} />
                <span style={{ color: '#475569', fontSize: 14, lineHeight: 1.5 }}>{cb.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* RIGHT — Order summary */}
        <div style={{ position: 'sticky', top: 84, alignSelf: 'flex-start' as const }}>
          <div style={{ background: '#fff', borderRadius: 20, border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.07)' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #f1f5f9' }}>
              <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, color: '#0f172a', fontSize: 18 }}>Order Summary</h2>
            </div>

            <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column' as const, gap: 14 }}>
              {items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 12, padding: '12px', background: '#f8fafc', borderRadius: 14, border: '1px solid #f1f5f9' }}>
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <img src={item.image} alt={item.title} style={{ width: 72, height: 72, borderRadius: 10, objectFit: 'cover' }} />
                    <span style={{ position: 'absolute', top: -6, left: -6, padding: '2px 7px', borderRadius: 999, fontSize: 9, fontWeight: 700, textTransform: 'uppercase' as const, color: '#fff', background: item.type === 'tour' ? '#00c9b1' : item.type === 'vehicle' ? '#3b82f6' : '#f97316' }}>{item.type}</span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 700, color: '#0f172a', fontSize: 13, marginBottom: 3, lineHeight: 1.3 }}>{item.title}</p>
                    {item.packageType && <p style={{ fontSize: 11, color: '#94a3b8', marginBottom: 5 }}>{item.packageType}</p>}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748b', fontSize: 12 }}>Qty: {item.quantity}</span>
                      <span style={{ color: '#00c9b1', fontWeight: 800, fontSize: 13 }}>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', alignSelf: 'flex-start', padding: 4, flexShrink: 0 }}>
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            <div style={{ padding: '16px 24px', borderTop: '1px solid #f1f5f9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontWeight: 600, color: '#475569', fontSize: 15 }}>Total</span>
                <span style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, color: '#0f172a', fontSize: 22 }}>{formatPrice(totalPrice)}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 12, background: 'rgba(0,201,177,0.06)', border: '1px solid rgba(0,201,177,0.15)', marginBottom: 16 }}>
                <Shield size={15} color="#00c9b1" />
                <span style={{ fontSize: 12, color: '#00c9b1', fontWeight: 600 }}>Secure booking · Pay upon arrival</span>
              </div>

              <button onClick={handleConfirm} disabled={!canSubmit}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, width: '100%', padding: '15px', borderRadius: 14, fontWeight: 700, fontSize: 15, color: '#fff', border: 'none', cursor: canSubmit ? 'pointer' : 'not-allowed', background: canSubmit ? 'linear-gradient(135deg,#25d366,#128c7e)' : '#cbd5e1', transition: 'all 0.25s', boxShadow: canSubmit ? '0 6px 20px rgba(37,211,102,0.3)' : 'none' }}>
                <MessageCircle size={18} /> Confirm via WhatsApp
              </button>

              {!canSubmit && (
                <p style={{ textAlign: 'center', color: '#ef4444', fontSize: 12, marginTop: 10 }}>
                  Please fill in required fields and agree to terms
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ background: '#fff', borderRadius: 20, padding: 28, border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22, paddingBottom: 16, borderBottom: '1px solid #f1f5f9' }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(0,201,177,0.08)', border: '1.5px solid rgba(0,201,177,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
        <h3 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, color: '#0f172a', fontSize: 17 }}>{title}</h3>
      </div>
      {children}
    </div>
  )
}