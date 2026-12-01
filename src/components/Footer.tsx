import { useReducedMotion } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';
import { Reveal } from './motion/Reveal';
import './Footer.css';

const Footer = () => {
  const reducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const links = [
    { id: 'home', label: 'About' },
    { id: 'projects', label: 'Work' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="footer">
      <Reveal className="footer-inner" y={16} amount={0.2}>
        <div className="footer-brand">
          <span className="footer-mark" aria-hidden="true">
            HE
          </span>
          <div className="footer-identity">
            <span className="footer-name">Hager Essam</span>
            <span className="footer-role">Software Engineer &amp; Full-Stack Developer</span>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              className="footer-link"
              onClick={() => scrollTo(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="footer-meta">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Hager Essam
          </p>
          <p className="footer-built">Designed &amp; built with React</p>
          <button type="button" className="footer-top" onClick={scrollToTop}>
            Back to top
            <FaArrowUp aria-hidden="true" />
          </button>
        </div>
      </Reveal>
    </footer>
  );
};

export default Footer;
