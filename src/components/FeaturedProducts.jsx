import React from "react";

const FeaturedProducts = () => {
  return (
    <section className="featured-section">
      <div className="container">
        <h2 className="section-title centered">Our Trendy plants</h2>

        <div className="featured-grid">
          {/* Left plant card */}
          <div className="featured-plant left-plant">
            <img
              src="https://images.unsplash.com/photo-1592150621744-aca64f48394a?q=80&w=500&h=700"
              alt="Plantain Lilies"
              className="featured-plant-img"
              loading="lazy"
            />
          </div>

          {/* Center cards */}
          <div className="featured-cards">
            <div className="featured-card">
              <h3>For Your Desks Decorations</h3>
              <p>
                Transform your workspace with these beautiful and
                low-maintenance plants that are perfect for desks and small
                spaces.
              </p>
              <div className="price">Rs. 599/-</div>
              <div className="card-actions">
                <button className="btn small">Explore</button>
                <button className="btn-icon">+</button>
              </div>
            </div>

            <div className="featured-card">
              <h3>For Your Desks Decorations</h3>
              <p>
                A curated collection of elegant and vibrant plants to bring
                freshness and life to your workspace.
              </p>
              <div className="price">Rs. 399/-</div>
              <div className="card-actions">
                <button className="btn small">Explore</button>
                <button className="btn-icon">+</button>
              </div>
            </div>
          </div>

          {/* Right plant card */}
          <div className="featured-plant right-plant">
            <img
              src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=500&h=700"
              alt="Swiss cheese Plant"
              className="featured-plant-img"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
