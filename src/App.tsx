import React from "react";
import "./App.css";
import { barbieEvents } from "./data/barbieevents";
import barbieLogo from "./assets/barbie-logo.png";

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="header">
        <img src={barbieLogo} alt="Barbie Logo" className="logo" />
        <h1 className="heading">Barbie Timeline</h1>
      </header>

      <div className="timeline">
        {barbieEvents.map((event) => (
          <div key={event.id} className="marker">
            <span className="year">{event.year}</span>
            <span className="dot"></span>
            <div className="marker-content">
              <img src={event.image} alt={event.title} />
              <div>
                <div className="title">{event.title}</div>
                <div className="marker-description">{event.description}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
