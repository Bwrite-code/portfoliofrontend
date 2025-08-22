// src/services/api.ts
const API_URL = 'http://localhost:8000/api';

export const fetchProjects = async (category = 'all') => {
  try {
    const url = category === 'all'
      ? `${API_URL}/projects/`
      : `${API_URL}/projects/?category=${category}`;
    
    console.log('Fetching from URL:', url);
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('API response data:', data);
    
    // Handle paginated response from Django REST Framework
    if (data.results !== undefined) {
      console.log('Detected paginated response, returning results array');
      return data.results;
    }
    
    return data;
  } catch (error) {
    console.error('Error in fetchProjects:', error);
    throw error;
  }
};

export const fetchProjectDetail = async (slug: string) => {
  const response = await fetch(`${API_URL}/projects/${slug}/`);
  if (!response.ok) {
    throw new Error('Failed to fetch project details');
  }
  return response.json();
};

export const fetchResearch = async (featured = false) => {
  try {
    const url = featured
      ? `${API_URL}/research/?featured=true`
      : `${API_URL}/research/`;
    
    console.log('Fetching research from URL:', url);
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch research: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('Research API response data:', data);
    
    // Handle paginated response from Django REST Framework
    if (data.results !== undefined) {
      console.log('Detected paginated response, returning results array');
      return data.results;
    }
    
    return data;
  } catch (error) {
    console.error('Error in fetchResearch:', error);
    throw error;
  }
};

export const submitContactForm = async (formData: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) => {
  const response = await fetch(`${API_URL}/contact/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    throw new Error('Failed to submit contact form');
  }

  return response.json();
};
