import React from "react";
import "./Home.css";
import About from "./About";


const Home = () => {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="glow-bg"></div>

        <h1 className="hero-title">NEXORA</h1>

        <p className="hero-sub">
          “Where ideas evolve into experiences — step into the next era.”
        </p>
        
        <br />

        {/* Action Buttons */}
        
        <div className="hero-actions">
          <button className="btn-outline">Explore Events</button>
          <button className="btn-solid">Learn More</button>
        </div>
        <br />

        {/* Pointer words */}
        <div className="hero-tags">
          <span>Innovate</span>
          <span>Create</span>
          <span>Inspire</span>
        </div>

        {/* Existing design elements */}
        <div className="circles">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="circle"></span>
          ))}
        </div>

        <div className="stars">
          {Array.from({ length: 28 }).map((_, i) => (
            <span key={i} className="star"></span>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
