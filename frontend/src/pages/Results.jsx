import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import api from '../services/api'

function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const postcode = location.state?.postcode
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!postcode) {
      navigate('/')
      return
    }

    api.get(`/api/data/health-summary?postcode=${encodeURIComponent(postcode)}`)
      .then((res) => setReport(res.data))
      .catch(() => setError('Could not load health data. Please try again.'))
      .finally(() => setLoading(false))
  }, [postcode, navigate])

  if (loading) {
    return (
      <div className="page">
        <div className="loading">Loading health summary for {postcode}...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page">
        <p className="postcode-error" style={{ textAlign: 'center' }}>{error}</p>
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <Link to="/" className="btn btn-primary">Try another postcode</Link>
        </div>
      </div>
    )
  }

  if (!report) return null

  return (
    <div className="page">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/">&larr; New search</Link>
      </div>

      <h2 className="results-heading">
        Health Summary for <span>{report.postcode}</span>
      </h2>
      <p className="results-subheading">{report.borough} &middot; {report.lsoa}</p>

      <div className="map-placeholder">
        Map of {report.postcode} (Mapbox integration)
      </div>

      <div className="info-cards">
        <div className={`info-card ${report.airQualityLevel}`}>
          <div className="label">Air Quality</div>
          <div className="value">{report.airQuality}</div>
          <div className="detail">
            PM2.5: {report.airQualityPM25 != null ? `${report.airQualityPM25.toFixed(1)} µg/m³` : 'N/A'}
          </div>
          <div className="detail">{report.borough}</div>
        </div>
        <div className={`info-card ${report.deprivationLevel}`}>
          <div className="label">Deprivation</div>
          <div className="value">{report.deprivation}</div>
          <div className="detail">
            IMD Decile: {report.deprivationDecile ?? 'N/A'} of 10
          </div>
          <div className="detail">
            Score: {report.deprivationScore ?? 'N/A'}
          </div>
        </div>
        <div className={`info-card ${report.nearbyServicesLevel}`}>
          <div className="label">Services</div>
          <div className="value">{report.nearbyServices}</div>
          <div className="detail">Active GP practices</div>
          <div className="detail">{report.borough} area</div>
        </div>
      </div>

      {report.services && report.services.length > 0 && (
        <div className="nearby-services">
          <h3>Nearby GP Practices</h3>
          <div className="nearby-grid">
            {report.services.slice(0, 4).map((s) => (
              <div key={s.code} className="nearby-card">
                <div className="nearby-name">{s.name}</div>
                <div className="nearby-details">
                  <span>{s.postcode}</span>
                  {s.phone && <span>{s.phone}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
  )
}

export default Results
