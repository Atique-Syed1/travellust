import React from 'react';

export default function DestinationCard({ dest }) {
  return (
    <div className="dest-card">
      <div className="dest-hero-img">
        <img alt={dest.countryName} loading="lazy" src={dest.image || dest.heroImg} />
        <div className="dest-hero-overlay"></div>
        <div className="dest-badges">
          {dest.badges.map((badge, idx) => (
            <span key={idx} className={badge.className}>
              {badge.text}
            </span>
          ))}
        </div>
        <div className="dest-hero-info">
          <span className="dest-flag">{dest.flag}</span>
          <div className="dest-country-name">{dest.countryName}</div>
          <div className="dest-tagline">{dest.tagline}</div>
        </div>
      </div>
      <div className="dest-body">
        {/* The re-extracted contentHtml already contains the meta-grid and detailed sections */}
        <div dangerouslySetInnerHTML={{ __html: dest.contentHtml }}></div>
      </div>
    </div>
  );
}
