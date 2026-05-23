import { useEffect, useState } from 'react'
import { ScreenHeader, NHButton, AddOnCard, PremiumMiniCard, LimitPicker, Toggle } from '../components/UI'
import { KritikLimitList, DestekleyiciLimitList, COLORS } from '../models'

export default function AddOnsView({ quote, onNext, onBack }) {
  const [appear, setAppear] = useState(false)
  useEffect(() => { const t = setTimeout(() => setAppear(true), 30); return () => clearTimeout(t) }, [])

  const telehealthGifted = quote.autoTelehealthGifted
  const telehealthGiftedLabel = telehealthGifted === 'plan8' ? '8+8 Paketi' : '3+3 Paketi'

  return (
    <div className={`min-h-screen bg-[#F5F8FC] transition-all duration-500 ${appear ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-lg mx-auto px-6 py-16 space-y-8">

        <ScreenHeader
          title="Ek Teminatlar"
          subtitle="Planınızı ihtiyaçlarınıza göre kişiselleştirin."
          step={4} total={4} onBack={onBack}
        />

        {/* VIP */}
        <section className="space-y-3">
          <SectionLabel icon="👑" text="VIP Deneyim" />
          <AddOnCard
            title="VIP Sağlık Paketi"
            subtitle="Suite oda, eve transfer, hava ambulansı ve daha fazlası"
            icon={<span className="text-xl">👑</span>}
            color={COLORS.gold}
            isOn={quote.hasVIP}
            onChange={v => quote.set({ hasVIP: v })}
            badge="Özel"
            isLocked={!quote.canSelectVIP}
            lockReason={quote.vipLockReason}
          />
        </section>

        {/* Destekleyici */}
        <section className="space-y-3">
          <SectionLabel icon="🦷" text="Destekleyici Sağlık" />
          <AddOnCard
            title="Destekleyici Sağlık Paketi"
            subtitle="Diş, göz ve kulak ile ilgili tedavi ve medikal cihazları kapsar"
            icon={<span className="text-xl">🦷</span>}
            color={COLORS.blue}
            isOn={quote.hasDestekleyici}
            onChange={v => quote.set({ hasDestekleyici: v })}
            isLocked={!quote.canSelectDestekleyici}
            lockReason={quote.destekleyiciLockReason}
          />
          {quote.hasDestekleyici && quote.canSelectDestekleyici && (
            <div className="space-y-2 pl-1">
              <p className="text-xs font-semibold text-[#7A94B0]">Yıllık Limit Seçin</p>
              <LimitPicker options={DestekleyiciLimitList} value={quote.destekleyiciLimit}
                onChange={id => quote.set({ destekleyiciLimit: id })} color={COLORS.blue} />
            </div>
          )}
        </section>

        {/* Mental */}
        <section className="space-y-3">
          <SectionLabel icon="🧠" text="Mental Sağlık" />
          <AddOnCard
            title="Mental Sağlık Paketi"
            subtitle="6 psikiyatri muayenesi ve reçeteli ilaçları teminat altına alır"
            icon={<span className="text-xl">🧠</span>}
            color={COLORS.navy}
            isOn={quote.hasMentalSaglik}
            onChange={v => quote.set({ hasMentalSaglik: v })}
            isLocked={!quote.canSelectMentalSaglik}
            lockReason={quote.mentalLockReason}
          />
        </section>

        {/* Kritik Hastalıklar */}
        <section className="space-y-3">
          <SectionLabel icon="❤️‍🩹" text="Kritik Hastalık Güvencesi" />
          <AddOnCard
            title="Kritik Hastalıklar"
            subtitle="Kanser, kalp krizi, felç gibi ağır hastalıklarda toplu nakit ödeme"
            icon={<span className="text-xl">❤️‍🩹</span>}
            color={COLORS.crimson}
            isOn={quote.hasKritikHastaliklar}
            onChange={v => quote.set({ hasKritikHastaliklar: v })}
          />
          {quote.hasKritikHastaliklar && (
            <div className="space-y-2 pl-1">
              <p className="text-xs font-semibold text-[#7A94B0]">Teminat Limiti</p>
              <LimitPicker
                options={KritikLimitList.filter(l => l.id !== 'k5M' || quote.ytProduct === 'oss')}
                value={quote.kritikLimit}
                onChange={id => quote.set({ kritikLimit: id })}
                color={COLORS.crimson}
              />
            </div>
          )}
        </section>

        {/* Dijital Sağlık */}
        <section className="space-y-3">
          <SectionLabel icon="💊" text="Dijital Sağlık" />

          {telehealthGifted ? (
            <div className="bg-white rounded-lg p-4 border-2"
              style={{ borderColor: COLORS.mint }}>
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 text-xl"
                  style={{ backgroundColor: `${COLORS.mint}18` }}>🎁</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#1A2B4A]">Dijital Sağlık (Hediye)</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: COLORS.mint }}>Hediye</span>
                  </div>
                  <p className="text-xs text-[#4A6380] mt-1">{telehealthGiftedLabel} — planınıza dahil</p>
                </div>
              </div>

              {quote.canUpgradeTelehealth && (
                <div className="mt-3 border-t border-[#F0F4F8] pt-3">
                  <div className="flex items-center justify-between"
                    onClick={() => quote.set({ hasTelehealth: !quote.hasTelehealth })}>
                    <div>
                      <p className="text-xs font-semibold text-[#1A2B4A]">8+8 Paketine Yükselt</p>
                      <p className="text-xs text-[#4A6380]">8 Uzman + 8 Diyetisyen/Psikolog</p>
                    </div>
                    <Toggle isOn={quote.hasTelehealth} color={COLORS.mint} />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <AddOnCard
              title="Dijital Sağlık"
              subtitle="Uzman doktor, diyetisyen ve psikolog erişimi"
              icon={<span className="text-xl">📱</span>}
              color={COLORS.mint}
              isOn={quote.hasTelehealth}
              onChange={v => quote.set({ hasTelehealth: v })}
            >
              {quote.hasTelehealth && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs font-semibold text-[#7A94B0]">Plan Seçin</p>
                  <LimitPicker
                    options={[
                      { id: 'plan3', label: '3+3 Paketi' },
                      { id: 'plan8', label: '8+8 Paketi' },
                    ]}
                    value={quote.telehealthPlan}
                    onChange={id => quote.set({ telehealthPlan: id })}
                    color={COLORS.mint}
                  />
                </div>
              )}
            </AddOnCard>
          )}
        </section>

        {/* Premium */}
        <PremiumMiniCard formatted={quote.totalPremiumFormatted} />

        <NHButton onClick={onNext} icon>Teklifimi Gör</NHButton>

        <div className="h-10" />
      </div>
    </div>
  )
}

function SectionLabel({ icon, text }) {
  return (
    <div className="flex items-center gap-2">
      <span>{icon}</span>
      <span className="text-xs font-bold text-[#7A94B0] uppercase tracking-wide">{text}</span>
    </div>
  )
}
