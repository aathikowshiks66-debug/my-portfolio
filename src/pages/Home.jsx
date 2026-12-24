import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <h3>Hello, I'm</h3>

        <h1>Aadhi Kowshik</h1>

        <h2>AI & Data Science Student</h2>

        <p>
          I'm passionate about Artificial Intelligence, Data Science,
          and Web Development. I enjoy learning new technologies
          and building projects that solve real-world problems.
        </p>

        <div className="home-buttons">

          <a href="/resume.pdf" download className="btn">
            Download Resume
          </a>

          <Link to="/projects" className="btn secondary">
            Explore Projects
          </Link>

        </div>
      </div>
    </section>
  );
}

export default Home;