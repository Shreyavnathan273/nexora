import React from "react";
import "./About.css";


const About = () => {
return (
<section className="about-section" id="about">
<div className="about-container">
<h2 className="about-title">About Nexora</h2>


<p className="about-text">
Nexora is a creative technology space where innovation meets design.
We focus on building digital experiences that are modern, meaningful,
and future‑ready.
</p>


<p className="about-text">
From web applications to interactive platforms, our goal is to turn
complex ideas into elegant solutions that inspire users and empower
businesses.
</p>


<div className="about-highlights">
<div className="highlight-card">🚀 Innovation Driven</div>
<div className="highlight-card">🎯 User Focused</div>
<div className="highlight-card">⚡ Modern Technology</div>
<div className="highlight-card">🛡 Reliable Solutions</div>
</div>
</div>
</section>
);
};


export default About;