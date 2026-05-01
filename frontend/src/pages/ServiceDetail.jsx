import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, MapPin, Clock, Phone, Mail, Calendar, 
  CheckCircle, Award, Shield, ArrowLeft, Heart, X, MessageSquare
} from 'lucide-react';

const ServiceDetail = () => {
  const { id } = useParams();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    const fetchProvider = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/service-providers/${id}/`);
        if (!response.ok) throw new Error('Provider not found');
        const data = await response.json();
        setProvider(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProvider();
  }, [id]);

  if (loading) return <div className="loading">Loading...</div>;

  if (!provider) {
    return (
      <div className="service-detail section-padding">
        <div className="container">
          <div className="not-found">
            <h2>Provider not found</h2>
            <Link to="/services" className="btn btn-primary">Back to Services</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      <div className="detail-hero">
         <div className="container">
            <Link to="/services" className="back-link">
               <ArrowLeft size={16} />
               Back to search
            </Link>
            <div className="detail-header-grid">
               <div className="provider-main-info">
                  <div className="badge-vetted">
                     <Shield size={14} />
                     Vetted Provider
                  </div>
                  <h1>{provider.username}</h1>
                  <p className="specialty-tag">Senior Care Specialist</p>
                  <div className="quick-meta">
                     <div className="meta-item">
                        <MapPin size={18} />
                        <span>{provider.city || 'Remote'}</span>
                     </div>
                     <div className="meta-item">
                        <Star size={18} fill="var(--secondary-500)" color="var(--secondary-500)" />
                        <span>4.9 (124 reviews)</span>
                     </div>
                  </div>
               </div>
               <div className="header-actions-modern">
                  <button className="btn btn-primary btn-large" onClick={() => setShowBookingForm(true)}>
                     <Calendar size={20} />
                     Book Appointment
                  </button>
                  <button className="btn btn-secondary btn-large">
                     <MessageSquare size={20} />
                     Send Message
                  </button>
               </div>
            </div>
         </div>
      </div>

      <div className="container">
         <div className="detail-content-layout">
            <div className="detail-main-column">
               <section className="detail-section">
                  <h3>About {provider.username}</h3>
                  <p className="bio-text">
                     {provider.bio || "Professional and compassionate care provider with a focus on senior well-being. Dedicated to maintaining dignity and independence for all clients."}
                  </p>
               </section>

               <section className="detail-section">
                  <h3>Services Offered</h3>
                  <div className="services-grid-mini">
                     <div className="service-tag-modern">
                        <CheckCircle size={16} />
                        <span>Personal Care</span>
                     </div>
                     <div className="service-tag-modern">
                        <CheckCircle size={16} />
                        <span>Medication Management</span>
                     </div>
                     <div className="service-tag-modern">
                        <CheckCircle size={16} />
                        <span>Companionship</span>
                     </div>
                     <div className="service-tag-modern">
                        <CheckCircle size={16} />
                        <span>Light Housekeeping</span>
                     </div>
                  </div>
               </section>

               <section className="detail-section">
                  <h3>Client Reviews</h3>
                  <div className="reviews-stack">
                     <div className="review-card-modern">
                        <div className="review-header">
                           <div className="reviewer-avatar">AJ</div>
                           <div className="reviewer-info">
                              <h4>Alice Johnson</h4>
                              <span>2 weeks ago</span>
                           </div>
                           <div className="review-rating-mini">
                              <Star size={14} fill="currentColor" /> 5.0
                           </div>
                        </div>
                        <p>Wonderful care for my father. Very attentive and patient.</p>
                     </div>
                  </div>
               </section>
            </div>

            <aside className="detail-sidebar-column">
               <div className="sidebar-widget">
                  <h4>Service Details</h4>
                  <div className="widget-rows">
                     <div className="widget-row">
                        <span className="label">Rate</span>
                        <span className="value">$25.00/hr</span>
                     </div>
                     <div className="widget-row">
                        <span className="label">Experience</span>
                        <span className="value">5+ Years</span>
                     </div>
                     <div className="widget-row">
                        <span className="label">Availability</span>
                        <span className="value">Mon - Fri</span>
                     </div>
                  </div>
               </div>

               <div className="sidebar-widget">
                  <h4>Certifications</h4>
                  <div className="cert-list-modern">
                     <div className="cert-item-modern">
                        <Award size={18} />
                        <span>CPR Certified</span>
                     </div>
                     <div className="cert-item-modern">
                        <Award size={18} />
                        <span>First Aid Certified</span>
                     </div>
                  </div>
               </div>

               <div className="sidebar-widget highlight-widget">
                  <Shield size={32} />
                  <h4>Verified Secure</h4>
                  <p>This provider has passed all background checks and is fully insured.</p>
               </div>
            </aside>
         </div>
      </div>

      {/* Reusing common modal logic or simplified version */}
      {showBookingForm && (
          <div className="modal-overlay-modern" onClick={() => setShowBookingForm(false)}>
              <div className="modal-content-modern" onClick={(e) => e.stopPropagation()}>
                  <div className="modal-header-modern">
                      <div className="modal-title">
                          <h3>Book {provider.username}</h3>
                      </div>
                      <button className="close-btn-modern" onClick={() => setShowBookingForm(false)}><X size={20} /></button>
                  </div>
                  <div className="modal-form-modern">
                      <p>Booking form would go here...</p>
                      <button className="btn btn-primary btn-full" onClick={() => setShowBookingForm(false)}>Close</button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default ServiceDetail;