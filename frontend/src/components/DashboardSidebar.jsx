import { 
  LayoutDashboard, 
  Calendar, 
  MessageSquare, 
  User, 
  Settings, 
  Heart, 
  Shield, 
  LogOut,
  Bell,
  Star
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';

const DashboardSidebar = ({ userType }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const commonLinks = [
    { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/dashboard' },
    { icon: <Calendar size={20} />, label: 'Bookings', path: '/dashboard/bookings' },
    { icon: <MessageSquare size={20} />, label: 'Messages', path: '/dashboard/messages' },
  ];

  const customerLinks = [
    ...commonLinks,
    { icon: <Heart size={20} />, label: 'My Companions', path: '/dashboard/companions' },
    { icon: <Star size={20} />, label: 'Reviews', path: '/dashboard/reviews' },
  ];

  const providerLinks = [
    ...commonLinks,
    { icon: <Shield size={20} />, label: 'My Services', path: '/dashboard/services' },
    { icon: <Bell size={20} />, label: 'Requests', path: '/dashboard/requests' },
  ];

  const links = userType === 'customer' ? customerLinks : providerLinks;

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-brand">
        <Heart className="logo-icon" fill="currentColor" />
        <span>ElderCare</span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <p className="nav-label">Main Menu</p>
          {links.map((link, index) => (
            <NavLink 
              key={index} 
              to={link.path} 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="nav-group">
          <p className="nav-label">Account</p>
          <NavLink to="/profile" className="sidebar-link">
            <User size={20} />
            <span>Profile</span>
          </NavLink>
          <NavLink to="/settings" className="sidebar-link">
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-button">
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;