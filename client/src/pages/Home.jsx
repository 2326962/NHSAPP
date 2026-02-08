import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

// London postcode prefixes
const LONDON_PREFIXES = [
  'E', 'EC', 'N', 'NW', 'SE', 'SW', 'W', 'WC',
  'BR', 'CR', 'DA', 'EN', 'HA', 'IG', 'KT', 'RM',
  'SM', 'TW', 'UB', 'WD',
]

function isValidPostcode(postcode) {
  const regex = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i
  return regex.test(postcode.trim())
}

function isLondonPostcode(postcode) {
  const prefix = postcode.trim().toUpperCase().replace(/\s+/g, '')
  return LONDON_PREFIXES.some((p) => prefix.startsWith(p))
}

function Home() {
  const [postcode, setPostcode] = useState('')
  const [error, setError] = useState('')
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setReport(null)

    const trimmed = postcode.trim()

    if (!isValidPostcode(trimmed)) {
      setError('Please enter a valid UK postcode (e.g. E1 4NS)')
      return
    }

    if (!isLondonPostcode(trimmed)) {
      navigate('/outside-coverage', { state: { postcode: trimmed } })
      return
    }

    setLoading(true)
    try {
      const res = await api.get(`/api/data/health-summary?postcode=${encodeURIComponent(trimmed)}`)
      setReport(res.data)
    } catch {
      // Use placeholder data while backend data integration is pending
      setReport({
        postcode: trimmed.toUpperCase(),
        airQuality: 'Moderate',
        airQualityLevel: 'moderate',
        deprivation: 'High Deprivation',
        deprivationLevel: 'poor',
        nearbyServices: '8 GPs and 2 Hospitals nearby',
        nearbyServicesLevel: 'good',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="postcode-section">
        <h1>Check Your Local Health Context</h1>
        <p>Enter your postcode below:</p>
        <form className="postcode-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            placeholder="e.g. E1 4NS"
            aria-label="Enter your postcode"
            maxLength={8}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Checking...' : 'Check'}
          </button>
        </form>
        {error && <p className="postcode-error">{error}</p>}
      </div>

      {loading && <div className="loading">Loading your health summary...</div>}

      {report && (
        <div className="health-report">
          <h2>Health Summary</h2>

          <div className="map-placeholder">
            Map of {report.postcode} (Mapbox integration)
          </div>

          <div className="info-cards">
            <div className={`info-card ${report.airQualityLevel}`}>
              <div className="label">Air Quality</div>
              <div className="value">{report.airQuality}</div>
            </div>
            <div className={`info-card ${report.deprivationLevel}`}>
              <div className="label">Deprivation</div>
              <div className="value">{report.deprivation}</div>
            </div>
            <div className={`info-card ${report.nearbyServicesLevel}`}>
              <div className="label">Services</div>
              <div className="value">{report.nearbyServices}</div>
            </div>
          </div>

          <div className="action-buttons">
            <button
              className="btn btn-primary"
              onClick={() => navigate('/learn', { state: { postcode: report.postcode, report } })}
            >
              Explain what this means
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/services', { state: { postcode: report.postcode } })}
            >
              Find services near me
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
