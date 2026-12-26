import { Link } from 'react-router-dom';
import '../eldercare.css';

export default function Footer() {
  return (
    <footer className="ec-footer">
      <div className="ec-footer-container">

        <div className="ec-footer-brand">
          <Link to="/" aria-label="ElderCare home">
            <img
              src="/eldercare-brand.png"
              alt="ElderCare"
            />
          </Link>

          <p>
            Meaningful companionship, everyday support,
            and human connection for older adults.
          </p>
        </div>

        <div className="ec-footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/services">Find a companion</Link>
        </div>

        <div className="ec-footer-links">
          <h3>Get started</h3>
          <Link to="/register">Create an account</Link>
          <Link to="/login">Sign in</Link>
        </div>

      </div>

      <div className="ec-footer-bottom">
        <p>
          © {new Date().getFullYear()} ElderCare.
          All rights reserved.
        </p>

        <p>Non-medical companionship services.</p>
      </div>
    </footer>
  );
}