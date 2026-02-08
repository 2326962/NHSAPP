import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import api from '../services/api'

function Learn() {
  const location = useLocation()
  const [input, setInput] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSimplify = async () => {
    if (!input.trim()) return
    setLoading(true)
    try {
      const res = await api.post('/api/ai/simplify', { text: input })
      setResponse({ type: 'simplify', content: res.data.simplified })
    } catch {
      setResponse({
        type: 'simplify',
        content: 'This text has been simplified into plain English. The AI service will provide real simplifications once connected.',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAsk = async () => {
    if (!input.trim()) return
    setLoading(true)
    try {
      const res = await api.post('/api/ai/ask', { question: input })
      setResponse({ type: 'question', content: res.data.answer })
    } catch {
      setResponse({
        type: 'question',
        content: 'The AI assistant will answer your health questions once the OpenAI integration is connected. For now, visit NHS.uk for reliable health information.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/">&larr; Back</Link>
      </div>

      <div className="ai-section">
        <h2>AI Assistant</h2>
        <p style={{ color: '#4c6272', marginBottom: '1rem' }}>
          Paste text or type a question...
        </p>

        <div className="ai-input-area">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste medical text to simplify, or type a health question..."
            aria-label="Enter text or question"
          />
        </div>

        <div className="ai-buttons">
          <button
            className="btn btn-primary"
            onClick={handleSimplify}
            disabled={loading || !input.trim()}
          >
            Simplify Text
          </button>
          <button
            className="btn btn-secondary"
            onClick={handleAsk}
            disabled={loading || !input.trim()}
          >
            Ask a Question
          </button>
        </div>

        {loading && <div className="loading">AI is processing...</div>}

        {response && !loading && (
          <div className="ai-response">
            <h3>
              {response.type === 'simplify'
                ? "Here's a simplified explanation"
                : 'Answer'}
            </h3>
            <p>{response.content}</p>
          </div>
        )}

        {response && !loading && (
          <div className="ai-disclaimer">
            <span>Not medical advice — AI generated</span>
            <a
              href="https://www.nhs.uk"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn more @ NHS.uk
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default Learn
