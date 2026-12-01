import AppLayout from './components/layout/AppLayout'
import './App.css'

function App() {
  return (
    <AppLayout>
      <div className="dashboard-heading">
        <div className="dashboard-heading__eyebrow">YOUR PERSONAL WORKSPACE</div>
        <h1>Good afternoon</h1>
        <p className="dashboard-heading__description">
          A clear space for everything on your mind.
        </p>
      </div>

      <section className="welcome-card" aria-labelledby="welcome-title">
        <div className="welcome-card__icon" aria-hidden="true">✦</div>
        <div>
          <h2 id="welcome-title">Your thoughts, organized.</h2>
          <p>
            Your notes dashboard is taking shape. Note creation and management are coming next.
          </p>
        </div>
      </section>
    </AppLayout>
  )
}

export default App
