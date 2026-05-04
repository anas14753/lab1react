// src/components/About/About.jsx
import './About.css'; // <--- Houni kanet .jsx, wallat .css ✅

export default function About({ profileImage, bio, skills }) {
  return (
    // Zedna id="about" bech l bouton fil header yemchi ✅
    <section id="about" className="about">
      <img src={profileImage} alt="Profile" className="profile-img" />
      <p>{bio}</p>
      <h3>Skills</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}