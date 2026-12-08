import { Component } from 'react'
// Shows a friendly screen instead of a blank page if a component crashes.
export default class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) { console.error('AtithiGo error:', error) }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="grid min-h-screen place-items-center p-6 text-center">
        <div className="card max-w-md p-8"><h1 className="text-2xl font-bold">Something went wrong</h1><p className="mt-2 text-ink-soft">Please reload the page. If it keeps happening, contact support.</p>
          <button className="btn-primary mt-5" onClick={() => window.location.assign('/')}>Back to home</button></div>
      </div>
    )
  }
}
