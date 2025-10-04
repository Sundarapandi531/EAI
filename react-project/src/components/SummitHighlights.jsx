import '../styles/SummitHighlights.css';

function SummitHighlights() {
  const highlights = [
    {
      icon: '🚀',
      title: 'Startup Showcase',
      description: 'Connect with 400+ innovative climate tech startups addressing industrial decarbonization, renewable energy, circular economy, and sustainable solutions.'
    },
    {
      icon: '💰',
      title: 'Investor Connect',
      description: 'Meet 150+ venture capitalists and angel investors including Chennai Angels, Campus Angels, and leading investment groups actively funding climate innovation.'
    },
    {
      icon: '🏭',
      title: 'Industry Partnership',
      description: 'Engage with 350+ senior industry professionals seeking climate solutions, partnerships, and decarbonization strategies for their organizations.'
    },
    {
      icon: '🎓',
      title: 'Research Ecosystem',
      description: 'Connect with IIT Madras Research Park and the broader innovation ecosystem. Access tech transfer opportunities and cutting-edge research.'
    },
    {
      icon: '💡',
      title: 'Expert Insights',
      description: 'Learn from panel discussions, expert talks, and sessions focused on industrial decarbonization, climate finance, and sustainable business models.'
    },
    {
      icon: '🤝',
      title: 'Networking',
      description: 'Build meaningful connections through startup snapshots, investor meetings, and dedicated networking sessions across two power-packed days.'
    }
  ];

  return (
    <section className="summit-highlights" id="summit">
      <h2 className="section-title">Why CLIMAFIX Summit?</h2>
      <p className="section-subtitle">
        India's premier platform for climate startup innovation and investment
      </p>
      <div className="highlights-grid">
        {highlights.map((highlight, index) => (
          <div key={index} className="highlight-card animate-on-scroll">
            <div className="highlight-icon">{highlight.icon}</div>
            <h3>{highlight.title}</h3>
            <p>{highlight.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SummitHighlights;
