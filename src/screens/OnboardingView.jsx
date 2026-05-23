import { useState, useEffect } from 'react'
import { NHButton } from '../components/UI'
import { COLORS } from '../models'

const cards = [
  {
    icon: '🏥',
    title: 'Tamamlayıcı Sağlık: Özgürleştiren Sigorta',
    subtitle: 'SGK güvencenizi arkanıza alın, fark ödemelerini bize bırakın.',
    bullets: [
      'TSS ile özel hastanelere gidebilirsiniz',
      'SGK kapsamındaki fark ödemelerini kapsar',
      'Ekonomik primle limitsiz sağlık hizmeti alın',
    ],
    color: COLORS.navy,
    color2: '#005BAA',
  },
  {
    icon: '🛡️',
    title: 'Kapsamlı Sağlık: Eksiksiz Koruma',
    subtitle: 'En geniş özel sağlık ağında birinci sınıf sağlık hizmetine ulaşın.',
    bullets: [
      'Geniş sağlık kurumu ve doktor ağı',
      'ÖSS\'ye özel haklar ve geniş kapsam',
      'Premium hizmet paketleri ve ek hizmetler',
    ],
    color: COLORS.blue,
    color2: '#006DB3',
  },
  {
    icon: '⚡',
    title: '3 Dakikada Teklifiniz Hazır!',
    subtitle: 'Bildiğiniz sigortadan farklı... \'Neo\' sizin sağlık ortağınız!',
    bullets: [
      'Kişiselleştirilmiş plan seçimi',
      'Uçtan uca dijital ve ışık hızında hizmetler',
      'Neo\'m uygulamasıyla dijital sağlıkta geleceğin kapısını aralayın',
    ],
    color: COLORS.gold,
    color2: '#FFD100',
  },
]

export default function OnboardingView({ onStart }) {
  const [page, setPage] = useState(0)
  const [appear, setAppear] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setAppear(true), 50)
    return () => clearTimeout(t)
  }, [])

  const card = cards[page]
  const isLast = page === cards.length - 1

  return (
    <div className={`min-h-screen bg-[#F5F8FC] flex flex-col transition-opacity duration-500 ${appear ? 'opacity-100' : 'opacity-0'}`}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-7 pt-14 pb-4">
        <span className="text-lg font-black text-[#003781]">Neo Health</span>
        <button onClick={onStart} className="text-sm font-medium text-[#4A6380] hover:text-[#1A2B4A]">Geç</button>
      </div>

      {/* Card */}
      <div className="flex-1 px-5 py-4">
        <div key={page} className="slide-in h-full">
          <div className="bg-white rounded-xl p-7 h-full flex flex-col"
            style={{ border: '1px solid #D0DCE8' }}>
            {/* Icon */}
            <div className="w-20 h-20 rounded-lg flex items-center justify-center text-4xl mb-7"
              style={{ backgroundColor: `${card.color}14`, border: `1px solid ${card.color}30` }}>
              {card.icon}
            </div>

            <h2 className="text-2xl font-black text-[#1A2B4A] leading-tight mb-3">{card.title}</h2>
            <p className="text-sm text-[#4A6380] leading-relaxed mb-7">{card.subtitle}</p>

            <div className="space-y-3.5">
              {card.bullets.map((b, i) => (
                <div key={i} className="flex items-start gap-3">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" style={{ color: card.color }}>
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-sm text-[#4A6380] leading-relaxed">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dots + CTA */}
      <div className="px-7 pb-14 space-y-6">
        {/* Dots */}
        <div className="flex items-center justify-center gap-2">
          {cards.map((_, i) => (
            <button key={i} onClick={() => setPage(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: page === i ? 24 : 8, height: 8,
                backgroundColor: page === i ? COLORS.navy : '#D0DCE8',
              }} />
          ))}
        </div>

        {isLast ? (
          <NHButton onClick={onStart} icon>Başlayalım</NHButton>
        ) : (
          <button onClick={() => setPage(p => p + 1)}
            className="w-full py-4 text-base font-semibold text-[#003781] hover:opacity-70 transition-opacity">
            Devam →
          </button>
        )}
      </div>
    </div>
  )
}
