import './App.css'

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="logo">MyReactSite</div>
        <nav className="nav">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <main className="hero">
        <div className="hero-card">
          <span className="badge">React Landing</span>
          <h1>Clean, tiny React landing page</h1>
          <p>
            Built with React and Vite. Fast build, fast reloads, and a smooth minimal design.
          </p>
          <div className="actions">
            <button className="primary">Try it now</button>
            <button className="ghost">Learn more</button>
          </div>
        </div>
      </main>

      <footer className="footer">© 2025 MyReactSite</footer>
    </div>
  )
}

export default App
