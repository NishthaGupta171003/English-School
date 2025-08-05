import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container text-center">
        {/* Top row: Main navigation */}
        <h5 className="mb-3">Footer</h5>
        <div className="mb-3">
          <Link to="/about" className="text-light mx-2">About Us</Link>|
          <Link to="/admissions" className="text-light mx-2">Admissions</Link>|
          <Link to="/programs" className="text-light mx-2">Programs</Link>|
          <Link to="/contact" className="text-light mx-2">Contact</Link>
        </div>

        {/* Middle row: Policies */}
        <div className="mb-3">
          <Link to="/privacy" className="text-light mx-2">Privacy Policy</Link>|
          <Link to="/terms" className="text-light mx-2">Terms & Conditions</Link>
        </div>

        {/* Bottom row: Social media */}
        <div>
          <span className="me-2">Follow Us:</span>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-light mx-1">
            Facebook
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-light mx-1">
            Instagram
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-light mx-1">
            YouTube
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
