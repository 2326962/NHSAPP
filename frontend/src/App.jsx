import { Routes, Route } from 'react-router-dom'
import Layout from './components/common/Layout'
import Home from './pages/Home'
import Learn from './pages/Learn'
import Services from './pages/Services'
import OutsideCoverage from './pages/OutsideCoverage'
import About from './pages/About'
import Results from './pages/Results'
import './App.css'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/services" element={<Services />} />
        <Route path="/outside-coverage" element={<OutsideCoverage />} />
        <Route path="/results" element={<Results />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Layout>
  )
}

export default App
