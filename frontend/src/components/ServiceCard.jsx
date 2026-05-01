import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, Phone, Calendar, User, Mail, X, Shield, CheckCircle } from 'lucide-react';

const ServiceCard = ({ provider }) => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBookingChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setBookingError('');

    try {
      const accessToken = localStorage.getItem('access');
      if (!accessToken) {
        throw new Error('Please login to book a service provider');
      }

      const payload = {
        date: bookingData.date,
        time: bookingData.time,
        message: bookingData.message,
        service_provider: provider.id
      };

      const response = await fetch('http://localhost:8000/api/bookings/customer/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.detail || 'Booking failed');
      }

      setBookingSuccess(true);
      setTimeout(() => {
        setShowBookingModal(false);
        setBookingSuccess(false);
        setBookingData({ date: '', time: '', message: '' });
      }, 2000);

    } catch (error) {
      setBookingError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="provider-card-modern">
        <div className="card-top">
          <div className="avatar-wrapper">
             <div className="avatar-circle-modern">
                <User size={32} />
             </div>
             {provider.is_available && <div className="status-indicator online"></div>}
          </div>
          <div className="rating-badge">
            <Star size={14} fill="currentColor" />
            <span>4.9</span>
          </div>
        </div>
        
        <div className="card-body">
          <div className="provider-info-header">
            <h3>{provider.username}</h3>
            <div className="vetted-badge">
               <Shield size={12} />
               <span>Vetted</span>
            </div>
          </div>
          <p className="provider-category">Senior Care Specialist</p>
          
          <div className="provider-meta">
            <div className="meta-item">
              <MapPin size={14} />
              <span>{provider.city || 'Remote'}</span>
            </div>
            <div className="meta-item">
              <Clock size={14} />
              <span>$25/hr</span>
            </div>
          </div>
          
          <div className="provider-tags">
            <span className="tag-pill">Personal Care</span>
            <span className="tag-pill">Companionship</span>
          </div>
        </div>
        
        <div className="card-footer-modern">
           <Link to={`/service/${provider.id}`} className="btn-text">View Profile</Link>
           <button 
             onClick={() => setShowBookingModal(true)}
             className="btn btn-primary btn-sm"
             disabled={!provider.is_available}
           >
             Book Now
           </button>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="modal-overlay-modern" onClick={() => setShowBookingModal(false)}>
          <div className="modal-content-modern" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-modern">
              <div className="modal-title">
                 <h3>Book Appointment</h3>
                 <p>with {provider.username}</p>
              </div>
              <button 
                className="close-btn-modern"
                onClick={() => setShowBookingModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleBookingSubmit} className="modal-form-modern">
              {bookingError && <div className="alert error">{bookingError}</div>}
              {bookingSuccess && <div className="alert success">Booking successful!</div>}

              <div className="form-grid">
                <div className="form-group-modern">
                  <label>Preferred Date</label>
                  <input
                    type="date"
                    name="date"
                    value={bookingData.date}
                    onChange={handleBookingChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="form-group-modern">
                  <label>Preferred Time</label>
                  <input
                    type="time"
                    name="time"
                    value={bookingData.time}
                    onChange={handleBookingChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group-modern">
                <label>Message for Provider</label>
                <textarea
                  name="message"
                  value={bookingData.message}
                  onChange={handleBookingChange}
                  placeholder="Tell the provider about your specific needs..."
                  rows="3"
                />
              </div>

              <div className="modal-actions-modern">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowBookingModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isLoading}
                >
                  {isLoading ? 'Processing...' : 'Confirm Booking'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ServiceCard;