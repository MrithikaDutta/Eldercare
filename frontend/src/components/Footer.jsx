import { Heart, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-column brand-col">
            <Link to="/" className="footer-logo">
              <Heart className="logo-icon" fill="currentColor" />
              <span>ElderCare</span>
            </Link>
            <p className="footer-description">
              Elevating senior care through compassion and technology. We connect families with professional companions to ensure your loved ones thrive at home.
            </p>
          </div>
          
          <div className="footer-column">
            <h3>Company</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              <li><Link to="/services?category=personal">Personal Care</Link></li>
              <li><Link to="/services?category=companion">Companionship</Link></li>
              <li><Link to="/services?category=medical">Medical Support</Link></li>
              <li><Link to="/services?category=household">Household Help</Link></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Support</h3>
            <ul>
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/safety">Safety Center</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="footer-copyright">
              <p>&copy; {currentYear} ElderCare Companions. All rights reserved.</p>
              <div className="footer-bottom-links">
                <Link to="/cookies">Cookies</Link>
                <Link to="/accessibility">Accessibility</Link>
              </div>
            </div>
            
            <div className="social-links-bottom">
              <a href="#" className="social-icon-sm" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" className="social-icon-sm" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" className="social-icon-sm" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" className="social-icon-sm" aria-label="LinkedIn"><Linkedin size={18} /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;