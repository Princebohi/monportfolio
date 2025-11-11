// src/app/page.js

// Importez tous vos composants
import Hero from './Components/Hero';
import About from './Components/About';
import Skills from './Components/Skills';
import Projects from './Components/Projects';
import Experience from './Components/Experience';
import Contact from './Components/Contact';

export default function Home() {
  return (
    <div className=" space-y-10 py-10"> {/* Espacement vertical entre les sections */}

      <section id="accueil">
        <Hero />
      </section>

      <section id="a-propos">
        <About />
      </section>

      <section id="competences">
        <Skills />
      </section>

      <section id="projets">
        <Projects />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <section id="contact">
        <Contact />
      </section>

    </div>
  );
}
