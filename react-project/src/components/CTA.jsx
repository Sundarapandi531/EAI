import '../styles/CTA.css';

function CTA() {
  return (
    <section className="cta-section">
      <h2>Be Part of India's Climate Revolution</h2>
      <p>Join us at the next CLIMAFIX Summit and shape the future of climate innovation</p>
      <div className="cta-buttons">
        <a href="mailto:ask@climafix.in" className="btn btn-primary">
          Register Your Interest
        </a>
        <a href="#summit" className="btn btn-secondary">
          View Past Summits
        </a>
      </div>
    </section>
  );
}

export default CTA;