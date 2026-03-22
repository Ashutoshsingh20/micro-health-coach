import { useState, useEffect } from 'react'
import './App.css'

interface HealthMetric {
  name: string
  value: number
  unit: string
  status: 'good' | 'warning' | 'critical'
}

interface Suggestion {
  id: number
  text: string
  priority: 'high' | 'medium' | 'low'
  timestamp: Date
}

function App() {
  const [metrics, setMetrics] = useState<HealthMetric[]>([
    { name: 'Heart Rate', value: 72, unit: 'bpm', status: 'good' },
    { name: 'Stress Level', value: 65, unit: '%', status: 'warning' },
    { name: 'Sleep Quality', value: 7.5, unit: 'hours', status: 'good' },
    { name: 'Cortisol', value: 18, unit: 'µg/dL', status: 'critical' },
  ])

  const [suggestions, setSuggestions] = useState<Suggestion[]>([
    {
      id: 1,
      text: '⚠️ Your cortisol is high - take a 5-minute breathing break now',
      priority: 'high',
      timestamp: new Date(),
    },
    {
      id: 2,
      text: '💧 You\'re dehydrated - drink 250ml of water',
      priority: 'medium',
      timestamp: new Date(),
    },
    {
      id: 3,
      text: '🚶‍♂️ Light activity recommended - take a 10-minute walk',
      priority: 'medium',
      timestamp: new Date(),
    },
  ])

  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
      
      // Simulate real-time metric updates
      setMetrics(prev => prev.map(metric => ({
        ...metric,
        value: metric.value + (Math.random() - 0.5) * 2,
        status: metric.value > 70 ? 'critical' : metric.value > 50 ? 'warning' : 'good'
      })))
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  const dismissSuggestion = (id: number) => {
    setSuggestions(prev => prev.filter(s => s.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return '#4ade80'
      case 'warning': return '#fbbf24'
      case 'critical': return '#f87171'
      default: return '#64748b'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444'
      case 'medium': return '#f59e0b'
      case 'low': return '#3b82f6'
      default: return '#6b7280'
    }
  }

  return (
    <div className="app-container">
      <header>
        <h1>🧠 Micro Health Coach</h1>
        <p className="tagline">AI-Powered Real-Time Health Insights</p>
        <div className="time">{currentTime.toLocaleTimeString()}</div>
      </header>

      <div className="dashboard">
        <section className="metrics-section">
          <h2>📊 Live Metrics</h2>
          <div className="metrics-grid">
            {metrics.map((metric, idx) => (
              <div key={idx} className="metric-card" style={{ borderColor: getStatusColor(metric.status) }}>
                <div className="metric-name">{metric.name}</div>
                <div className="metric-value">
                  {metric.value.toFixed(1)}
                  <span className="metric-unit">{metric.unit}</span>
                </div>
                <div className="metric-status" style={{ color: getStatusColor(metric.status) }}>
                  {metric.status.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="suggestions-section">
          <h2>💡 AI Suggestions</h2>
          {suggestions.length === 0 ? (
            <div className="no-suggestions">
              ✅ All good! No immediate actions needed.
            </div>
          ) : (
            <div className="suggestions-list">
              {suggestions.map(suggestion => (
                <div 
                  key={suggestion.id} 
                  className="suggestion-card"
                  style={{ borderLeftColor: getPriorityColor(suggestion.priority) }}
                >
                  <div className="suggestion-content">
                    <div className="suggestion-text">{suggestion.text}</div>
                    <div className="suggestion-meta">
                      <span className="suggestion-priority">{suggestion.priority} priority</span>
                      <span className="suggestion-time">{suggestion.timestamp.toLocaleTimeString()}</span>
                    </div>
                  </div>
                  <button 
                    className="dismiss-btn"
                    onClick={() => dismissSuggestion(suggestion.id)}
                  >
                    ✓
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="integration-section">
          <h2>🔗 Connected Devices</h2>
          <div className="devices">
            <div className="device">
              <span className="device-icon">⌚</span>
              <span className="device-name">Apple Watch</span>
              <span className="device-status connected">Connected</span>
            </div>
            <div className="device">
              <span className="device-icon">💍</span>
              <span className="device-name">Oura Ring</span>
              <span className="device-status connected">Connected</span>
            </div>
            <div className="device">
              <span className="device-icon">📱</span>
              <span className="device-name">Health App</span>
              <span className="device-status connected">Syncing</span>
            </div>
          </div>
        </section>
      </div>

      <footer>
        <p>🔒 HIPAA Compliant | 🧬 Powered by AI | Built with React + TypeScript</p>
      </footer>
    </div>
  )
}

export default App
