import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-main" id="dashboard">
        <Header />
        <div className="app-main__eyebrow">YOUR PERSONAL WORKSPACE</div>
        <h1>Good afternoon</h1>
        <p className="app-main__description">
          A clear space for everything on your mind.
        </p>
        <section className="welcome-card" aria-labelledby="welcome-title">
          <div className="welcome-card__icon" aria-hidden="true">✦</div>
          <div>
            <h2 id="welcome-title">Your thoughts, organized.</h2>
            <p>Your notes dashboard is taking shape. Note creation and management are coming next.</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
