import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("Please fill in all fields.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setStatus("Please enter a valid email address.");
      return;
    }

    setStatus("Thank you! Your form has been submitted.");

    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section className="page">
      <h1>Contact Me</h1>

      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit">Send Message</button>

        {status && <p className="form-status">{status}</p>}
      </form>

      <div className="contact-details">
        <p>
          Email:{" "}
          <a href="mailto:aathikowshiks66@gmail.com">
            aathikowshiks66@gmail.com
          </a>
        </p>

        <p>
          GitHub:{" "}
          <a
            href="https://github.com/aathikowshiks66-debug"
            target="_blank"
            rel="noreferrer"
          >
            Visit my GitHub
          </a>
        </p>

        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/aathi-kowshik-s-4153ba341/"
            target="_blank"
            rel="noreferrer"
          >
            Visit my LinkedIn
          </a>
        </p>
      </div>
    </section>
  );
}

export default Contact;