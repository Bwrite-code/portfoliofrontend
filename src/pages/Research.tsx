import React, { useEffect, useState } from "react";
import { motion } from 'framer-motion';
import { ExternalLink, FileText, Calendar, Users } from 'lucide-react';
import { fetchResearch } from '../services/api';

interface Publication {
  id: number;
  title: string;
  authors: string;
  journal: string;
  publication_date: string;
  abstract: string;
  doi?: string;
  url?: string;
  pdf?: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

const Research = () => {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch research publications from backend API
  useEffect(() => {
    const loadResearch = async () => {
      try {
        console.log('Loading research publications...');
        const data = await fetchResearch();
        console.log('Research data received:', data);
        
        if (Array.isArray(data)) {
          setPublications(data);
        } else {
          console.error('Expected array but received:', typeof data, data);
          setPublications([]);
          setError('Received invalid data format from server');
        }
      } catch (err) {
        console.error('Error loading research:', err);
        const errorMessage = err instanceof Error 
          ? err.message 
          : 'Failed to load research publications. Please try again later.';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };
    loadResearch();
  }, []);

  if (loading) {
    return (
      <div className="py-16 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-600">Loading research publications...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-16 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Research Publications</h2>
            <p className="text-gray-700 mb-4">{error}</p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 max-w-2xl mx-auto">
              <p className="text-amber-800 mb-2 font-medium">Please ensure that:</p>
              <ul className="list-disc text-left pl-5 text-amber-700 space-y-1">
                <li>The backend server is running at <code className="bg-amber-100 px-1 rounded">http://localhost:8000</code></li>
                <li>You can start it with: <code className="bg-amber-100 px-1 rounded">cd backend && python manage.py runserver</code></li>
                <li>The research API endpoint is properly configured</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Research Publications</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Exploring the frontiers of knowledge through rigorous research and academic contributions.
          </p>
        </motion.div>

        {/* Publications Grid */}
        {publications.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-md p-8">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg font-medium mb-2">No publications found.</p>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              There are currently no research publications available. Please check back later or contact the administrator.
            </p>
            <div className="flex justify-center">
              <button 
                onClick={() => window.location.reload()} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all duration-200"
              >
                Refresh Page
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {publications.map((publication, index) => (
              <motion.div
                key={publication.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      {publication.featured && (
                        <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-semibold">
                          Featured
                        </span>
                      )}
                      <span className="text-gray-500 text-sm flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(publication.publication_date).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-slate-900 mb-3">{publication.title}</h2>
                    
                    <div className="flex items-center gap-2 mb-4 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span className="font-medium">{publication.authors}</span>
                    </div>
                    
                    <div className="mb-4">
                      <span className="text-blue-600 font-semibold">{publication.journal}</span>
                    </div>
                    
                    <p className="text-gray-700 leading-relaxed mb-6">{publication.abstract}</p>
                    
                    <div className="flex flex-wrap gap-3">
                      {publication.url && (
                        <a
                          href={publication.url.startsWith('http') ? publication.url : `http://${publication.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all duration-200"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View Publication
                        </a>
                      )}
                      {publication.pdf && (
                        <a
                          href={publication.pdf.startsWith('http') ? publication.pdf : `http://localhost:8000${publication.pdf.startsWith('/') ? '' : '/'}${publication.pdf}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all duration-200"
                          onClick={(e) => {
                            if (!publication.pdf.startsWith('http') && !publication.pdf.startsWith('/media/')) {
                              e.preventDefault();
                              console.error('Invalid PDF path:', publication.pdf);
                              alert('PDF file path is invalid. Please contact the administrator.');
                            }
                          }}
                        >
                          <FileText className="w-4 h-4" />
                          Download PDF
                        </a>
                      )}
                      {publication.doi && (
                        <a
                          href={`https://doi.org/${publication.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-slate-900 px-4 py-2 border border-gray-300 rounded-lg font-semibold transition-colors"
                        >
                          DOI: {publication.doi}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Research;
