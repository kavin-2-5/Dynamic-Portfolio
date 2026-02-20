import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import FeaturedProjects from '../components/home/FeaturedProjects';
import SkillsShowcase from '../components/home/SkillsShowcase';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <FeaturedProjects />
        <SkillsShowcase />
      </main>
      <Footer />
    </div>
  );
}
