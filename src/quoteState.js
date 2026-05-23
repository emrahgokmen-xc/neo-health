import { useState, useCallback } from 'react'
import {
  ProductType, OSSNetwork, TSSNetwork, CoverageTier,
  KritikLimit, DestekleyiciLimit, TelehealthPlan, YurtdisiLimit,
  generateRef
} from './models'

export function useQuoteState() {
  const [state, setState] = useState({
    firstName: '',
    lastName: '',
    gender: 'female',
    birthDate: (() => { const d = new Date(); d.setFullYear(d.getFullYear()-35); return d })(),
    ytProduct: 'oss',
    ytOSSNetwork: 'sari',
    ytTSSNetwork: 'turuncu',
    coverageTier: 'limitsizYT10AT',
    atProduct: 'karma',
    atOSSNetwork: 'yesil',
    atTSSNetwork: 'turuncu',
    hasVIP: false,
    hasKritikHastaliklar: false,
    kritikLimit: 'k500',
    hasTelehealth: false,
    telehealthPlan: 'plan3',
    hasMaternity: false,
    hasMentalSaglik: false,
    hasDestekleyici: false,
    destekleyiciLimit: 'l50K',
    hasMaximumKatilim: false,
    hasYurtdisi: false,
    yurtdisiLimit: 'usd10K',
    referenceNumber: generateRef(),
  })

  const set = useCallback((patch) => setState(s => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) })), [])

  // ─── Computed ────────────────────────────────────────────────────────────────
  const tier       = CoverageTier[state.coverageTier]
  const hasAT      = tier?.hasAT ?? false
  const ossNW      = OSSNetwork[state.ytOSSNetwork]
  const tssNW      = TSSNetwork[state.ytTSSNetwork]
  const atOSSNW    = OSSNetwork[state.atOSSNetwork]

  const age = (() => {
    const today = new Date(), bd = new Date(state.birthDate)
    let a = today.getFullYear() - bd.getFullYear()
    const m = today.getMonth() - bd.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < bd.getDate())) a--
    return a
  })()

  const fullName = `${state.firstName} ${state.lastName}`.trim()

  const canSelectVIP = state.ytProduct === 'oss'
    && state.coverageTier !== 'muafiyetliYT'
    && (state.ytOSSNetwork === 'sari' || state.ytOSSNetwork === 'beyaz')

  const canSelectMentalSaglik  = state.ytProduct === 'oss' && hasAT && state.atProduct === 'oss'
  const canSelectDestekleyici  = state.ytProduct === 'oss' && hasAT && state.atProduct === 'oss'
  const canSelectMaximumKatilim = state.coverageTier === 'limitsizAll' && state.ytOSSNetwork === 'beyaz' && state.atProduct === 'oss'
  const canSelectMaternity = state.coverageTier !== 'muafiyetliYT' && !(state.ytProduct === 'tss' && !hasAT)

  const canSelectYurtdisi = state.ytProduct === 'oss'
    && (state.ytOSSNetwork === 'sari' || state.ytOSSNetwork === 'beyaz')
    && !(hasAT && state.atProduct === 'karma')

  const yurtdisiLockReason = !canSelectYurtdisi
    ? (hasAT && state.atProduct === 'karma'
        ? 'Ayakta tedavide Karma ağ seçiliyken yurtdışı teminatı eklenemez.'
        : 'Yurtdışı teminatı yalnızca ÖSS Sarı veya Beyaz ağ seçeneklerinde kullanılabilir.')
    : null

  const availableYurtdisiLimits = state.ytOSSNetwork === 'sari'
    ? ['usd10K', 'usd100K']
    : state.ytOSSNetwork === 'beyaz'
      ? ['usd20K', 'usd200K']
      : []

  const vipLockReason = !canSelectVIP
    ? (state.ytProduct !== 'oss' ? 'VIP Sağlık Paketi yalnızca ÖSS YT planlarında kullanılabilir.'
        : state.coverageTier === 'muafiyetliYT' ? 'VIP Sağlık Paketi eşik limitli planda seçilememektedir.'
        : 'VIP Sağlık Paketi yalnızca ÖSS Sarı veya Beyaz networklerde kullanılabilir.')
    : null

  const mentalLockReason = !canSelectMentalSaglik
    ? 'Yalnızca ÖSS YT + ÖSS AT içeren planlarda seçilebilir.' : null
  const destekleyiciLockReason = !canSelectDestekleyici
    ? 'Yalnızca ÖSS YT + ÖSS AT içeren planlarda seçilebilir.' : null

  // Telehealth gift logic
  const telehealthGiftedBase = (() => {
    if (state.coverageTier === 'muafiyetliYT') return null
    if (state.ytProduct === 'tss' && !hasAT) return null
    if (state.ytProduct === 'oss' && hasAT && state.atProduct === 'oss') return 'plan8'
    return 'plan3'
  })()
  const canUpgradeTelehealth = telehealthGiftedBase === 'plan3'
  const autoTelehealthGifted = telehealthGiftedBase
    ? (canUpgradeTelehealth ? state.telehealthPlan : telehealthGiftedBase)
    : null

  // ─── Premium ─────────────────────────────────────────────────────────────────
  const ytAgeMultiplier = age < 30 ? 0.8 : age < 40 ? 1.0 : age < 50 ? 1.5 : 2.5
  const atAgeMultiplier = age < 30 ? 0.9 : age < 40 ? 1.0 : age < 50 ? 1.3 : 1.75
  const ytNWMult = state.ytProduct === 'oss' ? (ossNW?.nwMult ?? 1) : (tssNW?.nwMult ?? 1)
  const atNWMult = state.atProduct === 'oss' ? (ossNW?.nwMult ?? 1)
    : state.atProduct === 'tss' ? (tssNW?.nwMult ?? 1) : 1.35
  const genderMult = state.gender === 'male'
    ? (age < 40 ? 0.8 : age < 50 ? 1.0 : 1.25) : 1.0
  const maternityMult = state.hasMaternity && state.gender === 'female'
    ? (age < 30 ? 1.5 : age < 40 ? 1.3 : age < 50 ? 1.1 : 1.02) : 1.0

  const ytBase = state.ytProduct === 'oss'
    ? (state.coverageTier === 'muafiyetliYT' ? 10000 : 18000) : 6000
  const ytPrim = ytBase * ytAgeMultiplier * ytNWMult * genderMult * maternityMult

  let atPrim = 0
  if (hasAT) {
    let atBase = 0
    if (state.atProduct === 'oss') {
      atBase = state.hasMaximumKatilim ? 36000/0.7 : 36000
      if (state.coverageTier === 'limitsizYT4AT') atBase *= 0.45
      else if (state.coverageTier === 'limitsizYT10AT') atBase *= 0.7
    } else if (state.atProduct === 'tss') { atBase = 12000 }
    else { atBase = 18000 }
    atPrim = atBase * atAgeMultiplier * atNWMult
  }

  const addOnPrim = (state.hasVIP ? 8000 : 0)
    + (state.hasKritikHastaliklar ? ({k500:2000,k1M:3500,k2M:5000,k5M:9000}[state.kritikLimit] ?? 2000) : 0)
    + (state.hasMentalSaglik ? 2500 : 0)
    + (state.hasDestekleyici ? ({l25K:3000,l50K:5000,l75K:7000,l100K:9000}[state.destekleyiciLimit] ?? 3000) : 0)
    + (state.hasYurtdisi ? ({usd10K:2000,usd20K:3000,usd100K:5000,usd200K:8000}[state.yurtdisiLimit] ?? 2000) : 0)
    + (state.hasTelehealth && !autoTelehealthGifted ? ({plan3:1500,plan8:3000}[state.telehealthPlan] ?? 0) : 0)
    + (canUpgradeTelehealth && state.hasTelehealth && state.telehealthPlan === 'plan8' ? 1500 : 0)

  const totalPremium = ytPrim + atPrim + addOnPrim

  const totalPremiumFormatted = new Intl.NumberFormat('tr-TR', {
    style: 'currency', currency: 'TRY', maximumFractionDigits: 0
  }).format(Math.round(totalPremium))

  // ─── AT summary ──────────────────────────────────────────────────────────────
  const atKapsamSummaryText = (() => {
    if (!hasAT) return ''
    if (state.coverageTier === 'limitsizAll') return 'Limitsiz'
    if (state.coverageTier === 'limitsizYT10AT') return '10 Ziyaret'
    if (state.coverageTier === 'limitsizYT4AT') return '4 Ziyaret'
    return ''
  })()

  const ytNetworkDisplayName = state.ytProduct === 'oss'
    ? (ossNW?.label ?? '') : (tssNW?.label ?? '')
  const atNetworkDisplayName = state.atProduct === 'oss'
    ? (ossNW?.label ?? '') : state.atProduct === 'tss'
      ? (tssNW?.label ?? '') : 'Karma'

  // ─── Handlers ────────────────────────────────────────────────────────────────
  const ytProductChanged = useCallback((newProduct) => {
    set(s => {
      const patch = { ytProduct: newProduct }
      if (newProduct === 'tss') {
        patch.atProduct = 'tss'
        patch.atTSSNetwork = s.ytTSSNetwork
        if (s.coverageTier === 'muafiyetliYT') patch.coverageTier = 'limitsizYT'
      } else {
        if (s.atProduct === 'tss') patch.atProduct = 'oss'
      }
      return patch
    })
  }, [set])

  const ytNetworkChanged = useCallback((networkId) => {
    set(s => {
      const patch = { ytOSSNetwork: networkId, atOSSNetwork: networkId }
      const newCanVIP = s.ytProduct === 'oss' && s.coverageTier !== 'muafiyetliYT' && (networkId === 'sari' || networkId === 'beyaz')
      if (!newCanVIP) patch.hasVIP = false
      const newCanYurtdisi = s.ytProduct === 'oss' && (networkId === 'sari' || networkId === 'beyaz') && !(CoverageTier[s.coverageTier]?.hasAT && s.atProduct === 'karma')
      if (!newCanYurtdisi) patch.hasYurtdisi = false
      else if (s.hasYurtdisi) patch.yurtdisiLimit = networkId === 'sari' ? 'usd10K' : 'usd20K'
      return patch
    })
  }, [set])

  const atProductChanged = useCallback((newAT) => {
    set(s => {
      const patch = { atProduct: newAT }
      const newCanMental = s.ytProduct === 'oss' && CoverageTier[s.coverageTier]?.hasAT && newAT === 'oss'
      if (!newCanMental) { patch.hasMentalSaglik = false; patch.hasDestekleyici = false }
      const newCanMax = s.coverageTier === 'limitsizAll' && s.ytOSSNetwork === 'beyaz' && newAT === 'oss'
      if (!newCanMax) patch.hasMaximumKatilim = false
      const newCanYurtdisi = s.ytProduct === 'oss' && (s.ytOSSNetwork === 'sari' || s.ytOSSNetwork === 'beyaz') && !(CoverageTier[s.coverageTier]?.hasAT && newAT === 'karma')
      if (!newCanYurtdisi) patch.hasYurtdisi = false
      return patch
    })
  }, [set])

  const coverageTierChanged = useCallback((tierId) => {
    set(s => {
      const patch = { coverageTier: tierId }
      const newTier = CoverageTier[tierId]
      if (!newTier?.hasAT) patch.hasMaternity = false
      if (tierId === 'muafiyetliYT') patch.ytProduct = 'oss'
      if (!( tierId === 'limitsizAll' && s.ytOSSNetwork === 'beyaz' && s.atProduct === 'oss'))
        patch.hasMaximumKatilim = false
      return patch
    })
  }, [set])

  const reset = useCallback(() => {
    setState({
      firstName: '', lastName: '', gender: 'female',
      birthDate: (() => { const d = new Date(); d.setFullYear(d.getFullYear()-35); return d })(),
      ytProduct: 'oss', ytOSSNetwork: 'sari', ytTSSNetwork: 'turuncu',
      coverageTier: 'limitsizYT10AT',
      atProduct: 'karma', atOSSNetwork: 'yesil', atTSSNetwork: 'turuncu',
      hasVIP: false, hasKritikHastaliklar: false, kritikLimit: 'k500',
      hasTelehealth: false, telehealthPlan: 'plan3', hasMaternity: false,
      hasMentalSaglik: false, hasDestekleyici: false, destekleyiciLimit: 'l50K',
      hasMaximumKatilim: false, hasYurtdisi: false, yurtdisiLimit: 'usd10K',
      referenceNumber: generateRef(),
    })
  }, [])

  return {
    ...state, set,
    age, fullName, hasAT, ossNW, tssNW, atOSSNW,
    canSelectVIP, vipLockReason,
    canSelectMentalSaglik, mentalLockReason,
    canSelectDestekleyici, destekleyiciLockReason,
    canSelectMaximumKatilim,
    canSelectMaternity,
    canSelectYurtdisi, yurtdisiLockReason, availableYurtdisiLimits,
    telehealthGiftedBase, canUpgradeTelehealth, autoTelehealthGifted,
    totalPremium, totalPremiumFormatted,
    atKapsamSummaryText, ytNetworkDisplayName, atNetworkDisplayName,
    ytProductChanged, ytNetworkChanged, atProductChanged, coverageTierChanged, reset,
  }
}
