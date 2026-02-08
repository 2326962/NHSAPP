import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

// Placeholder services — will be replaced with real API data
const PLACEHOLDER_SERVICES = [
  {
    id: 1,
    name: 'Whitechapel Health Centre',
    status: 'Available',
    isOpen: true,
    hours: 'Open till 6:30',
    distance: '0.3 miles away',
    phone: '020 7247 1234',
    address: '123 Whitechapel Rd, London E1 1BB',
    website: 'https://www.nhs.uk',
  },
  {
    id: 2,
    name: 'City Wellbeing Clinic',
    status: 'Available',
    isOpen: true,
    hours: 'Open till 5:00',
    distance: '0.7 miles away',
    phone: '020 7377 5678',
    address: '45 Commercial St, London E1 6BD',
    website: 'https://www.nhs.uk',
  },
  {
    id: 3,
    name: 'Brick Lane Medical Centre',
    status: 'Available',
    isOpen: false,
    hours: 'Opens 8:00 tomorrow',
    distance: '0.5 miles away',
    phone: '020 7247 9012',
    address: '78 Brick Lane, London E1 6RL',
    website: 'https://www.nhs.uk',
  },
]

function Services() {
  const location = useLocation()
  const postcode = location.state?.postcode || 'N/A'
  const [expanded, setExpanded] = useState(null)

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id)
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

      {PLACEHOLDER_SERVICES.map((service) => (
        <div
          key={service.id}
          className="service-card"
          onClick={() => toggleExpand(service.id)}
        >
          <h3>{service.name}</h3>
          <div className="service-card-info">
            <span className={`status ${service.isOpen ? 'open' : 'closed'}`}>
              {service.status}
            </span>
            <span>{service.hours}</span>
            <span>{service.distance}</span>
          </div>

          {expanded === service.id && (
            <div className="service-actions" onClick={(e) => e.stopPropagation()}>
              <a href={`tel:${service.phone}`} className="btn btn-call">
                Call
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(service.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-directions"
              >
                Directions
              </a>
              <a
                href={service.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-website"
              >
                Website
              </a>
            </div>
          )}

          {expanded !== service.id && (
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
