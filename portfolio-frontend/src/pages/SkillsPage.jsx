import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SkillsByCategory from '../components/skills/SkillsByCategory';

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">My Skills</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Here's a comprehensive overview of my technical skills and expertise.
            </p>
          </div>
          
          <SkillsByCategory />
        </div>
      </main>
      <Footer />
    </div>
  );
}
