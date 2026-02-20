import { usePortfolio } from '../../context/PortfolioContext';
import { Github, Globe, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';

export default function Footer() {
  const { profile } = usePortfolio();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">
            <span className="text-indigo-400">Let's </span>
            <span className="text-white">Connect</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Feel free to reach out for collaborations, opportunities, or just to say hello!
          </p>
        </div>

        {/* Contact & Social Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-10">
          {/* Contact Info */}
          <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-300 flex items-center">
              <Mail className="mr-2 text-indigo-400" size={20} />
              Contact Information
            </h3>
            <div className="space-y-3">
              {profile.email && (
                <div className="flex items-center text-gray-300">
                  <Mail size={16} className="mr-3 text-gray-400 flex-shrink-0" />
                  <a href={`mailto:${profile.email}`} className="hover:text-indigo-400 transition-colors">
                    {profile.email}
                  </a>
                </div>
              )}
              
              {profile.phone && (
                <div className="flex items-center text-gray-300">
                  <Phone size={16} className="mr-3 text-gray-400 flex-shrink-0" />
                  <a href={`tel:${profile.phone}`} className="hover:text-indigo-400 transition-colors">
                    {profile.phone}
                  </a>
                </div>
              )}
              
              {profile.location && (
                <div className="flex items-center text-gray-300">
                  <MapPin size={16} className="mr-3 text-gray-400 flex-shrink-0" />
                  <span>{profile.location}</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Social Media Links */}
          <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-gray-300 flex items-center">
              <Globe className="mr-2 text-indigo-400" size={20} />
              Social Profiles
            </h3>
            <div className="flex flex-wrap gap-4">
              {profile.socialLinks?.github && (
                <a 
                  href={profile.socialLinks.github} 
                  className="flex items-center bg-gray-700 hover:bg-indigo-600 transition-all px-4 py-2 rounded-lg text-gray-300 hover:text-white"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Github size={18} className="mr-2" />
                  <span>GitHub</span>
                </a>
              )}
              
              {profile.socialLinks?.linkedin && (
                <a 
                  href={profile.socialLinks.linkedin} 
                  className="flex items-center bg-gray-700 hover:bg-indigo-600 transition-all px-4 py-2 rounded-lg text-gray-300 hover:text-white"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Linkedin size={18} className="mr-2" />
                  <span>LinkedIn</span>
                </a>
              )}
              
              {profile.socialLinks?.twitter && (
                <a 
                  href={profile.socialLinks.twitter} 
                  className="flex items-center bg-gray-700 hover:bg-indigo-600 transition-all px-4 py-2 rounded-lg text-gray-300 hover:text-white"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Twitter size={18} className="mr-2" />
                  <span>Twitter</span>
                </a>
              )}
              
              {profile.socialLinks?.website && (
                <a 
                  href={profile.socialLinks.website} 
                  className="flex items-center bg-gray-700 hover:bg-indigo-600 transition-all px-4 py-2 rounded-lg text-gray-300 hover:text-white"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Globe size={18} className="mr-2" />
                  <span>Website</span>
                </a>
              )}
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="text-center pt-6 border-t border-gray-800">
          <p className="text-sm text-gray-500">
            © {currentYear} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
