import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import Button from '../common/Button';
import { ArrowRight } from 'lucide-react';

export default function SkillsShowcase() {
  const { skills } = usePortfolio();
  
  // Group skills by category
  const categories = [...new Set(skills.map(skill => skill.category))];
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">My Skills</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            I've developed expertise in various technologies and tools throughout my career.
            Here's an overview of my technical skillset.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {categories.slice(0, 4).map((category, categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: categoryIndex * 0.1 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">{category}</h3>
              <div className="space-y-4">
                {skills
                  .filter(skill => skill.category === category)
                  .slice(0, 4)
                  .map((skill, skillIndex) => (
                    <motion.div 
                      key={skill.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 + skillIndex * 0.1 }}
                      className="px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg inline-block mr-2 mb-2"
                    >
                      {skill.name}
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/skills">
            <Button variant="outlined" size="lg">
              View All Skills <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
