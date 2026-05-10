import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import Resume from './pages/Resume'
import Jobs from './pages/Jobs'
import Interview from './pages/Interview'
import DSA from './pages/DSA'
import Showcase from './pages/Showcase'
import Aptitude from './pages/Aptitude'
import Dashboard from './pages/Dashboard'
import CompanyPrep from './pages/CompanyPrep'
import ResumeFeedback from './pages/ResumeFeedback'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/dsa" element={<DSA />} />
        <Route path="/showcase" element={<Showcase />} />
        <Route path="/aptitude" element={<Aptitude />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/companies" element={<CompanyPrep />} />
        <Route path="/resume-feedback" element={<ResumeFeedback />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App