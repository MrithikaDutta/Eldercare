import { useState, useEffect } from 'react';
import { 
  Calendar, Users, Star, DollarSign, Clock, MessageSquare, 
  Bell, Settings, TrendingUp, CheckCircle, AlertCircle, 
  Phone, Mail, MapPin, Award, Heart, Shield, User, Plus, ArrowRight
} from 'lucide-react';
import DashboardSidebar from '../components/DashboardSidebar';

const ProviderDashboard = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setUserData(user);
  }, []);

  const stats = [
    { label: 'Total Earnings', value: '$4,250', icon: <DollarSign />, color: '#10b981' },
    { label: 'Active Clients', value: '8', icon: <Users />, color: 'var(--primary-600)' },
    { label: 'Avg Rating', value: '4.9', icon: <Star />, color: '#f59e0b' },
    { label: 'Hours Worked', value: '160', icon: <Clock />, color: '#6366f1' }
  ];

  const pendingRequests = [
    { id: 1, client: 'Robert Fox', service: 'Companionship', date: 'May 16, 2025', time: '9:00 AM' },
    { id: 2, client: 'Jane Cooper', service: 'Personal Care', date: 'May 17, 2025', time: '11:30 AM' }
  ];

  return (
    <div className="dashboard-layout">
      <DashboardSidebar userType="provider" />
      
      <main className="dashboard-main">
        <header className="dashboard-header-modern">
          <div className="header-info">
            <h1>Provider Dashboard</h1>
            <p>Hello {userData?.first_name || 'Provider'}, you have 2 new service requests today.</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary">
              <Plus size={20} />
              Manage Services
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
                <span>+8%</span>
              </div>
            </div>
          ))}
        </section>

        <div className="dashboard-content-grid">
          <div className="content-left">
            <section className="dashboard-card-modern">
              <div className="card-header">
                <h2>New Service Requests</h2>
                <span className="badge-count">2 New</span>
              </div>
              <div className="requests-list-modern">
                {pendingRequests.map(request => (
                  <div key={request.id} className="request-row">
                    <div className="client-info-mini">
                      <div className="avatar-placeholder">{request.client[0]}</div>
                      <div>
                        <h4>{request.client}</h4>
                        <p>{request.service}</p>
                      </div>
                    </div>
                    <div className="request-time-info">
                      <div className="time-item">
                        <Calendar size={14} />
                        <span>{request.date}</span>
                      </div>
                      <div className="time-item">
                        <Clock size={14} />
                        <span>{request.time}</span>
                      </div>
                    </div>
                    <div className="request-actions">
                      <button className="btn-small btn-secondary">Decline</button>
                      <button className="btn-small btn-primary">Accept</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="dashboard-card-modern">
              <div className="card-header">
                <h2>Performance Overview</h2>
              </div>
              <div className="performance-chart-placeholder">
                 <div className="placeholder-text">Earnings & Hours Chart</div>
              </div>
            </section>
          </div>

          <div className="content-right">
            <section className="dashboard-card-modern status-card-modern">
              <div className="card-header">
                <h3>Availability</h3>
              </div>
              <div className="availability-toggle">
                <div className="status-indicator online"></div>
                <span>Accepting New Clients</span>
                <button className="toggle-btn active"></button>
              </div>
            </section>

            <section className="dashboard-card-modern">
              <div className="card-header">
                <h3>Upcoming Schedule</h3>
              </div>
              <div className="mini-schedule">
                 <div className="schedule-item-mini">
                    <div className="date-box">
                       <span className="day">15</span>
                       <span className="month">MAY</span>
                    </div>
                    <div className="schedule-info">
                       <h4>Robert Fox</h4>
                       <p>9:00 AM - 12:00 PM</p>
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

export default ProviderDashboard;