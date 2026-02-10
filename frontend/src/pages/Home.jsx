import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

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
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const trimmed = postcode.trim()

    if (!isValidPostcode(trimmed)) {
      setError('Please enter a valid UK postcode (e.g. E1 4NS)')
      return
    }

    if (!isLondonPostcode(trimmed)) {
      navigate('/outside-coverage', { state: { postcode: trimmed } })
      return
    }

    navigate('/results', { state: { postcode: trimmed } })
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
          <button type="submit">Check</button>
        </form>
        {error && <p className="postcode-error">{error}</p>}
      </div>
    </div>
  )
}

export default Home
