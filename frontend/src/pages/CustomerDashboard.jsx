import { useState, useEffect } from 'react';
import { 
  Calendar, Heart, Star, Clock, MessageSquare, Bell, Settings, 
  User, Shield, CheckCircle, AlertCircle, Phone, Mail, MapPin, Users,
  Search, Filter, Plus, CreditCard, Award, ArrowRight, TrendingUp
} from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';

const CustomerDashboard = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setUserData(user);
  }, []);

  const stats = [
    { label: 'Active Care', value: '2', icon: <Heart />, color: 'var(--primary-600)' },
    { label: 'Total Hours', value: '124', icon: <Clock />, color: '#6366f1' },
    { label: 'Upcoming', value: '3', icon: <Calendar />, color: '#f59e0b' },
    { label: 'Messages', value: '5', icon: <MessageSquare />, color: '#10b981' }
  ];

  const upcomingBookings = [
    { id: 1, provider: 'Sarah Wilson', service: 'Personal Care', date: 'May 15, 2025', time: '10:00 AM', status: 'confirmed' },
    { id: 2, provider: 'James Miller', service: 'Companionship', date: 'May 18, 2025', time: '2:00 PM', status: 'pending' }
  ];

  return (
    <div className="dashboard-layout">
      <DashboardSidebar userType="customer" />
      
      <main className="dashboard-main">
        <header className="dashboard-header-modern">
          <div className="header-info">
            <h1>Welcome back, {userData?.first_name || 'User'}!</h1>
            <p>Your loved ones are in good hands. Here's what's happening today.</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary">
              <Plus size={20} />
              Book New Service
            </button>
          </div>
        </header>

        <section className="stats-grid-dashboard">
          {stats.map((stat, index) => (
            <div key={index} className="stat-widget">
              <div className="widget-icon" style={{ color: stat.color, backgroundColor: stat.color + '15' }}>
                {stat.icon}
              </div>
              <div className="widget-info">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
              <div className="widget-trend">
                <TrendingUp size={16} />
                <span>+12%</span>
              </div>
            </div>
          ))}
        </section>

        <div className="dashboard-content-grid">
          <div className="content-left">
            <section className="dashboard-card-modern">
              <div className="card-header">
                <h2>Upcoming Care Sessions</h2>
                <button className="text-btn">View All</button>
              </div>
              <div className="bookings-list-modern">
                {upcomingBookings.map(booking => (
                  <div key={booking.id} className="booking-row">
                    <div className="provider-info-mini">
                      <div className="avatar-placeholder">{booking.provider[0]}</div>
                      <div>
                        <h4>{booking.provider}</h4>
                        <p>{booking.service}</p>
                      </div>
                    </div>
                    <div className="booking-time-info">
                      <div className="time-item">
                        <Calendar size={14} />
                        <span>{booking.date}</span>
                      </div>
                      <div className="time-item">
                        <Clock size={14} />
                        <span>{booking.time}</span>
                      </div>
                    </div>
                    <div className={`status-pill ${booking.status}`}>
                      {booking.status}
                    </div>
                    <button className="icon-btn">
                      <ArrowRight size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="dashboard-card-modern">
              <div className="card-header">
                <h2>Recent Activity</h2>
              </div>
              <div className="activity-timeline">
                <div className="activity-item-modern">
                  <div className="activity-icon-wrapper success"><CheckCircle size={16} /></div>
                  <div className="activity-text">
                    <p><strong>Sarah Wilson</strong> completed the morning session.</p>
                    <span>2 hours ago</span>
                  </div>
                </div>
                <div className="activity-item-modern">
                  <div className="activity-icon-wrapper info"><Bell size={16} /></div>
                  <div className="activity-text">
                    <p>New message from <strong>James Miller</strong>.</p>
                    <span>5 hours ago</span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="content-right">
            <section className="dashboard-card-modern highlight-card">
              <h3>Quick Support</h3>
              <p>Need help with a booking or have questions about our services?</p>
              <button className="btn btn-white btn-full">Chat with Support</button>
            </section>

            <section className="dashboard-card-modern">
              <div className="card-header">
                <h3>My Companions</h3>
              </div>
              <div className="companions-mini-list">
                <div className="companion-item-mini">
                   <div className="avatar-placeholder">SW</div>
                   <div className="companion-info">
                      <h4>Sarah Wilson</h4>
                      <div className="rating-mini"><Star size={12} fill="currentColor" /> 4.9</div>
                   </div>
                </div>
                <div className="companion-item-mini">
                   <div className="avatar-placeholder">JM</div>
                   <div className="companion-info">
                      <h4>James Miller</h4>
                      <div className="rating-mini"><Star size={12} fill="currentColor" /> 4.8</div>
                   </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomerDashboard;