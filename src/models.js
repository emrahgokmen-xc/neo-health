// ─── Colors ───────────────────────────────────────────────────────────────────
export const COLORS = {
  navy:    '#003781',
  blue:    '#009DE0',
  yellow:  '#FFD100',
  gold:    '#E6A817',
  crimson: '#CC2200',
  mint:    '#00A878',
  bg:      '#F5F8FC',
  surface: '#FFFFFF',
  border:  '#D0DCE8',
  text:    '#1A2B4A',
  sub:     '#4A6380',
  tert:    '#7A94B0',
}

// ─── OSSNetwork ───────────────────────────────────────────────────────────────
export const OSSNetwork = {
  sari:   { id: 'sari',   label: 'Sarı',   color: '#E6A817', nwMult: 1.0 },
  beyaz:  { id: 'beyaz',  label: 'Beyaz',  color: '#009DE0', nwMult: 1.35 },
  yesil:  { id: 'yesil',  label: 'Yeşil',  color: '#00A878', nwMult: 0.75 },
  mavi:   { id: 'mavi',   label: 'Mavi',   color: '#009DE0', nwMult: 0.85 },
}
export const OSSNetworkList = [OSSNetwork.sari, OSSNetwork.beyaz]
export const ATOSSNetworkList = [OSSNetwork.yesil, OSSNetwork.mavi, OSSNetwork.sari, OSSNetwork.beyaz]

// ─── TSSNetwork ───────────────────────────────────────────────────────────────
export const TSSNetwork = {
  turuncu: { id: 'turuncu', label: 'Turuncu', color: '#E05A00', nwMult: 1.0 },
  lacivert: { id: 'lacivert', label: 'Lacivert', color: '#003781', nwMult: 1.25 },
}
export const TSSNetworkList = [TSSNetwork.turuncu, TSSNetwork.lacivert]

// ─── ProductType ──────────────────────────────────────────────────────────────
export const ProductType = {
  oss:   { id: 'oss',   label: 'Kapsamlı (ÖSS)',  summaryName: 'Kapsamlı (ÖSS)',  icon: 'shield', color: COLORS.blue },
  tss:   { id: 'tss',   label: 'Tamamlayıcı (TSS)', summaryName: 'Tamamlayıcı (TSS)', icon: 'shield-half', color: '#E05A00' },
  karma: { id: 'karma', label: 'Karma',            summaryName: 'Karma',           icon: 'arrows-rotate', color: COLORS.mint },
}

// ─── CoverageTier ─────────────────────────────────────────────────────────────
export const CoverageTier = {
  muafiyetliYT: {
    id: 'muafiyetliYT', label: 'Eşik Limitli YT', shortLabel: 'Eşik Limitli',
    hasAT: false, badge: 'Ekonomik',
    desc: 'Eşik limiti aşan yatarak tedavi masraflarınız karşılanır.',
    bullets: ['Sadece yatarak tedavi', 'Eşik limit sonrası tam koruma', 'En uygun fiyatlı seçenek'],
    borderColor: '#009DE0',
  },
  limitsizYT: {
    id: 'limitsizYT', label: 'Limitsiz YT', shortLabel: 'Limitsiz YT',
    hasAT: false, badge: null,
    desc: 'Sınır olmaksızın yatarak tedavi güvencesi.',
    bullets: ['Limitsiz yatarak tedavi', 'Özel hastane konforu', 'Ayakta tedavi yok'],
    borderColor: '#009DE0',
  },
  limitsizYT4AT: {
    id: 'limitsizYT4AT', label: 'Limitsiz YT + 4 AT', shortLabel: 'YT + 4 AT',
    hasAT: true, badge: 'Popüler',
    desc: 'Limitsiz yatarak ve yılda 4 ayakta tedavi ziyareti.',
    bullets: ['Limitsiz yatarak tedavi', 'Yılda 4 ayakta muayene', 'Temel ayakta güvence'],
    borderColor: '#0060A8',
  },
  limitsizYT10AT: {
    id: 'limitsizYT10AT', label: 'Limitsiz YT + 10 AT', shortLabel: 'YT + 10 AT',
    hasAT: true, badge: 'Önerilen',
    desc: 'Yatarak ve geniş ayakta tedavi kapsamı.',
    bullets: ['Limitsiz yatarak tedavi', 'Yılda 10 ayakta muayene', 'Kapsamlı günlük güvence'],
    borderColor: '#0060A8',
  },
  limitsizAll: {
    id: 'limitsizAll', label: 'Limitsiz YT + Limitsiz AT', shortLabel: 'Tam Limitsiz',
    hasAT: true, badge: 'Premium',
    desc: 'Her alanda limitsiz koruma — en kapsamlı plan.',
    bullets: ['Limitsiz yatarak tedavi', 'Limitsiz ayakta tedavi', 'Maksimum güvence'],
    borderColor: '#003781',
  },
}
export const CoverageTierList = [
  CoverageTier.muafiyetliYT,
  CoverageTier.limitsizYT,
  CoverageTier.limitsizYT4AT,
  CoverageTier.limitsizYT10AT,
  CoverageTier.limitsizAll,
]

// ─── KritikLimit ──────────────────────────────────────────────────────────────
export const KritikLimit = {
  k500:  { id: 'k500',  label: '500.000 ₺' },
  k1M:   { id: 'k1M',   label: '1.000.000 ₺' },
  k2M:   { id: 'k2M',   label: '2.000.000 ₺' },
  k5M:   { id: 'k5M',   label: '5.000.000 ₺' },
}
export const KritikLimitList = [KritikLimit.k500, KritikLimit.k1M, KritikLimit.k2M, KritikLimit.k5M]

// ─── DestekleyiciLimit ────────────────────────────────────────────────────────
export const DestekleyiciLimit = {
  l25K:  { id: 'l25K',  label: '25.000 ₺' },
  l50K:  { id: 'l50K',  label: '50.000 ₺' },
  l75K:  { id: 'l75K',  label: '75.000 ₺' },
  l100K: { id: 'l100K', label: '100.000 ₺' },
}
export const DestekleyiciLimitList = [DestekleyiciLimit.l25K, DestekleyiciLimit.l50K, DestekleyiciLimit.l75K, DestekleyiciLimit.l100K]

// ─── TelehealthPlan ───────────────────────────────────────────────────────────
export const TelehealthPlan = {
  plan3: { id: 'plan3', label: '3+3 Paketi', detail: '3 Uzman Doktor + 3 Diyetisyen/Psikolog' },
  plan8: { id: 'plan8', label: '8+8 Paketi', detail: '8 Uzman Doktor + 8 Diyetisyen/Psikolog' },
}

// ─── YurtdisiLimit ────────────────────────────────────────────────────────────
export const YurtdisiLimit = {
  usd10K:  { id: 'usd10K',  label: '10.000 USD' },
  usd20K:  { id: 'usd20K',  label: '20.000 USD' },
  usd100K: { id: 'usd100K', label: '100.000 USD' },
  usd200K: { id: 'usd200K', label: '200.000 USD' },
}

// ─── Reference number ────────────────────────────────────────────────────────
export function generateRef() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth()+1).padStart(2,'0')
  const day = String(d.getDate()).padStart(2,'0')
  const r = Math.floor(1000 + Math.random() * 9000)
  return `NH-${y}${m}${day}-${r}`
}
