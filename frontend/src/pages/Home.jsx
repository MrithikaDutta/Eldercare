import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Footprints, ShoppingBag, BookOpen, UsersRound, LayoutDashboard, Info, HeartHandshake } from 'lucide-react';
import Hero from '../components/Hero';
import '../eldercare.css';

const activities = [
  { Icon: MessageCircle, title: 'Social companionship', description: 'Share conversations, stories and meaningful time together.' },
  { Icon: Footprints, title: 'Walks and outings', description: 'Enjoy gentle walks and everyday outings with company.' },
  { Icon: ShoppingBag, title: 'Everyday assistance', description: 'Find company for shopping and routine errands.' },
  { Icon: BookOpen, title: 'Hobbies and recreation', description: 'Spend time reading, playing games or enjoying shared interests.' },
];

export default function Home() {
  const loggedIn = Boolean(localStorage.getItem('access'));
  const simpleActions = [
    { Icon: UsersRound, title: 'Find a companion', description: 'Browse companions and services.', to: '/services' },
    { Icon: LayoutDashboard, title: 'My account', description: loggedIn ? 'Open your dashboard.' : 'Log in to your account.', to: loggedIn ? '/dashboard' : '/login' },
    { Icon: Info, title: 'About ElderCare', description: 'Learn more about this service.', to: '/about' },
  ];

  return (
    <div className="ec-home">
      <div className="ec-standard-home">
        <Hero />
        <section className="ec-section ec-container" aria-labelledby="ec-activities-title">
          <p className="ec-eyebrow">Everyday support</p>
          <h2 id="ec-activities-title">Companionship for the moments that matter.</h2>
          <p className="ec-section-intro">Explore the kinds of non-medical support ElderCare is designed for.</p>
          <div className="ec-activity-grid">
            {activities.map(({ Icon, title, description }) => (
              <article className="ec-activity" key={title}>
                <div className="ec-activity-icon"><Icon size={26} aria-hidden="true" /></div>
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
          <Link to="/services" className="ec-text-link">Browse available services <ArrowRight size={18} aria-hidden="true" /></Link>
        </section>
        <section className="ec-how" aria-labelledby="ec-how-title">
          <div className="ec-container ec-section">
            <p className="ec-eyebrow">Getting started</p>
            <h2 id="ec-how-title">Start with a simple step.</h2>
            <div className="ec-steps">
              <article><span>01</span><h3>Explore</h3><p>Browse available companion services.</p></article>
              <article><span>02</span><h3>Learn more</h3><p>Review the service details to see what suits your needs.</p></article>
              <article><span>03</span><h3>Join ElderCare</h3><p>Create an account or log in to get started.</p></article>
            </div>
            <Link to={loggedIn ? '/dashboard' : '/register'} className="ec-button ec-button-primary">{loggedIn ? 'Open dashboard' : 'Create an account'} <ArrowRight size={20} aria-hidden="true" /></Link>
          </div>
        </section>
        <section className="ec-container ec-section">
          <div className="ec-join">
            <HeartHandshake size={42} strokeWidth={1.5} aria-hidden="true" />
            <div><h2>Make a difference in someone's day.</h2><p>Interested in offering companionship? Create an account to get started.</p></div>
            <Link to={loggedIn ? '/dashboard' : '/register'} className="ec-button ec-button-white">{loggedIn ? 'My dashboard' : 'Become a companion'} <ArrowRight size={20} aria-hidden="true" /></Link>
          </div>
        </section>
      </div>
      <section className="ec-simple-home ec-container" aria-labelledby="ec-simple-title">
        <p className="ec-eyebrow">Welcome to ElderCare</p>
        <h1 id="ec-simple-title">How can we help you today?</h1>
        <p>Choose one of the options below.</p>
        <div className="ec-simple-actions">
          {simpleActions.map(({ Icon, title, description, to }) => (
            <Link key={to} to={to} className="ec-simple-action">
              <Icon size={34} aria-hidden="true" />
              <div><h2>{title}</h2><p>{description}</p></div>
              <ArrowRight size={26} aria-hidden="true" />
            </Link>
          ))}
        </div>
        {!loggedIn && <Link to="/register" className="ec-text-link">New to ElderCare? Create an account</Link>}
      </section>
    </div>
  );
}
