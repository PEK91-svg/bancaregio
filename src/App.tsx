import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TopBar } from './components/TopBar'
import { Dashboard } from './pages/Dashboard'
import { CaseDetail } from './pages/CaseDetail'

export default function App() {
  return (
    <BrowserRouter>
      <div className="h-screen flex flex-col bg-gray-50">
        <TopBar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/case/:caseId" element={<CaseDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
