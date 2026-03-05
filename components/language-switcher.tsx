"use client"

import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { useLang, LANGUAGES } from '@/lib/lang-context'

export function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const { lang, setLang, currentLang } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 12px', borderRadius: 10,
          border: `1.5px solid ${dark ? 'rgba(255,255,255,0.2)' : '#e2e8f0'}`,
          background: dark ? 'rgba(255,255,255,0.08)' : '#f8fafc',
          color: dark ? '#ffffff' : '#475569',
          cursor: 'pointer', fontSize: 13, fontWeight: 600,
          transition: 'all 0.2s', fontFamily: 'inherit',
          whiteSpace: 'nowrap' as const,
        }}
        onMouseEnter={e => {
          if (!dark) { (e.currentTarget as HTMLElement).style.borderColor = '#00c9b1'; (e.currentTarget as HTMLElement).style.color = '#00c9b1' }
        }}
        onMouseLeave={e => {
          if (!dark) { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; (e.currentTarget as HTMLElement).style.color = '#475569' }
        }}
        aria-label="Select language"
        aria-expanded={open}
      >
        <span style={{ fontSize: 16, lineHeight: 1 }}>{currentLang.flag}</span>
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.02em' }}>{currentLang.code.toUpperCase()}</span>
        <ChevronDown size={12} style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none' }} />
      </button>

      {/* Dropdown */}
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 8px)', right: 0,
          background: '#ffffff', borderRadius: 16,
          border: '1px solid #e2e8f0',
          boxShadow: '0 20px 60px rgba(15,23,42,0.18)',
          zIndex: 9999, overflow: 'hidden', minWidth: 190,
          animation: 'fadeSlideDown 0.2s ease',
        }}>
          {/* Header */}
          <div style={{ padding: '12px 16px 10px', borderBottom: '1px solid #f1f5f9' }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' as const, letterSpacing: '0.12em' }}>
              Select Language
            </p>
          </div>

          {/* Language list */}
          <div style={{ padding: '6px' }}>
            {LANGUAGES.map(l => {
              const active = l.code === lang
              return (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code); setOpen(false) }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    width: '100%', padding: '9px 12px', borderRadius: 10,
                    border: 'none', background: active ? 'rgba(0,201,177,0.08)' : 'transparent',
                    cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'inherit',
                    textAlign: 'left' as const,
                  }}
                  onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = '#f8fafc' }}
                  onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                >
                  {/* Flag */}
                  <span style={{ fontSize: 20, lineHeight: 1, flexShrink: 0 }}>{l.flag}</span>
                  {/* Names */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: active ? 700 : 500, color: active ? '#0f172a' : '#475569', lineHeight: 1.2 }}>
                      {l.nativeName}
                    </div>
                    <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 1 }}>{l.name}</div>
                  </div>
                  {/* Check */}
                  {active && (
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#00c9b1', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Check size={11} color="#fff" strokeWidth={3} />
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}