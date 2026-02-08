import { Link, useLocation } from 'react-router-dom'

function OutsideCoverage() {
  const location = useLocation()
  const postcode = location.state?.postcode || ''

  return (
    <div className="page">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/">&larr; Back</Link>
      </div>

      <div className="coverage-notice">
        <h1>You're outside our coverage area</h1>

        <div className="coverage-columns">
          <div className="coverage-col unavailable">
            <h3>Unavailable</h3>
            <ul>
              <li>Local health map</li>
              <li>GP services near you</li>
            </ul>
          </div>
          <div className="coverage-col available">
            <h3>Still available</h3>
            <ul>
              <li>AI assistant</li>
              <li>Learn section</li>
              <li>Health info tools</li>
            </ul>
          </div>
        </div>

        <div className="coverage-actions">
          <Link to="/learn" className="btn btn-primary">
            Go to Learn
          </Link>
          <a
            href="https://www.nhs.uk/service-search/find-a-gp"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Find a GP on NHS.uk
          </a>
          <Link to="/" className="btn btn-secondary">
            Try a London postcode
          </Link>
        </div>
      </div>
    </div>
  )
}

export default OutsideCoverage
