import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import About from './components/About';
import Contact from './components/Contact';
import JadeAssistant from './components/JadeAssistant';
import Footer from './components/Footer';
import { Bot } from 'lucide-react';

export function App() {
  const [isJadeOpen, setIsJadeOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[var(--accent)]/30 selection:text-[var(--accent)] font-sans antialiased transition-colors duration-300">
        {/* Navigation Bar */}
        <Navbar onOpenJade={() => setIsJadeOpen(true)} />

        {/* Main Content Flow */}
        <main>
          <Hero />
          <Projects />
          <Experience />
          <Skills />
          <Achievements />
          <About />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Jade Assistant Slide-Over Drawer */}
        <JadeAssistant isOpen={isJadeOpen} onClose={() => setIsJadeOpen(false)} />

        {/* Floating Quick Launcher for Jade */}
        {!isJadeOpen && (
          <button
            onClick={() => setIsJadeOpen(true)}
            aria-label="Open Jade AI Assistant"
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-[var(--accent)] text-[var(--color-dark-bg)] shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group"
          >
            <Bot size={20} />
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 font-mono text-xs font-semibold pr-1">
              ASK JADE
            </span>
          </button>
        )}
      </div>
    </ThemeProvider>
  );
}

export default App;
