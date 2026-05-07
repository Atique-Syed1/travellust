'use client';
import { useEffect } from 'react';
import { Loader, Navbar, Hero, Stats } from '../components/StaticComponents';
import Timeline from '../components/Timeline';

export default function Home() {
  useEffect(() => {
    // Parallax hero
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const bg = document.querySelector('.hero-bg');
      if (bg) bg.style.transform = `translateY(${scrollY * 0.4}px)`;
    };
    window.addEventListener('scroll', handleScroll);

    // Intersection Observer for animations
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          entry.target.querySelectorAll('.budget-bar-fill[data-width]').forEach(bar => {
            setTimeout(() => { bar.style.width = bar.getAttribute('data-width') + '%'; }, 200);
          });
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    // Global click listener for accordions
    const handleAccordionClick = (e) => {
      const toggle = e.target.closest('.acc-toggle');
      if (!toggle) return;
      
      const body = toggle.nextElementSibling;
      if (!body) return;
      
      const isOpen = body.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };
    document.addEventListener('click', handleAccordionClick);

    // Remove loader
    setTimeout(() => {
      const loader = document.getElementById('loader');
      if (loader) loader.classList.add('hide');
    }, 1800);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleAccordionClick);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <Loader />
      <Navbar />
      
      <div className="music-toggle" id="musicBtn" title="Ambient Travel Sounds">
        ♪
      </div>
      <audio id="bgAudio" loop preload="none">
        <source src="https://assets.mixkit.co/active_storage/sfx/2864/2864-preview.mp3" type="audio/mpeg" />
      </audio>

      <Hero />
      <Stats />
      
      {/* Dynamic Timeline Section */}
      <Timeline />

      {/* World Map Section */}
      <section id="worldmap">
        <div className="map-container">
          <div className="section-divider" style={{ background: 'transparent', padding: '0 0 40px' }}>
            <span className="divider-text">The World Scale</span>
          </div>
          <div className="map-grid">
            <div className="continent-block"><div className="continent-emoji">🌏</div><div className="continent-name">Asia</div><div className="continent-count">12</div></div>
            <div className="continent-block"><div className="continent-emoji">🌍</div><div className="continent-name">Europe</div><div className="continent-count">9</div></div>
            <div className="continent-block"><div className="continent-emoji">🌎</div><div className="continent-name">S. America</div><div className="continent-count">7</div></div>
            <div className="continent-block"><div className="continent-emoji">🐪</div><div className="continent-name">Africa</div><div className="continent-count">6</div></div>
            <div className="continent-block"><div className="continent-emoji">🗽</div><div className="continent-name">N. America</div><div className="continent-count">5</div></div>
          </div>
        </div>
      </section>

      {/* Finale Section */}
      <section id="finale">
        <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <h2 className="section-title" style={{ marginBottom: '16px' }}>The End is Just <em>the Beginning</em></h2>
          <div className="ornament">
            <div className="ornament-line"></div><div className="ornament-diamond"></div><div className="ornament-line right"></div>
          </div>
          <blockquote style={{ margin: '40px auto', textAlign: 'center' }}>
            <p className="travel-quote">"The world is a book, and those who do not travel read only one page."</p>
            <cite className="travel-quote-author">— Saint Augustine</cite>
          </blockquote>
          <div style={{ textAlign: 'center', marginTop: '48px', paddingBottom: '40px' }}>
            <a className="btn-primary" href="#hero" style={{ fontSize: '12px', letterSpacing: '3px' }}>
              ↑ Back to the Beginning
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
