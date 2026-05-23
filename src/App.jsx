import { useState } from 'react'
import { useQuoteState } from './quoteState'
import SplashView from './screens/SplashView'
import OnboardingView from './screens/OnboardingView'
import PersonalInfoView from './screens/PersonalInfoView'
import CoverageView from './screens/CoverageView'
import InpatientView from './screens/InpatientView'
import AddOnsView from './screens/AddOnsView'
import SummaryView from './screens/SummaryView'

const SCREENS = ['splash', 'onboarding', 'personal', 'coverage', 'inpatient', 'addons', 'summary']

export default function App() {
  const [screen, setScreen] = useState('splash')
  const quote = useQuoteState()

  const go = (s) => setScreen(s)

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      <div className="max-w-lg mx-auto">
        {screen === 'splash'     && <SplashView     onFinish={() => go('onboarding')} />}
        {screen === 'onboarding' && <OnboardingView onStart={() => go('personal')} />}
        {screen === 'personal'   && <PersonalInfoView quote={quote} onNext={() => go('coverage')}  onBack={() => go('onboarding')} />}
        {screen === 'coverage'   && <CoverageView    quote={quote} onNext={() => go('inpatient')} onBack={() => go('personal')} />}
        {screen === 'inpatient'  && <InpatientView   quote={quote} onNext={() => go('addons')}    onBack={() => go('coverage')} />}
        {screen === 'addons'     && <AddOnsView      quote={quote} onNext={() => go('summary')}   onBack={() => go('inpatient')} />}
        {screen === 'summary'    && <SummaryView     quote={quote} onBack={() => go('addons')} onRestart={() => { quote.reset(); go('personal') }} />}
      </div>
    </div>
  )
}
