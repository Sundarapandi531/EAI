import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="summit-badge">🌍 India's Largest Climate Summit</div>
        <h1>CLIMAFIX SUMMIT</h1>
        <p className="subtitle">Driving Climate Innovation & Industrial Decarbonization</p>
        <p className="description">
          Where 400+ Climate Startups Meet 150+ Investors to Shape a Sustainable Future
        </p>
        <div className="cta-buttons">
          <a href="#summit" className="btn btn-primary">Explore Summit 2025</a>
          <a href="#about" className="btn btn-secondary">Learn More</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;