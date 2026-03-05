"use client"

import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/data'

export function CartDrawer() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice, isOpen, closeCart } = useCart()

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeCart}
        aria-hidden="true"
        style={{
          position: 'fixed', inset: 0, zIndex: 998,
          background: 'rgba(15,23,42,0.55)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* Drawer */}
      <aside
        style={{
          position: 'fixed', right: 0, top: 0, height: '100%',
          width: '100%', maxWidth: 420,
          zIndex: 999,
          display: 'flex', flexDirection: 'column',
          background: '#ffffff',
          boxShadow: '-24px 0 80px rgba(0,0,0,0.15)',
          borderLeft: '1px solid #e2e8f0',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.45s cubic-bezier(0.23,1,0.32,1)',
        }}
      >
        {/* Top accent */}
        <div style={{ height: 3, background: 'linear-gradient(90deg,#00c9b1,#38bdf8,#f97316)', flexShrink: 0 }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', borderBottom: '1px solid #f1f5f9', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(0,201,177,0.1)', border: '1.5px solid rgba(0,201,177,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShoppingBag size={18} color="#00c9b1" />
            </div>
            <div>
              <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, fontSize: 16, color: '#0f172a', lineHeight: 1 }}>Your Cart</h2>
              <p style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{items.length} item{items.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <button onClick={closeCart} style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #e2e8f0', background: '#f8fafc', cursor: 'pointer', color: '#64748b', transition: 'all 0.2s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#fee2e2'; (e.currentTarget as HTMLElement).style.borderColor = '#fca5a5'; (e.currentTarget as HTMLElement).style.color = '#ef4444' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#f8fafc'; (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.color = '#64748b' }}>
            <X size={16} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 14, textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ width: 72, height: 72, borderRadius: 20, background: '#f8fafc', border: '2px dashed #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShoppingBag size={28} color="#d1d5db" />
              </div>
              <div>
                <p style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, fontSize: 16, color: '#0f172a', marginBottom: 5 }}>Your cart is empty</p>
                <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.6 }}>Add tours, activities or car rentals to get started</p>
              </div>
              <button onClick={closeCart} style={{ padding: '10px 24px', borderRadius: 999, border: '2px solid #00c9b1', background: 'transparent', color: '#00c9b1', fontWeight: 700, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#00c9b1'; (e.currentTarget as HTMLElement).style.color = '#fff' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#00c9b1' }}>
                Browse Experiences
              </button>
            </div>
          ) : items.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: 12, padding: 14, borderRadius: 16, background: '#f8fafc', border: '1px solid #f1f5f9', transition: 'border-color 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,201,177,0.25)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#f1f5f9' }}>
              {/* Image */}
              <div style={{ width: 68, height: 68, borderRadius: 12, overflow: 'hidden', flexShrink: 0, background: '#e2e8f0' }}>
                <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 3, alignItems: 'center' }}>
                  <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 9, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.05em', color: '#fff', background: item.type === 'tour' ? '#00c9b1' : item.type === 'vehicle' ? '#3b82f6' : '#f97316' }}>{item.type}</span>
                </div>
                <p style={{ fontWeight: 700, color: '#0f172a', fontSize: 13, lineHeight: 1.35, marginBottom: 2 }}>{item.title}</p>
                {item.packageType && <p style={{ fontSize: 11, color: '#94a3b8', marginBottom: 5 }}>{item.packageType}</p>}
                <p style={{ fontSize: 14, fontWeight: 800, color: '#00c9b1' }}>{formatPrice(item.price)}</p>

                {/* Qty controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{ width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #e2e8f0', background: '#fff', color: '#475569', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#00c9b1'; (e.currentTarget as HTMLElement).style.color = '#00c9b1' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.color = '#475569' }}>
                    <Minus size={12} />
                  </button>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', width: 20, textAlign: 'center' as const }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{ width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #e2e8f0', background: '#fff', color: '#475569', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#00c9b1'; (e.currentTarget as HTMLElement).style.color = '#00c9b1' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.color = '#475569' }}>
                    <Plus size={12} />
                  </button>
                </div>
              </div>
              {/* Delete */}
              <button onClick={() => removeItem(item.id)}
                style={{ padding: 6, color: '#94a3b8', background: 'none', border: 'none', cursor: 'pointer', alignSelf: 'flex-start', borderRadius: 8, transition: 'all 0.2s', flexShrink: 0 }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#ef4444'; (e.currentTarget as HTMLElement).style.background = '#fee2e2' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#94a3b8'; (e.currentTarget as HTMLElement).style.background = 'none' }}>
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '16px 20px 20px', borderTop: '1px solid #f1f5f9', background: '#fff', flexShrink: 0 }}>
            {/* Total */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontWeight: 600, color: '#64748b', fontSize: 14 }}>Subtotal</span>
              <span style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, color: '#0f172a', fontSize: 22 }}>{formatPrice(totalPrice)}</span>
            </div>
            <p style={{ fontSize: 11, color: '#94a3b8', marginBottom: 14, textAlign: 'center' as const }}>Pay upon arrival · Free cancellation 24h before</p>
            {/* Buttons */}
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={clearCart} style={{ flex: 1, padding: '12px', borderRadius: 14, fontWeight: 700, fontSize: 13, border: '1.5px solid #e2e8f0', background: '#f8fafc', color: '#475569', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#fee2e2'; (e.currentTarget as HTMLElement).style.borderColor = '#fca5a5'; (e.currentTarget as HTMLElement).style.color = '#ef4444' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#f8fafc'; (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.color = '#475569' }}>
                Clear All
              </button>
              <Link href="/checkout" onClick={closeCart}
                style={{ flex: 2, padding: '12px', borderRadius: 14, fontWeight: 700, fontSize: 14, background: 'linear-gradient(135deg,#00c9b1,#38bdf8)', color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 16px rgba(0,201,177,0.3)', transition: 'all 0.25s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,201,177,0.4)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(0,201,177,0.3)' }}>
                Checkout <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}