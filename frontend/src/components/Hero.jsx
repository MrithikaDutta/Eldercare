import { ArrowRight, Search, Heart, Shield, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <Heart size={16} fill="currentColor" />
            <span>Trusted by 500+ Families</span>
          </div>
          <h1>Compassionate Care for Your <span>Loved Ones</span></h1>
          <p>
            Connect with professional companions who provide more than just care—they provide connection, dignity, and peace of mind.
          </p>
          
          <div className="hero-actions">
            <Link to="/services" className="btn btn-primary btn-large">
              Find a Companion
              <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn btn-secondary btn-large">
              How it Works
            </Link>
          </div>

          <div className="hero-trust">
            <div className="trust-item">
              <Shield size={20} />
              <span>Vetted & Insured</span>
            </div>
            <div className="trust-item">
              <Clock size={20} />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-wrapper">
            <div className="main-image">
               {/* Placeholder for a high-quality image background */}
               <div className="image-placeholder">
                  <Heart size={120} color="var(--primary-200)" />
               </div>
            </div>
            <div className="floating-card stat-card">
              <div className="card-icon">
                <Heart fill="white" />
              </div>
              <div className="card-info">
                <strong>4.9/5</strong>
                <span>Average Rating</span>
              </div>
            </div>
            <div className="floating-card user-card">
              <div className="user-avatars">
                <div className="avatar"></div>
                <div className="avatar"></div>
                <div className="avatar"></div>
              </div>
              <span>Join 2k+ Users</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;