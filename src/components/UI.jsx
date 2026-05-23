// Shared UI primitives

import { useState } from 'react'
import { COLORS } from '../models'

// ─── NHButton ────────────────────────────────────────────────────────────────
export function NHButton({ children, onClick, disabled, icon, variant = 'primary', className = '' }) {
  if (variant === 'ghost') {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-md text-sm font-semibold
          border border-[#D0DCE8] bg-[#EDF2FA] text-[#4A6380]
          hover:bg-[#e0e8f4] active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed
          transition-all duration-150 ${className}`}
      >
        {icon && <span className="text-base">{icon}</span>}
        {children}
      </button>
    )
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 w-full py-4 px-6 rounded-md
        bg-[#003781] text-white text-base font-bold
        hover:bg-[#002a60] active:scale-[0.98]
        disabled:opacity-40 disabled:cursor-not-allowed
        transition-all duration-150 ${className}`}
    >
      {children}
      {icon && <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>}
    </button>
  )
}

// ─── StepProgress ────────────────────────────────────────────────────────────
export function StepProgress({ step, total }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className={`h-1 rounded-full transition-all duration-300 ${
          i < step ? 'bg-[#003781]' : i === step - 1 ? 'bg-[#009DE0] flex-[2]' : 'bg-[#D0DCE8]'
        }`} style={{ flex: i === step - 1 ? 2 : 1 }} />
      ))}
      <span className="text-xs font-semibold text-[#7A94B0] ml-1 whitespace-nowrap">{step}/{total}</span>
    </div>
  )
}

// ─── ScreenHeader ────────────────────────────────────────────────────────────
export function ScreenHeader({ title, subtitle, step, total, onBack }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={onBack}
          className="w-9 h-9 flex items-center justify-center rounded-md border border-[#D0DCE8] bg-white hover:bg-[#F5F8FC] transition-colors">
          <svg className="w-4 h-4 text-[#4A6380]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7"/></svg>
        </button>
        <StepProgress step={step} total={total} />
      </div>
      <div>
        <h1 className="text-2xl font-black text-[#1A2B4A] leading-tight">{title}</h1>
        {subtitle && <p className="text-sm text-[#4A6380] mt-1.5 leading-relaxed">{subtitle}</p>}
      </div>
    </div>
  )
}

// ─── GlassCard ───────────────────────────────────────────────────────────────
export function GlassCard({ selected, color = COLORS.navy, children, onClick, className = '', padding = 'p-5' }) {
  const borderColor = selected ? color : `${color}48`
  const borderWidth = selected ? 2 : 1.5
  return (
    <div
      onClick={onClick}
      style={{ borderColor, borderWidth, borderStyle: 'solid' }}
      className={`rounded-lg bg-white transition-all duration-200 cursor-pointer
        ${selected ? '' : 'hover:opacity-80'}
        ${padding} ${className}`}
    >
      {children}
    </div>
  )
}

// ─── AddOnCard ───────────────────────────────────────────────────────────────
export function AddOnCard({ title, subtitle, icon, color, isOn, onChange, onInfo, badge, isLocked, lockReason, children }) {
  const [showAlert, setShowAlert] = useState(false)

  return (
    <>
      <div className="relative">
        <div
          onClick={() => !isLocked && onChange(!isOn)}
          style={{
            borderColor: isOn && !isLocked ? color : `${color}48`,
            borderWidth: isOn && !isLocked ? 2 : 1.5,
            borderStyle: 'solid',
            opacity: isLocked ? 0.5 : 1,
          }}
          className={`rounded-lg bg-white p-4 transition-all duration-200 ${!isLocked ? 'cursor-pointer hover:opacity-90' : 'cursor-default'}`}
        >
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${color}18` }}>
              {icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-bold text-[#1A2B4A]">{title}</span>
                {badge && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${COLORS.gold}20`, color: COLORS.gold }}>
                    {badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#4A6380] mt-1 leading-relaxed">{subtitle}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {onInfo && (
                <button onClick={e => { e.stopPropagation(); onInfo() }}
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[#7A94B0] hover:text-[#003781]"
                  style={{ backgroundColor: '#F5F8FC' }}>
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                  </svg>
                </button>
              )}
              <Toggle isOn={isOn && !isLocked} color={color} />
            </div>
          </div>
          {children && isOn && !isLocked && (
            <div className="mt-3">{children}</div>
          )}
        </div>

        {/* Lock badge */}
        {isLocked && lockReason && (
          <button
            onClick={() => setShowAlert(true)}
            className="absolute top-2.5 left-2.5 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold z-10"
            style={{ backgroundColor: COLORS.navy }}
          >
            !
          </button>
        )}
      </div>

      {/* Alert Modal */}
      {showAlert && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setShowAlert(false)}>
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-base font-bold text-[#1A2B4A] mb-2">Teminat Seçilemiyor</h3>
            <p className="text-sm text-[#4A6380] leading-relaxed">{lockReason}</p>
            <button onClick={() => setShowAlert(false)}
              className="mt-4 w-full py-3 rounded-md bg-[#003781] text-white text-sm font-bold hover:bg-[#002a60] transition-colors">
              Tamam
            </button>
          </div>
        </div>
      )}
    </>
  )
}

// ─── Toggle ──────────────────────────────────────────────────────────────────
export function Toggle({ isOn, color = COLORS.navy }) {
  return (
    <div className={`w-12 h-6 rounded-full relative transition-colors duration-200 flex-shrink-0`}
      style={{ backgroundColor: isOn ? color : '#D0DCE8' }}>
      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200`}
        style={{ left: isOn ? '26px' : '2px' }} />
    </div>
  )
}

// ─── SegmentedControl ────────────────────────────────────────────────────────
export function SegmentedControl({ options, value, onChange, color = COLORS.navy }) {
  return (
    <div className="flex gap-2">
      {options.map(opt => (
        <button key={opt.value} onClick={() => onChange(opt.value)}
          className={`flex-1 py-3 px-4 rounded-md text-sm font-semibold border transition-all duration-150 ${
            value === opt.value ? 'text-white' : 'bg-white text-[#4A6380]'
          }`}
          style={value === opt.value
            ? { backgroundColor: color, borderColor: color }
            : { borderColor: '#D0DCE8' }}>
          {opt.label}
        </button>
      ))}
    </div>
  )
}

// ─── InfoBox ─────────────────────────────────────────────────────────────────
export function InfoBox({ icon, text, color = COLORS.gold }) {
  return (
    <div className="flex gap-3 p-4 rounded-lg" style={{ backgroundColor: `${color}14`, border: `1px solid ${color}40` }}>
      <span className="text-base flex-shrink-0" style={{ color }}>{icon}</span>
      <p className="text-xs text-[#4A6380] leading-relaxed">{text}</p>
    </div>
  )
}

// ─── PremiumMiniCard ─────────────────────────────────────────────────────────
export function PremiumMiniCard({ formatted, breakdown }) {
  return (
    <div className="bg-[#003781] p-5 text-white">
      <div className="text-center">
        <p className="text-xs font-bold tracking-widest opacity-70 uppercase">Tahmini Yıllık Prim</p>
        <p className="text-3xl font-black mt-1">{formatted}</p>
        {breakdown && <p className="text-xs opacity-60 mt-1">{breakdown}</p>}
      </div>
    </div>
  )
}

// ─── LimitPicker ─────────────────────────────────────────────────────────────
export function LimitPicker({ options, value, onChange, color }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {options.map(opt => (
        <button key={opt.id} onClick={() => onChange(opt.id)}
          className="flex-1 py-2 px-3 rounded text-xs font-bold border transition-all duration-150"
          style={value === opt.id
            ? { backgroundColor: color, borderColor: color, color: '#fff' }
            : { backgroundColor: '#fff', borderColor: `${color}50`, color: '#1A2B4A' }}>
          {opt.label}
        </button>
      ))}
    </div>
  )
}

// ─── SummaryRow ──────────────────────────────────────────────────────────────
export function SummaryRow({ label, value, color = COLORS.navy }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-[#F0F4F8] last:border-0">
      <span className="text-xs text-[#7A94B0] font-medium">{label}</span>
      <span className="text-xs font-bold text-[#1A2B4A]">{value}</span>
    </div>
  )
}

// ─── Animated Checkmark ──────────────────────────────────────────────────────
export function AnimatedCheckmark({ color = COLORS.blue }) {
  return (
    <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
      style={{ backgroundColor: `${color}18`, border: `3px solid ${color}` }}>
      <svg className="w-10 h-10" viewBox="0 0 52 52" fill="none">
        <path d="M14 26l8 8 16-16" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={48} strokeDashoffset={0}
          style={{ animation: 'draw-check 0.5s ease forwards' }} />
      </svg>
    </div>
  )
}
