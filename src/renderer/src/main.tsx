import React from 'react'
import ReactDOM from 'react-dom/client'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import '@astryxdesign/theme-matcha/theme.css'
import '@astryxdesign/theme-butter/theme.css'
import '@astryxdesign/theme-chocolate/theme.css'
import '@astryxdesign/theme-stone/theme.css'
import '@astryxdesign/theme-gothic/theme.css'
import '@astryxdesign/theme-y2k/theme.css'
import App from './App'
import './styles.css'
import './styles/studioKit.css'

type ErrorBoundaryState = { error: Error | null }

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 32, fontFamily: 'system-ui, sans-serif', color: '#24232b' }}>
          <h1 style={{ margin: '0 0 8px', fontSize: 20 }}>Frontwork encountered a render error</h1>
          <p style={{ margin: '0 0 12px', color: '#6b6a75', fontSize: 13 }}>{this.state.error.message}</p>
          <pre style={{ padding: 12, borderRadius: 8, background: '#f2f1f6', overflow: 'auto', fontSize: 12 }}>
            {this.state.error.stack}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)