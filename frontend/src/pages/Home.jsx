import Hero from '../components/Hero';
import { Heart, Shield, Clock, Users, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const services = [
    {
      icon: <Heart />,
      title: "Personal Care",
      description: "Assistance with daily activities, bathing, grooming, and medication management.",
      color: "var(--primary-color)"
    },
    {
      icon: <Users />,
      title: "Companionship",
      description: "Social interaction, conversation, and emotional support for your loved ones.",
      color: "#6366f1"
    },
    {
      icon: <Shield />,
      title: "Medical Support",
      description: "Professional medical care and health monitoring by qualified staff.",
      color: "#8b5cf6"
    },
    {
      icon: <Clock />,
      title: "24/7 Availability",
      description: "Round-the-clock care services available whenever you need them.",
      color: "#f59e0b"
    }
  ];

  return (
    <div className="home">
      <Hero />
      
      {/* Services Grid Section */}
      <section className="services-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">What we offer</span>
            <h2>Tailored Care for Every Family</h2>
            <p>We provide a wide range of services designed to help seniors live fulfilling, independent lives at home.</p>
          </div>
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card-modern">
                <div className="card-icon" style={{ backgroundColor: service.color + '15', color: service.color }}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/services" className="card-link">
                  Learn more <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Highlights */}
      <section className="highlights-section section-padding bg-subtle">
        <div className="container">
          <div className="highlights-grid">
            <div className="highlights-image">
               <div className="image-stack">
                  <div className="stack-item item-1"></div>
                  <div className="stack-item item-2"></div>
               </div>
            </div>
            
            <div className="highlights-content">
              <span className="section-subtitle">Why Choose Us</span>
              <h2>A Legacy of Trusted Care</h2>
              <p className="lead">
                For over a decade, we've been the bridge between families and the highest quality care professionals.
              </p>
              
              <div className="features-checklist">
                <div className="check-item">
                  <div className="check-icon"><CheckCircle size={20} /></div>
                  <div className="check-text">
                    <h4>Vetted Professionals</h4>
                    <p>Every companion undergoes rigorous background checks and interviews.</p>
                  </div>
                </div>
                <div className="check-item">
                  <div className="check-icon"><CheckCircle size={20} /></div>
                  <div className="check-text">
                    <h4>Tailored Matching</h4>
                    <p>We match you with companions who share similar interests and personalities.</p>
                  </div>
                </div>
                <div className="check-item">
                  <div className="check-icon"><CheckCircle size={20} /></div>
                  <div className="check-text">
                    <h4>Real-time Updates</h4>
                    <p>Stay connected with daily logs and updates through our dashboard.</p>
                  </div>
                </div>
              </div>

              <Link to="/about" className="btn btn-primary">
                Explore Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="stats-banner">
        <div className="container">
          <div className="stats-grid-modern">
            <div className="stat-item-modern">
              <h3>500+</h3>
              <p>Happy Families</p>
            </div>
            <div className="stat-item-modern">
              <h3>120+</h3>
              <p>Care Experts</p>
            </div>
            <div className="stat-item-modern">
              <h3>98%</h3>
              <p>Satisfaction Rate</p>
            </div>
            <div className="stat-item-modern">
              <h3>15+</h3>
              <p>Cities Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Testimonials</span>
            <h2>Voices of Trust</h2>
          </div>
          
          <div className="testimonials-grid-modern">
            <div className="testimonial-card-modern">
              <div className="quote-icon">"</div>
              <p>The care team has been absolutely wonderful with my mother. They treat her with such kindness and respect. I couldn't ask for better care.</p>
              <div className="author-info">
                <div className="author-avatar">SJ</div>
                <div className="author-details">
                  <strong>Sarah Johnson</strong>
                  <span>Daughter of care recipient</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card-modern">
              <div className="quote-icon">"</div>
              <p>Professional, caring, and reliable. ElderCare has given our family peace of mind knowing dad is in good hands. The matching process was spot on.</p>
              <div className="author-info">
                <div className="author-avatar">MC</div>
                <div className="author-details">
                  <strong>Michael Chen</strong>
                  <span>Son of care recipient</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta section-padding">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to find the perfect companion?</h2>
            <p>Join thousands of families who trust ElderCare for their loved ones' well-being.</p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-white btn-large">Get Started Today</Link>
              <Link to="/contact" className="btn btn-outline-white btn-large">Contact Support</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;