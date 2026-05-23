import { useEffect, useState } from 'react'
import { NHButton } from '../components/UI'

export default function SplashView({ onFinish }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 50)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col items-center justify-between px-8 py-16">
      <div />

      {/* Logo + branding */}
      <div className={`flex flex-col items-center gap-8 transition-all duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        {/* Logo mark */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-36 h-36 rounded-full border-2 border-[#009DE0]/20 pulse-ring" />
          <div className="w-24 h-24 rounded-xl bg-[#003781] flex items-center justify-center shadow-lg">
            <span className="text-white text-5xl font-black">N</span>
          </div>
        </div>

        {/* App name */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black text-[#1A2B4A] tracking-tight">Neo Health</h1>
          <p className="text-base text-[#4A6380]">Dijital Sağlık Ortağınız.</p>
        </div>

        {/* Chips */}
        <div className="flex gap-2.5">
          {['Hızlı', 'Şeffaf', 'Güvenilir'].map(tag => (
            <span key={tag}
              className="px-4 py-1.5 rounded-full text-sm font-semibold text-[#003781] border"
              style={{ backgroundColor: '#003781' + '14', borderColor: '#003781' + '38' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className={`w-full max-w-sm space-y-3 transition-all duration-700 delay-300 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <NHButton onClick={onFinish} icon>Hemen Başla</NHButton>
        <p className="text-center text-xs text-[#7A94B0]">Dakikalar içinde teklifiniz hazır</p>
      </div>
    </div>
  )
}
