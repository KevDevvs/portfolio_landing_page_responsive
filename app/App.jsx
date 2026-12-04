import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Projects } from './components/projects/Projects.jsx';
import { About } from './components/About.jsx';
import { Footer } from './components/Footer.jsx';
import { ScrollHint } from './components/ScrollHint.jsx';
import { useHomeCursor } from './hooks/useHomeCursor.js';

export function App() {
    useHomeCursor();

    return (
        <>
            <Header />
            <main id="content">
                <Hero />
                <Projects />
                <About />
            </main>
            <ScrollHint />
            <Footer />
        </>
    );
}
