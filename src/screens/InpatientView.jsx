import { useEffect, useState } from 'react'
import { ScreenHeader, NHButton, GlassCard, AddOnCard, PremiumMiniCard, LimitPicker } from '../components/UI'
import {
  OSSNetworkList, ATOSSNetworkList, TSSNetworkList, ProductType,
  YurtdisiLimit, COLORS
} from '../models'

function NetworkCard({ network, isSelected, onTap }) {
  return (
    <button onClick={onTap} className="flex-1 text-left">
      <div className="bg-white rounded-lg p-4 transition-all duration-200"
        style={{
          border: `${isSelected ? 2 : 1.5}px solid ${isSelected ? network.color : network.color + '56'}`,
        }}>
        <div className="flex items-center justify-between">
          <div>
            <div className="w-3 h-3 rounded-full mb-2" style={{ backgroundColor: network.color }} />
            <p className="text-sm font-bold text-[#1A2B4A]">{network.label}</p>
          </div>
          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
            style={{ borderColor: isSelected ? network.color : '#D0DCE8',
                     backgroundColor: isSelected ? network.color : 'transparent' }}>
            {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
          </div>
        </div>
      </div>
    </button>
  )
}

function ProductPill({ product, isSelected, onTap }) {
  const p = ProductType[product]
  return (
    <button onClick={onTap}
      className="flex-1 py-3 px-3 rounded-md text-xs font-semibold border transition-all duration-150 text-center"
      style={isSelected
        ? { backgroundColor: p.color, borderColor: p.color, color: '#fff' }
        : { backgroundColor: '#fff', borderColor: `${p.color}50`, color: '#1A2B4A' }}>
      {p.label}
    </button>
  )
}

export default function InpatientView({ quote, onNext, onBack }) {
  const [appear, setAppear] = useState(false)
  const [infoItem, setInfoItem] = useState(null)
  useEffect(() => { const t = setTimeout(() => setAppear(true), 30); return () => clearTimeout(t) }, [])

  const yurtdisiLimits = quote.availableYurtdisiLimits.map(id => YurtdisiLimit[id]).filter(Boolean)

  return (
    <div className={`min-h-screen bg-[#F5F8FC] transition-all duration-500 ${appear ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-lg mx-auto px-6 py-16 space-y-7">

        <ScreenHeader
          title="Hastane Ağı ve Teminat Seçimi"
          subtitle="Yatarak tedavi planı ve ağınızı seçin. Ek teminatlar aşağıda yer alıyor."
          step={3} total={4} onBack={onBack}
        />

        {/* YT Product */}
        <div className="space-y-3">
          <label className="text-xs font-semibold text-[#7A94B0] uppercase tracking-wide">Yatarak Tedavi (YT) Planı</label>
          <div className="flex gap-2">
            {['oss', 'tss'].map(p => (
              <ProductPill key={p} product={p} isSelected={quote.ytProduct === p}
                onTap={() => quote.ytProductChanged(p)} />
            ))}
          </div>
        </div>

        {/* YT Network */}
        <div className="space-y-3">
          <label className="text-xs font-semibold text-[#7A94B0] uppercase tracking-wide">
            {quote.ytProduct === 'oss' ? 'ÖSS Hastane Ağı' : 'TSS Hastane Ağı'}
          </label>
          <div className="flex gap-2">
            {(quote.ytProduct === 'oss' ? OSSNetworkList : TSSNetworkList).map(nw => (
              <NetworkCard key={nw.id} network={nw}
                isSelected={quote.ytProduct === 'oss' ? quote.ytOSSNetwork === nw.id : quote.ytTSSNetwork === nw.id}
                onTap={() => {
                  if (quote.ytProduct === 'oss') { quote.ytNetworkChanged(nw.id) }
                  else { quote.set({ ytTSSNetwork: nw.id, atTSSNetwork: nw.id }) }
                }}
              />
            ))}
          </div>

          {/* Deductible note */}
          {quote.coverageTier === 'muafiyetliYT' && quote.ytProduct === 'oss' && (
            <div className="text-xs text-[#4A6380] bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              Eşik limit: <strong>{quote.ossNW?.label === 'Sarı' ? '50.000 ₺' : '100.000 ₺'}</strong> — bu tutarın üzerindeki masraflar karşılanır.
            </div>
          )}
        </div>

        {/* AT section */}
        {quote.hasAT && (
          <div className="space-y-4">
            <div className="border-t border-[#D0DCE8] pt-4">
              <label className="text-xs font-semibold text-[#7A94B0] uppercase tracking-wide">Ayakta Tedavi (AT) Planı</label>
            </div>

            {quote.ytProduct === 'oss' && (
              <div className="flex gap-2">
                {['oss', 'tss', 'karma'].map(p => (
                  <ProductPill key={p} product={p} isSelected={quote.atProduct === p}
                    onTap={() => quote.atProductChanged(p)} />
                ))}
              </div>
            )}

            {quote.atProduct !== 'karma' && (
              <div>
                <label className="text-xs font-semibold text-[#7A94B0] mb-2 block">
                  {quote.atProduct === 'oss' ? 'ÖSS AT Ağı (YT ile aynı)' : 'TSS AT Ağı (YT ile aynı)'}
                </label>
                {quote.atProduct === 'oss' ? (
                  <div className="flex gap-2">
                    {ATOSSNetworkList.map(nw => (
                      <NetworkCard key={nw.id} network={nw}
                        isSelected={quote.atOSSNetwork === nw.id}
                        onTap={() => {}} />
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-[#4A6380] bg-[#F5F8FC] border border-[#D0DCE8] rounded-lg p-3">
                    TSS AT ağı, YT ağınızla aynıdır: <strong>{TSSNetworkList.find(n => n.id === quote.ytTSSNetwork)?.label}</strong>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Yurtdışı section */}
        <div className="space-y-3 border-t border-[#D0DCE8] pt-5">
          <label className="text-xs font-semibold text-[#7A94B0] flex items-center gap-1.5 uppercase tracking-wide">
            🌍 Yurtdışı Teminatı
          </label>

          <AddOnCard
            title="Yurtdışı Acil Tedavi"
            subtitle="Yurt dışında acil tedavi masraflarınız için güvence"
            icon={<span className="text-xl">✈️</span>}
            color={quote.canSelectYurtdisi ? (quote.ossNW?.color ?? COLORS.navy) : COLORS.navy}
            isOn={quote.hasYurtdisi}
            onChange={v => quote.set({ hasYurtdisi: v })}
            isLocked={!quote.canSelectYurtdisi}
            lockReason={quote.yurtdisiLockReason}
          />

          {quote.hasYurtdisi && quote.canSelectYurtdisi && yurtdisiLimits.length > 0 && (
            <div className="space-y-2 pl-1">
              <p className="text-xs font-semibold text-[#7A94B0]">Limit Seçin</p>
              <LimitPicker
                options={yurtdisiLimits}
                value={quote.yurtdisiLimit}
                onChange={id => quote.set({ yurtdisiLimit: id })}
                color={quote.ossNW?.color ?? COLORS.navy}
              />
              {quote.hasAT && (
                <p className="text-xs text-[#7A94B0] italic">
                  * Yurtdışında ayakta tedavilerde aynı limitlerle teminat altındadır.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Maternity */}
        {quote.canSelectMaternity && (
          <div className="space-y-3 border-t border-[#D0DCE8] pt-5">
            <label className="text-xs font-semibold text-[#7A94B0] flex items-center gap-1.5 uppercase tracking-wide">
              👶 Aile Planlaması
            </label>

            <AddOnCard
              title="Doğum Teminatı"
              subtitle={quote.hasAT
                ? 'Doğum masrafları ve gebelik rutin kontrolleriniz için güvence'
                : 'Doğum masraflarınıza ve komplikasyon riskine güvence'}
              icon={<span className="text-xl">🤱</span>}
              color={quote.ytProduct === 'oss' ? (quote.ossNW?.color ?? COLORS.navy) : (quote.tssNW?.color ?? COLORS.navy)}
              isOn={quote.hasMaternity}
              onChange={v => quote.set({ hasMaternity: v })}
              isLocked={quote.gender === 'male'}
              lockReason="Erkek sigortalılarda doğum teminatı seçilemez."
            />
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
