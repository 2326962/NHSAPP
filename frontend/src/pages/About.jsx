import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="page">
      <h1>About This Platform</h1>
      <p>
        The NHS Health Access Platform helps people in London understand their
        local health context. We use open data from the NHS, ONS, and the
        Index of Multiple Deprivation to show you what matters in your area.
      </p>

      <div style={{ marginTop: '1.5rem' }}>
        <h2 style={{ color: '#003087', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
          What you can do
        </h2>
        <ul style={{ color: '#4c6272', paddingLeft: '1.25rem', lineHeight: '2' }}>
          <li>Enter your postcode to see local health and deprivation data</li>
          <li>View air quality and nearby GP services on an interactive map</li>
          <li>Use the AI assistant to simplify medical text into plain English</li>
          <li>Find GPs and hospitals near you with one tap to call or get directions</li>
        </ul>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <h2 style={{ color: '#003087', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
          Important
        </h2>
        <p>
          This platform provides general health information only. It does not
          offer medical advice or diagnosis. Always contact a healthcare
          professional for personal medical concerns.
        </p>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <Link to="/" className="btn btn-primary">
          Check your area
        </Link>
      </div>
    </div>
  )
}

export default About
