import { Mail } from "lucide-react";

export default function Header({ email }) {
  return (
    <header className="site-header">
      <div className="header-shell">
        <a href="#top" className="header-brand">
          <img src="/assets/mm-mark.svg" alt="MM logo" className="header-brand-logo" />
          <div className="brand-block">
            <p className="brand-name">Muhammad Malik</p>
            <p className="brand-subtitle">AI · Data · Automation · Digital Systems</p>
          </div>
        </a>

        <nav className="header-nav">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href={`mailto:${email}`} className="header-cta">
          <Mail size={16} />
          <span>Let's talk</span>
        </a>
      </div>
    </header>
  );
}