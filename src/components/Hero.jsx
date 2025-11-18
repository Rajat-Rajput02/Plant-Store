import React from "react";

const Hero = () => {
  return (
    <header className="hero">
      <div className="hero-inner container">
        <nav className="nav">
          <div className="brand">FloraVision.</div>
          <ul className="nav-links">
            <li>Home</li>
            <li>Plants Type</li>
            <li>More</li>
            <li>Contact</li>
          </ul>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">Earth's Exhale</h1>
            <p className="hero-sub">
              “Earth's Exhale” symbolizes the purity and vitality of the Earth's
              natural environment and its essential role in sustaining life.
            </p>

            <div className="cta-row">
              <button className="btn primary">Buy Now</button>
              <button className="btn ghost">See Demo</button>
            </div>

            <div className="testimonial-card">
              <div className="avatar">RH</div>
              <div className="testimonial-text">
                <strong>Rosine Hemil</strong>
                <p>
                  I can't express how beautiful these plants are — they
                  transformed my workspace.
                </p>
              </div>
            </div>
          </div>

          <aside className="hero-side">
            <div className="feature-card">
              <div className="plant-preview">
                <img
                  src="https://img.freepik.com/premium-photo/photo-indoor-plants-chinese-evergreen-aglaonema-white-pot-isolated-white-background_1077802-122584.jpg"
                  alt="Aglaonema plant"
                  className="plant-img"
                  loading="lazy"
                />
              </div>

              <div className="feature-info">
                <div className="plant-name">Aglaonema plant</div>
                <div className="plant-type">Indoor Plant</div>
                <button className="btn small">Buy Now</button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </header>
  );
};

export default Hero;
