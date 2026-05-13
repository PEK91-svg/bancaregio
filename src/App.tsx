import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { Dashboard } from './pages/Dashboard'
import { CaseDetail } from './pages/CaseDetail'

export default function App() {
  return (
    <BrowserRouter>
      <div className="h-screen flex flex-row bg-[#F4F7FB] overflow-hidden font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/case/:caseId" element={<CaseDetail />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
