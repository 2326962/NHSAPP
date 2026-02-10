import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import api from '../services/api'

function Services() {
  const location = useLocation()
  const postcode = location.state?.postcode || 'N/A'
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    if (postcode === 'N/A') {
      setLoading(false)
      return
    }

    api.get(`/api/data/services?postcode=${encodeURIComponent(postcode)}`)
      .then((res) => setServices(res.data.services))
      .catch(() => setServices([]))
      .finally(() => setLoading(false))
  }, [postcode])

  const toggleExpand = (code) => {
    setExpanded(expanded === code ? null : code)
  }

  return (
    <div className="page">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/">&larr; Back</Link>
      </div>

      <h1>Services Near You</h1>

      <div className="services-header">
        <span className="label">Postcode</span>
        <span className="postcode-value">{postcode}</span>
      </div>

      {loading && <div className="loading">Finding services near you...</div>}

      {!loading && services.length === 0 && (
        <p style={{ textAlign: 'center', color: '#768692', padding: '2rem' }}>
          No GP practices found for this area.
        </p>
      )}

      {services.slice(0, 5).map((service) => (
        <div
          key={service.code}
          className="service-card"
          onClick={() => toggleExpand(service.code)}
        >
          <h3>{service.name}</h3>
          <div className="service-card-info">
            <span className="status open">Active</span>
            <span>{service.postcode}</span>
          </div>

          {expanded === service.code && (
            <>
              <p style={{ fontSize: '0.9rem', color: '#4c6272', margin: '0.5rem 0' }}>
                {service.address}
              </p>
              <div className="service-actions" onClick={(e) => e.stopPropagation()}>
                {service.phone && (
                  <a href={`tel:${service.phone}`} className="btn btn-call">
                    Call
                  </a>
                )}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(service.address + ', ' + service.postcode)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-directions"
                >
                  Directions
                </a>
                <a
                  href={`https://www.nhs.uk/services/gp-surgery/${service.code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-website"
                >
                  Website
                </a>
              </div>
            </>
          )}

          {expanded !== service.code && (
            <p style={{ fontSize: '0.85rem', color: '#768692', marginTop: '0.25rem' }}>
              Click to expand
            </p>
          )}
        </div>
      ))}

      <div className="map-placeholder" style={{ marginTop: '1.5rem' }}>
        Map of nearby services (Mapbox integration)
      </div>
    </div>
  )
}

export default Services
