const projects = [
  {
    title: "AI Tools Explorer",
    description: "A website to explore AI tools and their pricing.",
    tech: "HTML, CSS, JavaScript, Python"
  },
  {
    title: "Customer Churn Prediction",
    description: "A machine learning project to predict customer churn.",
    tech: "Python, Pandas, Machine Learning"
  },
  {
    title: "Titanic Data Analysis",
    description: "Exploratory data analysis of Titanic passengers.",
    tech: "Python, Pandas, Matplotlib"
  }
];

function Projects() {
  return (
    <section className="page">
      <h1>My Projects</h1>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <p><strong>Technologies:</strong> {project.tech}</p>
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;