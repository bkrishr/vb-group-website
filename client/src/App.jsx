import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import DivisionIndex from './components/DivisionIndex.jsx';
import About from './components/About.jsx';
import DivisionSection from './components/DivisionSection.jsx';
import TrainingSection from './components/TrainingSection.jsx';
import WhySection from './components/WhySection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import { businesses } from './data/content.js';

const construction = businesses.find((b) => b.id === 'construction');
const it = businesses.find((b) => b.id === 'it');
const healthcare = businesses.find((b) => b.id === 'healthcare');

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <DivisionIndex />
        <About />
        <DivisionSection business={construction} />
        <DivisionSection business={it} />
        <TrainingSection />
        <DivisionSection business={healthcare} />
        <WhySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
