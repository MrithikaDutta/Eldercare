import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, MessageCircle, Footprints, ShoppingBag } from 'lucide-react';

export default function Hero() {
  return (
    <section className="ec-hero" aria-labelledby="ec-hero-title">
      <div className="ec-container ec-hero-grid">
        <div className="ec-hero-copy">
          <p className="ec-eyebrow"><HeartHandshake size={19} aria-hidden="true" /> Care. Connection. Companionship.</p>
          <h1 id="ec-hero-title">Growing older doesn't mean <span>growing alone.</span></h1>
          <p className="ec-lead">Find meaningful companionship and everyday support for yourself or someone you love.</p>
          <div className="ec-actions">
            <Link to="/services" className="ec-button ec-button-primary">Find a companion <ArrowRight size={20} aria-hidden="true" /></Link>
            <Link to="/about" className="ec-button ec-button-outline">Learn about ElderCare</Link>
          </div>
          <p className="ec-note">Non-medical companionship, centred on your needs.</p>
        </div>
        <div className="ec-hero-panel">
          <div className="ec-panel-mark"><HeartHandshake size={48} strokeWidth={1.5} aria-hidden="true" /></div>
          <p className="ec-eyebrow">Meaningful moments</p>
          <h2>Little things make a big difference.</h2>
          <div className="ec-panel-list">
            <div><MessageCircle aria-hidden="true" /><span>A friendly conversation</span></div>
            <div><Footprints aria-hidden="true" /><span>A walk together</span></div>
            <div><ShoppingBag aria-hidden="true" /><span>Help with everyday errands</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
