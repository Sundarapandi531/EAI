import '../styles/Timeline.css';

function Timeline() {
  const timelineData = [
    {
      year: '2025',
      title: 'September 11-12, 2025 | IIT Madras Research Park',
      description: 'Focus on industrial decarbonization with 400 startups, 150+ investors, and 350+ industry professionals. Four powerful sessions on decarbonization levers.'
    },
    {
      year: '2024',
      title: 'Advancing Climate Tech Ecosystem',
      description: 'Brought together key stakeholders exploring solutions for decarbonization and environmental sustainability. Featured tech transfer from universities and research organizations.'
    },
    {
      year: '2023',
      title: 'September 22-23, 2023 | IIT Madras Research Park',
      description: 'Two-day event with 500+ climate startups and 150+ investors. Organized by Energy Alternatives India (EAI) with Energy Consortium - IIT Madras.'
    },
    {
      year: '2022',
      title: 'November 25-26, 2022 | Chennai',
      description: "India's first climate startup event with 200+ startups and over 100 investors. The beginning of a movement."
    }
  ];

  return (
    <section className="timeline">
      <h2 className="section-title">Summit Journey</h2>
      <p className="section-subtitle">Growing stronger each year</p>
      <div className="timeline-container">
        {timelineData.map((item, index) => (
          <div key={index} className="timeline-item animate-on-scroll">
            <div className="timeline-year">{item.year}</div>
            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;