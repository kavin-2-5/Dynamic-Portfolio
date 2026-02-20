import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProjectDetail from '../components/projects/ProjectDetail';

export default function ProjectDetailPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow py-12">
        <ProjectDetail />
      </main>
      <Footer />
    </div>
  );
}
