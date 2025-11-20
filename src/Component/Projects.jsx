import { useState } from 'react';
import Layout from './Layout';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'User Role & Permission System',
      description: 'A Role-Based Access Control (RBAC) system with four user roles: Admin, Sub-Admin, Editor, and User. Features secure authentication, authorization, and route protection using JWT.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
      category: 'Backend',
      liveLink: '#',
      githubLink: '#',
      icon: '🔐'
    },
    
    {
      id: 3,
      title: 'Task Management App',
      description: 'Modern task management application with drag-and-drop functionality, real-time updates, and team collaboration features.',
      technologies: ['React',  'Tailwind CSS','Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
      category: 'fullstack',
      liveLink: '#',
      githubLink: '#',
      icon: '✅'
    },
    {
      id: 4,
      title: 'REST API Backend',
      description: 'Secure and scalable REST API with authentication, CRUD operations, and database integration.',
      technologies: ['Node.js', 'Express', 'MongoDB', 'JWT'],
      category: 'backend',
      liveLink: '#',
      githubLink: '#',
      icon: '⚡'
    }
  ];

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'fullstack', name: 'Full Stack' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <Layout>
    <section id="projects" >
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">My Projects</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each project represents my growth and learning journey.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                activeFilter === filter.id
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Projects Grid - Equal spacing for all projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  {filteredProjects.map((project, index) => (
    <div
      key={project.id}
      className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group"
      style={{ 
        animationDelay: `${index * 200}ms`,
        animation: 'fadeInUp 0.6s ease-out both'
      }}
      onMouseEnter={() => setHoveredProject(project.id)}
      onMouseLeave={() => setHoveredProject(null)}
    >
      {/* Project Header - Reduced height */}
      <div className="relative overflow-hidden h-36">
        {/* Gradient Background */}
        <div className={`absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 transform ${
          hoveredProject === project.id ? 'scale-110 rotate-2' : 'scale-100'
        } transition-transform duration-700`}></div>
        
        {/* Animated Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white p-4 text-center">
          {/* Project Icon - Smaller */}
          <div className={`text-white mb-2 transform transition-all duration-500 ${
            hoveredProject === project.id ? 'scale-110 rotate-8' : 'scale-100'
          }`}>
            <span className="text-3xl drop-shadow-lg">{project.icon}</span>
          </div>
          
          {/* Project Title - Smaller font */}
          <h3 className="font-bold text-white drop-shadow-lg text-lg leading-tight">
            {project.title}
          </h3>
          
          {/* Category Badge - Smaller */}
          <div className="absolute bottom-2 right-2">
            <span className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium border border-white/30">
              {project.category}
            </span>
          </div>
        </div>
        
        {/* Shine Effect */}
        <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 ${
          hoveredProject === project.id ? 'translate-x-full' : '-translate-x-full'
        } transition-transform duration-1000`}></div>
      </div>

      {/* Project Content - Reduced padding */}
      <div className="p-4">
        <p className="text-gray-600 mb-3 leading-relaxed text-xs line-clamp-3">
          {project.description}
        </p>

        {/* Technologies - Smaller tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.technologies.map((tech, techIndex) => (
            <span
              key={tech}
              className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium hover:bg-blue-200 transition-all duration-300 transform hover:scale-105 cursor-default"
              style={{
                animationDelay: `${techIndex * 100}ms`
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons - Smaller */}
        <div className="flex gap-2">
          <a
            href={project.liveLink}
            className="flex-1 bg-blue-600 text-white text-center py-2 px-2 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-1 font-semibold text-xs group/btn"
          >
            <svg className="w-3 h-3 group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live
          </a>
          <a
            href={project.githubLink}
            className="flex-1 border border-gray-300 text-gray-700 text-center py-2 px-2 rounded-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-1 font-semibold text-xs group/btn"
          >
            <svg className="w-3 h-3 group-hover/btn:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            Code
          </a>
        </div>
      </div>
    </div>
  ))}
</div>
      </div>
    </section>
    </Layout>
  );
};

export default Projects;