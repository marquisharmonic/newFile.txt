import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'

import Landing from './screens/Landing'
import PreDiagnosis from './screens/PreDiagnosis'
import MentalReset from './screens/MentalReset'
import MatrixInput from './screens/MatrixInput'
import MatrixResults from './screens/MatrixResults'
import FrameworkSelect from './screens/FrameworkSelect'
import SprintCommit from './screens/SprintCommit'
import DailyCheckin from './screens/DailyCheckin'
import Reflection from './screens/Reflection'
import Conversion from './screens/Conversion'

function PaymentGate({ children }) {
  const { state } = useApp()
  const location = useLocation()
  if (!state.isPaid && location.pathname !== '/') {
    return <Navigate to="/" replace />
  }
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/diagnose" element={<PaymentGate><PreDiagnosis /></PaymentGate>} />
      <Route path="/reset" element={<PaymentGate><MentalReset /></PaymentGate>} />
      <Route path="/matrix" element={<PaymentGate><MatrixInput /></PaymentGate>} />
      <Route path="/matrix/results" element={<PaymentGate><MatrixResults /></PaymentGate>} />
      <Route path="/framework" element={<PaymentGate><FrameworkSelect /></PaymentGate>} />
      <Route path="/sprint" element={<PaymentGate><SprintCommit /></PaymentGate>} />
      <Route path="/checkin" element={<PaymentGate><DailyCheckin /></PaymentGate>} />
      <Route path="/reflect" element={<PaymentGate><Reflection /></PaymentGate>} />
      <Route path="/convert" element={<PaymentGate><Conversion /></PaymentGate>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  )
}
