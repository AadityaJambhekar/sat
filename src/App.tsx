import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Practice from './pages/Practice'
import PracticeSession from './pages/PracticeSession'
import FormulaSheet from './pages/FormulaSheet'
import Stats from './pages/Stats'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/practice/session" element={<PracticeSession />} />
        <Route path="/formulas" element={<FormulaSheet />} />
        <Route path="/stats" element={<Stats />} />
      </Route>
    </Routes>
  )
}
