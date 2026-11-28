import './index.css';
import Intro from './components/Intro';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Gallery from './components/Gallery';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const isPortfolioPage = window.location.pathname.endsWith('/portfolio.html');

  return (
    <>
      <div className="gradient-mesh" />
      <div className="subtle-grid" />
      <div className="grain-overlay" />

      <div className="relative z-10">
        {isPortfolioPage ? (
          <main>
            <div className="section-container portfolio-back-link">
              <a className="btn-secondary" href="/">Back to home</a>
            </div>
            <Skills />
            <Projects />
            <Experience />
            <Certifications />
            <Achievements />
            <Gallery />
            <Resume />
            <Contact />
          </main>
        ) : (
          <main>
            <Intro />
            <Hero />
            <About />
            <div className="home-portfolio-cta section-container">
              <a className="btn-primary" href="/portfolio.html">Explore the full portfolio</a>
            </div>
          </main>
        )}
        <Footer />
      </div>
    </>
  );
}

export default App;
