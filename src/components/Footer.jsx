import React from "react";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-col brand-col">
            <div className="brand-icon">🌿</div>
            <div className="brand">FloraVision.</div>
            <p>
              From lush indoor greens to vibrant outdoor plants — delivered with
              care and style for your space.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>Home</li>
              <li>Learn Curiosity</li>
              <li>Shop</li>
              <li>About</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>For every Update</h4>
            <div className="newsletter">
              <input type="email" placeholder="Email Here" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>FloraVision. All right reserved</span>
          <div className="socials">
            <span>FB</span>
            <span>TW</span>
            <span>LI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
