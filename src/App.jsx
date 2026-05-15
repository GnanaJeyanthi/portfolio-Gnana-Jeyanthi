import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './components/Footer';

import BackgroundMesh from './components/BackgroundMesh';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen selection:bg-primary/30 selection:text-primary">
      <BackgroundMesh />

      
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <main className="relative z-10">
        <Hero />
        <div id="about" className="h-0" />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
