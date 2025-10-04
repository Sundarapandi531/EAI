import '../styles/Footer.css';

function Footer() {
  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Summit', href: '#summit' },
    { name: 'About', href: '#about' },
    { name: 'Blog', href: '#' },
    { name: 'Videos', href: '#' },
    { name: 'CLIMAFIX500', href: '#' },
    { name: 'Climate Innovations', href: '#' }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-links">
          {footerLinks.map((link, index) => (
            <a key={index} href={link.href}>{link.name}</a>
          ))}
        </div>
        <p className="footer-copyright">
          © 2025 CLIMAFIX. Organized by Energy Alternatives India (EAI). All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;