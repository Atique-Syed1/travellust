import React, { useState, useEffect } from 'react';
import DestinationCard from './DestinationCard';

export default function Timeline() {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    fetch('/data/destinations.json')
      .then(res => res.json())
      .then(data => setDestinations(data));
  }, []);

  const groupedDestinations = destinations.reduce((acc, dest) => {
    if (!acc[dest.year]) {
      acc[dest.year] = [];
    }
    acc[dest.year].push(dest);
    return acc;
  }, {});

  const years = Object.keys(groupedDestinations).sort((a, b) => parseInt(a) - parseInt(b));

  return (
    <section id="timeline">
      <div className="year-nav">
        <div className="year-nav-inner" id="yearNavInner">
          {years.map(year => (
            <a key={year} href={`#year-${year}`} className="year-pill">
              {year}
            </a>
          ))}
        </div>
      </div>

      {years.map(year => (
        <div key={year} className="year-block" id={`year-${year}`}>
          <div className="year-header">
            <div className="year-number">{year}</div>
            <div className="year-meta">
              <h2>The Journey Continues</h2>
              <p>Exploring new horizons and ancient wonders</p>
            </div>
            <div className="passport-stamp">
              Year<br />{parseInt(year) - 2024}<br />★
            </div>
          </div>
          
          <div className="destinations-row">
            {groupedDestinations[year].map(dest => (
              <DestinationCard key={dest.id} dest={dest} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
