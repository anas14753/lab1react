// src/components/Contact/Contact.jsx
import './Contact.css'; // 1. Import l CSS

export default function Contact({ email, github, linkedin }) {
  return (
    // 2. id="contact" bech l bouton fil header yemchi
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <p>Email: <a href={`mailto:${email}`}>{email}</a></p>
      <p>GitHub: <a href={`https://${github}`} target="_blank" rel="noreferrer">{github}</a></p>
      <p>LinkedIn: <a href={`https://${linkedin}`} target="_blank" rel="noreferrer">{linkedin}</a></p>
    </section>
  );
}