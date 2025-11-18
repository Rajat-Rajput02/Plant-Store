import React from "react";

const BestProduct = () => {
  return (
    <section className="best-product-section">
      <h2 className="section-title centered">Our Best 02</h2>

      <div className="best-product-grid">
        <div className="best-product-image">
          <img
            src="https://images.unsplash.com/photo-1593482892290-f54927ae1bb4?q=80&w=500&h=600"
            alt="Divi - Small And Best O2 Plants For Interiors"
            loading="lazy"
          />
        </div>

        <div className="best-product-content">
          <h3>Divi - Small And Best O2 Plants For Interiors</h3>
          <p>
            Divi, a compact and efficient O2-producing plant, is perfect for
            enhancing indoor air quality. Its low-maintenance nature and
            attractive foliage make it an ideal choice for any interior space,
            effortlessly blending beauty with functionality.
          </p>
          <p>
            Known for its resilience and adaptability, Divi thrives in various
            lighting conditions and requires minimal care. This makes it a
            reliable and aesthetically pleasing addition to your home or office,
            promoting a healthier and more breathable environment.
          </p>
          <button className="btn primary">Learn More →</button>
        </div>
      </div>

      <div className="pagination-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
      </div>
    </section>
  );
};

export default BestProduct;
