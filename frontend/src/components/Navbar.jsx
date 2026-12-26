import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Accessibility, Menu, X, LogOut, LayoutDashboard, UserRound } from 'lucide-react';
import '../eldercare.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [simple, setSimple] = useState(() => localStorage.getItem('eldercare-mode') === 'simple');
  const location = useLocation();
  const navigate = useNavigate();
  const loggedIn = Boolean(localStorage.getItem('access'));
  const close = () => setOpen(false);

  useEffect(() => {
    document.documentElement.dataset.ecMode = simple ? 'simple' : 'standard';
    localStorage.setItem('eldercare-mode', simple ? 'simple' : 'standard');
  }, [simple]);

  const logout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    close();
    navigate('/login', { replace: true });
  };

  const links = loggedIn
    ? [{ to: '/services', label: 'Find a companion' }, { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard }, { to: '/profile', label: 'Profile', Icon: UserRound }]
    : [{ to: '/', label: 'Home' }, { to: '/services', label: 'Find a companion' }, { to: '/about', label: 'About' }];

  return (
    <header className="ec-header">
      <nav className="ec-nav" aria-label="Main navigation" onKeyDown={(event) => { if (event.key === 'Escape') close(); }}>
        <Link to="/" className="ec-brand" onClick={close}>
          <img src="/eldercare-brand.png" alt="ElderCare home" width="190" height="53" />
        </Link>
        <button className="ec-mode" type="button" aria-pressed={simple} onClick={() => setSimple(value => !value)}>
          <Accessibility size={21} aria-hidden="true" />
          <span>Simple mode{simple ? ' · On' : ''}</span>
        </button>
        <button className="ec-menu-toggle" type="button" aria-expanded={open} aria-controls="ec-nav-links" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(value => !value)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <div id="ec-nav-links" className={`ec-nav-links${open ? ' ec-is-open' : ''}`} key={location.pathname}>
          {links.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={close} className={({ isActive }) => `ec-nav-link${isActive ? ' ec-active' : ''}`}>
              {Icon && <Icon size={18} aria-hidden="true" />}{label}
            </NavLink>
          ))}
          {loggedIn ? (
            <button type="button" className="ec-button ec-button-outline" onClick={logout}><LogOut size={18} aria-hidden="true" /> Sign out</button>
          ) : (
            <div className="ec-nav-auth">
              <Link to="/login" className="ec-nav-link" onClick={close}>Log in</Link>
              <Link to="/register" className="ec-button ec-button-primary" onClick={close}>Join now</Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
