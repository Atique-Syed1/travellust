'use client';

export function Loader() {
  return (
    <div id="loader" className="hide">
      <div className="loader-globe"></div>
      <div className="loader-text">Loading Your 20-Year Journey...</div>
    </div>
  );
}

export function Navbar() {
  return (
    <nav id="mainnav">
      <span className="nav-logo">✈ WANDERLUST</span>
      <div className="nav-divider"></div>
      <a href="#stats">Overview</a>
      <a href="#timeline">Timeline</a>
      <a href="#worldmap">Map</a>
      <a href="#finale">Finale</a>
      <div className="nav-divider"></div>
      <button id="themeBtn">☀</button>
    </nav>
  );
}

export function Hero() {
  return (
    <section id="hero">
      <div className="hero-bg"></div>
      <div className="hero-overlay"></div>
      <div className="hero-particles" id="particles"></div>
      <div className="hero-content">
        <p className="hero-eyebrow">✦ A Lifetime of Discovery ✦</p>
        <h1 className="hero-title">
          20-Year Global<br /><em>Adventure Plan</em>
        </h1>
        <p className="hero-subtitle">
          40 destinations. 6 continents. Every flavour of humanity — from Himalayan monasteries to Amazonian depths, from Tokyo neon to Moroccan souks.
        </p>
        <div className="hero-ctas">
          <a className="btn-primary" href="#timeline">Explore Timeline</a>
          <a className="btn-ghost" href="#stats">View Countries</a>
          <a className="btn-ghost" href="#worldmap">Start Journey</a>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="scroll-line"></div>
        <span>Scroll to Begin</span>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section id="stats">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'var(--section-pad) 24px' }}>
        <p className="section-label">✦ The Numbers ✦</p>
        <h2 className="section-title">A Lifetime of <em>Adventure</em></h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🌍</div>
            <div className="stat-number">40</div>
            <div className="stat-label">Countries</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✈️</div>
            <div className="stat-number">80</div>
            <div className="stat-label">Flights</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🗺️</div>
            <div className="stat-number">6</div>
            <div className="stat-label">Continents</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏨</div>
            <div className="stat-number">420</div>
            <div className="stat-label">Travel Days</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-number" style={{ fontSize: '36px' }}>1200</div>
            <div className="stat-label">Est. Budget (₹ Lakhs)</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏛️</div>
            <div className="stat-number">35</div>
            <div className="stat-label">UNESCO Sites</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🍜</div>
            <div className="stat-number">400</div>
            <div className="stat-label">Dishes to Try</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📸</div>
            <div className="stat-number">20000</div>
            <div className="stat-label">Est. Photos</div>
          </div>
        </div>
        
        <div style={{ maxWidth: '800px', margin: '60px auto 0' }}>
          <div className="airport-board">
            <div className="airport-row">
              <span>YEAR</span>
              <span>DESTINATION</span>
              <span>MONTH</span>
              <span>STATUS</span>
            </div>
            <div className="airport-row">
              <span>2025</span>
              <span>Japan · Tokyo & Kyoto</span>
              <span>OCT</span>
              <span className="flight-status">DEPARTING</span>
            </div>
            <div className="airport-row">
              <span>2025</span>
              <span>Italy · Rome & Amalfi</span>
              <span>DEC</span>
              <span className="flight-status">BOARDING</span>
            </div>
            <div className="airport-row">
              <span>2026</span>
              <span>Thailand · Bangkok & Chiang Mai</span>
              <span>JAN</span>
              <span style={{ color: 'var(--gold)' }}>ON TIME</span>
            </div>
            <div className="airport-row">
              <span>2026</span>
              <span>Brazil · Rio & Amazon</span>
              <span>JUL</span>
              <span style={{ color: 'var(--gold)' }}>SCHEDULED</span>
            </div>
            <div className="airport-row">
              <span>2027</span>
              <span>Vietnam · Hanoi to Hoi An</span>
              <span>MAR</span>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>UPCOMING</span>
            </div>
            <div className="airport-row">
              <span>2027</span>
              <span>Peru · Machu Picchu</span>
              <span>SEP</span>
              <span style={{ color: 'rgba(255,255,255,0.4)' }}>UPCOMING</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
