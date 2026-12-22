const skills = [
  { name: "Python", level: 75 },
  { name: "Java", level: 55 },
  { name: "SQL", level: 70 },
  { name: "HTML", level: 85 },
  { name: "CSS", level: 75 },
  { name: "JavaScript", level: 65 },
  { name: "React", level: 50 },
  { name: "Data Analysis", level: 70 }
];

function Skills() {
  return (
    <section className="page">
      <h1>My Technical Skills</h1>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>{skill.name}</h3>

            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>

            <p>{skill.level}%</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;