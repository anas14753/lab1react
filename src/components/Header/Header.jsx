// src/components/Header/Header.jsx
import './Header.css';

export default function Header({ name, tagline }) {
  return (
    // Zedna id="home" houni bech l bouton Home yrajj3ek lfou9
    <header id="home" className="header">
      <h1>{name}</h1>
      <h2>{tagline}</h2>
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}