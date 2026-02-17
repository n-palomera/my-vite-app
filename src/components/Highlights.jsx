import React from 'react';
import './Highlights.css';

function Highlights() {
  return (
    <section className="highlights-section">
      <h2>Highlights</h2>
      <h3 className="values-heading">Remember to live out our values</h3>
      <ol className="values-list">
        <li>Relentless Learning and Growth</li>
        <li>Creative Problem Solving</li>
        <li>Curiosity-Driven Exploration</li>
      </ol>
      
      <h3 className="events-heading">Upcoming Events</h3>
      <ul className="events-list">
        <li><strong>Feb 7:</strong> Employee Hack-a-ston</li>
        <li><strong>Mar 7:</strong> Food Bank Volunteering</li>
        <li><strong>Apr 4:</strong> Company Retreat</li>
      </ul>
    </section>
  );
}

export default Highlights;
