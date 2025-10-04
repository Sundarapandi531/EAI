import '../styles/Stats.css';

function Stats() {
  const stats = [
    { number: '400+', label: 'Climate Startups' },
    { number: '150+', label: 'Investors & VCs' },
    { number: '350+', label: 'Industry Professionals' },
    { number: '4th', label: 'Annual Edition' }
  ];

  return (
    <section className="stats">
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card animate-on-scroll">
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;