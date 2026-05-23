import { useEffect, useState, useRef } from 'react'
import { NHButton, AnimatedCheckmark, SummaryRow } from '../components/UI'
import { COLORS, CoverageTier, OSSNetwork, TSSNetwork, ProductType, YurtdisiLimit, KritikLimit, DestekleyiciLimit } from '../models'

export default function SummaryView({ quote, onBack, onRestart }) {
  const [appear, setAppear] = useState(false)
  const [cardAppear, setCardAppear] = useState(false)
  const [btnAppear, setBtnAppear] = useState(false)
  const printRef = useRef()

  useEffect(() => {
    const t1 = setTimeout(() => setAppear(true), 50)
    const t2 = setTimeout(() => setCardAppear(true), 250)
    const t3 = setTimeout(() => setBtnAppear(true), 420)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  const ytNWColor = quote.ytProduct === 'oss' ? (OSSNetwork[quote.ytOSSNetwork]?.color ?? COLORS.navy) : (TSSNetwork[quote.ytTSSNetwork]?.color ?? COLORS.navy)
  const atNWColor = quote.atProduct === 'oss' ? (OSSNetwork[quote.ytOSSNetwork]?.color ?? COLORS.navy)
    : quote.atProduct === 'tss' ? (TSSNetwork[quote.ytTSSNetwork]?.color ?? COLORS.navy) : COLORS.mint

  const hasAddOn = quote.hasVIP || quote.hasDestekleyici || quote.hasMentalSaglik || quote.hasKritikHastaliklar || quote.hasTelehealth || quote.autoTelehealthGifted
  const addOnColor = COLORS.blue

  const handlePDF = async () => {
    const { default: html2canvas } = await import('html2canvas')
    const { jsPDF } = await import('jspdf')
    const canvas = await html2canvas(printRef.current, { scale: 2, useCORS: true })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
    const pdfW = pdf.internal.pageSize.getWidth()
    const pdfH = (canvas.height * pdfW) / canvas.width
    pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH)
    pdf.save(`NeoHealth_Teklif_${quote.referenceNumber}.pdf`)
  }

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      <div className="max-w-lg mx-auto px-6 py-16 space-y-6">

        {/* Header */}
        <div className={`text-center space-y-4 transition-all duration-600 ${appear ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <AnimatedCheckmark color={COLORS.blue} />
          <div>
            <h1 className="text-3xl font-black" style={{
              background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.blue})`,
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
            }}>Teklifiniz Hazır!</h1>
            <p className="text-xs text-[#7A94B0] mt-1.5 font-medium">Ref: {quote.referenceNumber}</p>
          </div>
        </div>

        {/* Summary Card */}
        <div ref={printRef}
          className={`bg-white border border-[#D0DCE8] rounded-lg overflow-hidden transition-all duration-600 ${cardAppear ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>

          {/* Card header */}
          <div className="flex items-center gap-4 p-5 border-b border-[#D0DCE8]">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.blue})` }}>
              <span className="text-white text-2xl font-black">N</span>
            </div>
            <div>
              <p className="text-base font-bold text-[#1A2B4A]">Neo Health Sağlık Sigortası</p>
              <p className="text-sm text-[#4A6380] mt-0.5">{quote.fullName}</p>
            </div>
          </div>

          {/* Personal Info */}
          <SummarySection title="Sigortalı Bilgileri" icon="👤" color={COLORS.navy}>
            <SummaryRow label="Ad Soyad" value={quote.fullName} />
            <SummaryRow label="Cinsiyet" value={quote.gender === 'female' ? 'Kadın' : 'Erkek'} />
            <SummaryRow label="Doğum Tarihi" value={new Date(quote.birthDate).toLocaleDateString('tr-TR', { day:'numeric', month:'long', year:'numeric' })} />
            <SummaryRow label="Yaş" value={`${quote.age} yaş`} />
          </SummarySection>

          <Divider />

          {/* YT */}
          <SummarySection title="Yatarak Tedavi (YT)" icon="🏥" color={ytNWColor}>
            <SummaryRow label="Plan Türü" value={ProductType[quote.ytProduct]?.summaryName ?? ''} />
            <SummaryRow label="Hastane Ağı" value={quote.ytNetworkDisplayName} />
            <SummaryRow label="Kapsam" value={
              quote.coverageTier === 'muafiyetliYT' ? `Eşik Limitli` : 'Limitsiz'
            } />
          </SummarySection>

          {/* AT */}
          {quote.hasAT && (
            <>
              <Divider />
              <SummarySection title="Ayakta Tedavi (AT)" icon="🩺" color={atNWColor}>
                <SummaryRow label="Plan Türü" value={ProductType[quote.atProduct]?.summaryName ?? ''} />
                <SummaryRow label="Hastane Ağı" value={quote.atNetworkDisplayName} />
                <SummaryRow label="Kapsam" value={quote.atKapsamSummaryText} />
              </SummarySection>
            </>
          )}

          {/* Yurtdışı */}
          {quote.hasYurtdisi && (
            <>
              <Divider />
              <SummarySection title="Yurtdışı Teminatı" icon="🌍" color={ytNWColor}>
                <SummaryRow label="Limit" value={YurtdisiLimit[quote.yurtdisiLimit]?.label ?? ''} />
                {quote.hasAT && <SummaryRow label="Ayakta Tedavi" value="Aynı Limitle Dahil" />}
              </SummarySection>
            </>
          )}

          {/* Maternity */}
          {quote.hasMaternity && (
            <>
              <Divider />
              <SummarySection title="Doğum ve Gebelik" icon="🤱" color={ytNWColor}>
                <SummaryRow label="Hastane Ağı" value={quote.ytNetworkDisplayName} />
                <SummaryRow label="Doğum Masrafları" value="Limitsiz" />
                {quote.hasAT && (
                  <SummaryRow label="Gebelik Rutin Kontroller"
                    value={quote.coverageTier === 'limitsizAll' ? 'Limitsiz' : '10 Adet'} />
                )}
              </SummarySection>
            </>
          )}

          {/* Add-ons */}
          {hasAddOn && (
            <>
              <Divider />
              <SummarySection title="Ek Teminatlar" icon="✨" color={addOnColor}>
                {quote.hasVIP && <SummaryRow label="VIP Sağlık" value="Dahil" />}
                {quote.hasDestekleyici && <SummaryRow label="Destekleyici Sağlık" value={DestekleyiciLimit[quote.destekleyiciLimit]?.label ?? ''} />}
                {quote.hasMentalSaglik && <SummaryRow label="Mental Sağlık" value="6 Muayene" />}
                {quote.hasKritikHastaliklar && <SummaryRow label="Kritik Hastalıklar" value={KritikLimit[quote.kritikLimit]?.label ?? ''} />}
                {quote.autoTelehealthGifted
                  ? <SummaryRow label="Dijital Sağlık (Hediye)" value={quote.autoTelehealthGifted === 'plan8' ? '8+8 Paketi' : '3+3 Paketi'} />
                  : quote.hasTelehealth && <SummaryRow label="Dijital Sağlık" value={quote.telehealthPlan === 'plan8' ? '8+8 Paketi' : '3+3 Paketi'} />
                }
              </SummarySection>
            </>
          )}

          {/* Disclaimer */}
          <p className="text-xs text-[#7A94B0] text-center px-5 py-4 border-t border-[#F0F4F8]">
            Bu teklif bilgi amaçlıdır. Kesin prim için yetkili danışmanınıza başvurunuz.
          </p>
        </div>

        {/* Premium card */}
        <div className={`bg-[#003781] p-6 text-white text-center transition-all duration-500 ${btnAppear ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="text-xs font-bold tracking-widest opacity-70 uppercase">Tahmini Yıllık Prim</p>
          <p className="text-4xl font-black mt-1">{quote.totalPremiumFormatted}</p>
          <p className="text-xs opacity-60 mt-2">Bu prim tahminidir. Kesin prim için danışmanınızla iletişime geçin.</p>
        </div>

        {/* Actions */}
        <div className={`space-y-3 transition-all duration-500 ${btnAppear ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button onClick={handlePDF}
            className="flex items-center justify-center gap-3 w-full py-4 rounded-md bg-[#003781] text-white text-base font-bold hover:bg-[#002a60] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            PDF Olarak Kaydet
          </button>

          <button onClick={onRestart}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-md bg-[#EDF2FA] text-[#4A6380] text-sm font-semibold border border-[#D0DCE8] hover:bg-[#e0e8f4] transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
            </svg>
            Yeni Teklif Oluştur
          </button>

          <button onClick={onBack} className="w-full py-3 text-sm text-[#7A94B0] hover:text-[#4A6380] transition-colors">
            ← Geri Dön
          </button>
        </div>

        <div className="h-10" />
      </div>
    </div>
  )
}

function SummarySection({ title, icon, color, children }) {
  return (
    <div className="px-5 py-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm">{icon}</span>
        <span className="text-xs font-bold uppercase tracking-wide" style={{ color }}>{title}</span>
      </div>
      {children}
    </div>
  )
}

function Divider() {
  return <div className="h-px bg-[#F0F4F8] mx-5" />
}
