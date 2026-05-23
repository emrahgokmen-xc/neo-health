import { useEffect, useState } from 'react'
import { ScreenHeader, NHButton, PremiumMiniCard } from '../components/UI'
import { CoverageTierList, COLORS } from '../models'

function TierCard({ tier, isSelected, onTap }) {
  const borderColor = isSelected ? tier.borderColor : `${tier.borderColor}48`
  const borderWidth = isSelected ? 2 : 1.5

  return (
    <button onClick={onTap} className="w-full text-left">
      <div className="bg-white rounded-lg p-4 transition-all duration-200"
        style={{ border: `${borderWidth}px solid ${borderColor}` }}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-bold text-[#1A2B4A]">{tier.label}</span>
              {tier.badge && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: tier.borderColor }}>
                  {tier.badge}
                </span>
              )}
            </div>
            <p className="text-xs text-[#4A6380] mt-1 leading-relaxed">{tier.desc}</p>
          </div>
          {/* Radio */}
          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ borderColor: isSelected ? tier.borderColor : '#D0DCE8',
                     backgroundColor: isSelected ? tier.borderColor : 'transparent' }}>
            {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
          </div>
        </div>

        {/* Bullets (when selected) */}
        {isSelected && (
          <div className="mt-3 space-y-1.5">
            {tier.bullets.map((b, i) => (
              <div key={i} className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"
                  style={{ color: tier.borderColor }}>
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                <span className="text-xs text-[#4A6380]">{b}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </button>
  )
}

export default function CoverageView({ quote, onNext, onBack }) {
  const [appear, setAppear] = useState(false)
  useEffect(() => { const t = setTimeout(() => setAppear(true), 30); return () => clearTimeout(t) }, [])

  return (
    <div className={`min-h-screen bg-[#F5F8FC] transition-all duration-500 ${appear ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-lg mx-auto px-6 py-16 space-y-7">

        <ScreenHeader
          title="Temel Kapsam Seçenekleriyle Başlayalım"
          subtitle="Yatarak ve ayakta tedavi kapsamınızı seçin. Hastane ağlarını sonraki adımda belirleyeceksiniz."
          step={2} total={4} onBack={onBack}
        />

        {/* Tier cards */}
        <div className="space-y-3">
          <label className="text-xs font-semibold text-[#7A94B0] flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            Kapsam Seviyesi
          </label>

          {CoverageTierList.map(tier => (
            <TierCard key={tier.id} tier={tier}
              isSelected={quote.coverageTier === tier.id}
              onTap={() => {
                quote.coverageTierChanged(tier.id)
                if (!tier.hasAT) quote.set({ hasMaternity: false })
                if (tier.id === 'muafiyetliYT') quote.set({ ytProduct: 'oss' })
              }}
            />
          ))}
        </div>

        {/* Muafiyet note */}
        {quote.coverageTier === 'muafiyetliYT' && (
          <div className="flex gap-3 p-4 rounded-lg bg-yellow-50 border border-yellow-200">
            <span className="text-yellow-600 flex-shrink-0">ℹ️</span>
            <p className="text-xs text-[#4A6380] leading-relaxed">
              Eşik limitli plan yalnızca Kapsamlı (ÖSS) ile seçilebilir. Hastane ağı seçiminde eşik limit tutarı gösterilecektir.
            </p>
          </div>
        )}

        {/* Premium */}
        <PremiumMiniCard formatted={quote.totalPremiumFormatted} />

        <NHButton onClick={onNext} icon>Devam Et</NHButton>

        <div className="h-10" />
      </div>
    </div>
  )
}
