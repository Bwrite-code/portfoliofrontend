import React from 'react';
import { Code, Database, BookOpen, Award, Users, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import profileImage from '../assets/Bright_linkedin.png';

const About = () => {
  const skills = [
    { category: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL'] },
    { category: 'Data Science', items: ['Pandas', 'Scikit-learn', 'TensorFlow', 'R', 'Jupyter'] },
    { category: 'Tools', items: ['Git', 'Docker', 'AWS', 'Tableau', 'Figma'] },
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-8">
            <img src={profileImage} alt="About Me" className="w-48 h-48 rounded-full object-cover" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-6">About Me</h1>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            I am <span className="font-bold text-slate-900">Idowu Ibitayo Bright</span>, a passionate technologist who bridges the gap between development, data science, 
            and research to create innovative solutions that make a real-world impact.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6">My Journey</h2>
            <div className="space-y-6 text-gray-700 leading-8 text-justify text-lg md:text-xl">
              <p>
                With over 5 years of experience in the tech industry, I specialize in building robust web applications, analyzing complex datasets, and designing data-driven solutions that enhance business outcomes. My experience spans full-stack development, statistical modeling, machine learning, and data visualization using tools such as Python, SQL, Power BI, Tableau, and TensorFlow.
              </p>
              <p>
                Beyond technical skills, I am driven by curiosity and a commitment to continuous growth. I have completed numerous certifications, including the Google Data Analytics Professional Certificate, AWS Machine Learning Specialty, and Full-Stack Web Development Specialization, to stay ahead in the ever-evolving tech landscape.
              </p>
              <p>
                What drives me most is the opportunity to translate complex technical concepts into 
                practical solutions that create value for businesses and advance scientific understanding. 
                I believe in the power of interdisciplinary collaboration and continuous learning.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-br from-blue-50 to-emerald-50 p-8 rounded-2xl">
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Core Values</h3>
              <div className="space-y-4">
                {[
                  { icon: Code, title: 'Innovation', desc: 'Pushing boundaries with cutting-edge technology' },
                  { icon: Users, title: 'Collaboration', desc: 'Building bridges between technical and non-technical teams' },
                  { icon: Globe, title: 'Impact', desc: 'Creating solutions that make a difference in the world' },
                ].map((value, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="bg-blue-600 p-2 rounded-lg">
                      <value.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-[18px] font-medium text-slate-900">{value.title}</h4>
                      <p className="text-gray-600 text-sm">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Award, label: 'Awards', count: '12+' },
                { icon: BookOpen, label: 'Publications', count: '25+' },
                { icon: Users, label: 'Team Projects', count: '40+' },
              ].map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-slate-900">{stat.count}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 p-6 rounded-xl"
              >
                <h3 className="text-[20px] font-semibold font-bold text-slate-900 mb-4 text-center">{skillGroup.category}</h3>
                <div className="space-y-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="bg-white px-3 py-2 rounded-lg text-lg text-gray-700 text-center shadow-sm"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education & Experience */}
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Education</h2>
            <div className="space-y-6">
              {[
                {
                  degree: 'B.Sc.(Ed) in Physics Education',
                  school: 'University of Nigeria',
                  year: '2017-2022',
                  focus: 'Artificial Intelligence & Human Learning',
                },
                {
                  degree: 'Diploma in Data Science',
                  school: 'MIT',
                  year: '2022-2023',
                  focus: 'Statistical Learning & Big Data Analytics',
                },
                {
                  degree: 'Postgraduate Diploma in Data Engineering',
                  school: 'UC Berkeley',
                  year: '2023-2025',
                  focus: 'Software Engineering & Systems Design',
                },
              ].map((edu, index) => (
                <div key={index} className="border-l-4 border-blue-600 pl-6">
                  <div className="text-sm text-blue-600 font-semibold">{edu.year}</div>
                  <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                  <div className="text-gray-600">{edu.school}</div>
                  <div className="text-sm text-gray-500 mt-1">{edu.focus}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Experience</h2>
            <div className="space-y-6">
              {[
                {
                  role: 'Senior Full-Stack Developer & Data Scientist',
                  company: 'Tech Innovation Lab',
                  year: '2023-Present',
                  description: 'Leading cross-functional teams to build AI-powered web applications',
                },
                {
                  role: 'Research Scientist & Software Engineer',
                  company: 'Google Research',
                  year: '2021-2023',
                  description: 'Developed machine learning models for large-scale data processing',
                },
                {
                  role: 'Full-Stack Developer',
                  company: 'Startup Ventures',
                  year: '2019-2021',
                  description: 'Built scalable web applications from concept to production',
                },
              ].map((exp, index) => (
                <div key={index} className="border-l-4 border-emerald-500 pl-6">
                  <div className="text-sm text-emerald-600 font-semibold">{exp.year}</div>
                  <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                  <div className="text-gray-600">{exp.company}</div>
                  <div className="text-sm text-gray-500 mt-1">{exp.description}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;