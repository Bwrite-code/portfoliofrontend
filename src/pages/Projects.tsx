import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchProjects } from '../services/api';

interface Technology {
  id: number;
  name: string;
}

interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  technologies: Technology[];
  demo_url: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web-dev', label: 'Web Development' },
    { id: 'data-science', label: 'Data Science' },
    { id: 'research', label: 'Research' },
  ];

  // Fetch projects from backend using API service
  useEffect(() => {
    const getProjects = async () => {
      try {
        setLoading(true);
        console.log('Fetching projects with filter:', filter);
        const data = await fetchProjects(filter);
        console.log('Projects data received:', data);
        
        // Enhanced debugging
        if (!data || data.length === 0) {
          console.warn('No projects received from API');
          console.log('API returned empty or invalid data:', JSON.stringify(data));
        } else {
          console.log(`Received ${data.length} projects from API`);
          console.log('First project sample:', JSON.stringify(data[0]));
        }
        
        setProjects(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err) {
        console.error('Error fetching projects:', err);
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };
    getProjects();
  }, [filter]);

  const filteredProjects =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-6">My Projects</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A collection of projects spanning web development, data science, and research — 
            each solving real-world problems with innovative approaches.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white p-2 rounded-xl shadow-lg flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2 ${
                  filter === category.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <Filter className="w-4 h-4" />
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Loading & Error Handling */}
        {loading && <p className="text-center text-gray-600">Loading projects...</p>}
        {error && (
          <div className="text-center p-6 bg-red-50 rounded-lg border border-red-200 mb-8">
            <p className="text-red-600 font-medium mb-2">Error: {error}</p>
            <p className="text-gray-600">
              Make sure the backend server is running at <code>http://localhost:8000</code>.<br />
              You can start it with <code>python manage.py runserver</code> in the backend directory.
            </p>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && !error && (
          filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image.startsWith('http') ? project.image : `http://localhost:8000${project.image}`}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://via.placeholder.com/400x200?text=Project+Image';
                    }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                      project.category === 'web-dev' ? 'bg-blue-600' :
                      project.category === 'data-science' ? 'bg-emerald-600' :
                      'bg-purple-600'
                    }`}>
                      {project.category === 'web-dev' ? 'Web Dev' :
                      project.category === 'data-science' ? 'Data Science' :
                      'Research'}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies && project.technologies.length > 0 ? (
                      project.technologies.map((tech) => (
                        <span
                          key={tech.id}
                          className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium"
                        >
                          {tech.name}
                        </span>
                      ))
                    ) : (
                      <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                        No technologies listed
                      </span>
                    )}
                  </div>
                  
                  <div className="flex justify-end items-center">
                    {project.demo_url && (
                      <a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all duration-200"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Project
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center p-12 bg-white rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-gray-700 mb-4">No projects found</h3>
              <p className="text-gray-600 mb-6">
                {filter !== 'all' 
                  ? `No projects found in the "${categories.find(c => c.id === filter)?.label || filter}" category.` 
                  : "There are no projects to display at the moment."}
              </p>
              {filter !== 'all' && (
                <button 
                  onClick={() => setFilter('all')} 
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  View All Projects
                </button>
              )}
            </div>
          )
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-12 text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Interested in Collaboration?</h2>
          <p className="text-xl mb-8 opacity-90">
            I'm always open to discussing new opportunities and innovative projects.
          </p>
          <Link to="/contact" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Get In Touch
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
