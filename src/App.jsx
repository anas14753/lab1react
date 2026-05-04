import Header from './components/Header/Header';
import About from './components/About/About';
import ProjectShowcase from './components/ProjectShowcase/ProjectShowcase';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  // Data for the portfolio [cite: 369]
 const portfolioData = {
  name: "ADEM HMILA",
  tagline: "Building the future with React",
  
  // Houni t7ot esm l fichier direct (bdeya b slash /)
  profileImage: "/profile.jpg", 
  
  bio: "I am a Full Stack Developer passionate about creating interactive applications.",
  skills: ["React", "JavaScript", "Vite", "CSS", "Node.js", "Express",
     "MongoDB", "Git", "Docker" ,"python", "C++", "Agile", "Testing", "TypeScript", "Next.js","java","SQL","php","ruby","go","rust","kotlin","swift","flutter","dart","angular","vue.js","svelte","graphql","apollo","redux","mobx","rxjs","webpack","babel"],  
  contact: {
    email: "adem.hmila@horizon-university.tn",
    github: "github.com/ademhmila",
    linkedin: "linkedin.com/in/adem-hmila"
  }
};

  const projects = [
    {
      id: 1,
      name: "Portfolio Site",
      description: "A React-based portfolio showing my skills.",
      technologies: ["React", "CSS"]
    },
    {
      id: 2,
      name: "E-Commerce Store",
      description: "A mock online shop with cart functionality.",
      technologies: ["React", "Node.js", "Stripe"]
    },
    {
      id: 3,
      name: "Weather App",
      description: "Fetches live weather data from an API.",
      technologies: ["JavaScript", "API"]
    }
  ];

  return (
    <div className="app-container">
      <Header 
        name={portfolioData.name} 
        tagline={portfolioData.tagline} 
      />
      
      <About 
        profileImage={portfolioData.profileImage}
        bio={portfolioData.bio}
        skills={portfolioData.skills}
      />
      
      <ProjectShowcase projects={projects} />
      
      <Contact 
        email={portfolioData.contact.email}
        github={portfolioData.contact.github}
        linkedin={portfolioData.contact.linkedin}
      />
      
      <Footer name={portfolioData.name} />
    </div>
  );
}

export default App;