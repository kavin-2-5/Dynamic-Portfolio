import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import Button from '../common/Button';
import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const { profile } = usePortfolio();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-white py-20 sm:py-32">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Hello, I'm <span className="text-indigo-600">{profile.name}</span>
            </h1>
            <h2 className="text-xl sm:text-2xl text-gray-600 mb-6">
              {profile.title}
            </h2>
            <p className="text-gray-700 mb-8 text-lg leading-relaxed">
              {profile.bio}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/projects">
                <Button variant="primary" size="lg">
                  View My Work <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              {profile.resume && (
                <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                  <Button variant="outlined" size="lg">
                    Resume <Download className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              )}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 rounded-full bg-indigo-600/10 animate-pulse" />
              <div className="absolute inset-4 rounded-full bg-white/90 backdrop-blur-sm shadow-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="font-mono text-sm bg-gray-100 rounded-full px-3 py-1 inline-block mb-2">
                    const developer = await getProfile();
                  </div>
                  <div className="text-2xl font-bold text-indigo-600">
                    // {profile.name.split(' ')[0]}
                  </div>
                  <div className="text-gray-500 mt-1 text-sm">
                    {'{'}
                    <div className="ml-4">
                      <span className="text-indigo-500">skills</span>: [MERN, TypeScript, ,
                    </div>
                    <div className="ml-4">
                      <span className="text-indigo-500"></span> UI/UX]
                    </div>
                    {'}'}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
