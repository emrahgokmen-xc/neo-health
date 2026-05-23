import { useState, useEffect } from 'react'
import { ScreenHeader, NHButton, SegmentedControl, InfoBox } from '../components/UI'

export default function PersonalInfoView({ quote, onNext, onBack }) {
  const [appear, setAppear] = useState(false)
  const [dateOpen, setDateOpen] = useState(false)

  useEffect(() => { const t = setTimeout(() => setAppear(true), 30); return () => clearTimeout(t) }, [])

  const isComplete = quote.firstName.trim() && quote.lastName.trim()

  const formatDate = (d) => new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })

  const handleDateChange = (e) => {
    quote.set({ birthDate: new Date(e.target.value) })
  }

  const dateValue = new Date(quote.birthDate).toISOString().split('T')[0]
  const minDate = (() => { const d = new Date(); d.setFullYear(d.getFullYear()-65); return d.toISOString().split('T')[0] })()
  const maxDate = (() => { const d = new Date(); d.setFullYear(d.getFullYear()-18); return d.toISOString().split('T')[0] })()

  return (
    <div className={`min-h-screen bg-[#F5F8FC] transition-all duration-500 ${appear ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-lg mx-auto px-6 py-16 space-y-7">

        <ScreenHeader
          title="Sizi Tanıyalım"
          subtitle="Teklifinizi kişiselleştirmek için birkaç bilgi yeterli."
          step={1} total={4} onBack={onBack}
        />

        {/* Name fields */}
        <div className="space-y-3">
          <label className="text-xs font-semibold text-[#7A94B0] flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/></svg>
            Ad & Soyad
          </label>
          <div className="flex gap-3">
            {[
              { placeholder: 'Adınız', key: 'firstName' },
              { placeholder: 'Soyadınız', key: 'lastName' },
            ].map(f => (
              <input key={f.key}
                value={quote[f.key]}
                onChange={e => quote.set({ [f.key]: e.target.value })}
                placeholder={f.placeholder}
                className="flex-1 px-4 py-4 rounded-lg bg-white text-sm font-medium text-[#1A2B4A] placeholder-[#B0BEC5]"
                style={{ border: '1.5px solid #D0DCE8', outline: 'none' }}
                onFocus={e => e.target.style.borderColor = '#009DE0'}
                onBlur={e => e.target.style.borderColor = '#D0DCE8'}
              />
            ))}
          </div>
        </div>

        {/* Gender */}
        <div className="space-y-3">
          <label className="text-xs font-semibold text-[#7A94B0] flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/></svg>
            Cinsiyet
          </label>
          <SegmentedControl
            options={[{ value: 'female', label: 'Kadın' }, { value: 'male', label: 'Erkek' }]}
            value={quote.gender}
            onChange={v => quote.set({ gender: v })}
            color="#009DE0"
          />
        </div>

        {/* Birth Date */}
        <div className="space-y-3">
          <label className="text-xs font-semibold text-[#7A94B0] flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" stroke="currentColor" strokeWidth={1.5} fill="none"/></svg>
            Doğum Tarihi
          </label>

          <button onClick={() => setDateOpen(o => !o)}
            className="w-full px-4 py-4 rounded-lg bg-white text-left flex items-center justify-between"
            style={{ border: `1.5px solid ${dateOpen ? '#009DE0' : '#D0DCE8'}` }}>
            <div>
              <p className="text-sm font-semibold text-[#1A2B4A]">{formatDate(quote.birthDate)}</p>
              <p className="text-xs text-[#4A6380] mt-0.5">{quote.age} yaşında</p>
            </div>
            <svg className={`w-5 h-5 text-[#009DE0] transition-transform duration-200 ${dateOpen ? 'rotate-180' : ''}`}
              fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
            </svg>
          </button>

          {dateOpen && (
            <div className="bg-[#EDF2FA] rounded-lg p-4">
              <input type="date" value={dateValue} min={minDate} max={maxDate}
                onChange={handleDateChange}
                className="w-full bg-transparent text-sm text-[#1A2B4A] font-medium outline-none"
              />
            </div>
          )}
        </div>

        {/* Info */}
        <InfoBox icon="🔒" text="Bilgileriniz yalnızca teklifinizi hazırlamak için kullanılır ve üçüncü taraflarla paylaşılmaz." />

        {/* CTA */}
        <div className="space-y-3">
          <NHButton onClick={onNext} disabled={!isComplete} icon>Devam Et</NHButton>
          {!isComplete && (
            <p className="text-center text-xs text-[#7A94B0]">Ad ve soyadınızı girerek devam edebilirsiniz</p>
          )}
        </div>
      </div>
    </div>
  )
}
