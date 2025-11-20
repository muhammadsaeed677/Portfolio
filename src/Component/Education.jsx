import Layout from "./Layout";

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: 'Bachelor in Information Technology',
      institution: 'International Islamic University Islamabad',
      duration: '2021 - 2025',
      score: 'CGPA: 3.67',
      description: 'Graduated with a Bachelor of Science in Information Technology from the International Islamic University Islamabad (IIUI)..',
      honors: ['2nd Position holder of BSIT F21', 'PM Youth Laptop Scheme 2023'],
      icon: '🎓'
    },
    {
      id: 2,
      degree: 'FSC in Pre-Engineering',
      institution: 'Chokara Science School and College Chokara Karak',
      duration: '2019 - 2021',
      score: 'Marks: 860/1100',
      description: '',
      honors: [''],
      icon: '🎓'
    },
    {
      id: 3,
      degree: 'Matriculation in Science',
      institution: 'Chokara Science School and College Chokara Karak',
      duration: '2017 - 2019',
      score: 'Marks: 893/1100',
      description: '',
      honors: [''],
      icon: '🎓'
    }
   
  ];

  const certifications = [
    {
      id: 1,
      name: 'Introduction to MERN Stack',
      issuer: 'Online Course',
      icon: '🔄'
    },
    {
      id: 2,
      name: 'Getting Started with NodeJS',
      issuer: 'Online Course',
      icon: '⚙️'
    },
    {
      id: 3,
      name: 'Introduction to MongoDB',
      issuer: 'Online Course',
      icon: '🗄️'
    }
  ];

  const internships = [
    {
    id: 0,
    position: 'MERN Stack Developer',
    company: 'ITSOLERA',
    duration: 'October 2025 - Present',
    icon: '🖥️'
  },
    {
      id: 1,
      position: 'Front End Developer',
      company: 'National Information Technology Board',
      duration: 'July 2025 - August 2025',
      icon: '💼'
    },
    {
      id: 2,
      position: 'Web Development Trainee',
      company: 'National Freelancing Training Program by PITB',
      duration: 'August 2023 - November 2023',
      icon: '🚀'
    }
  ];

  return (
    <Layout>
    <section id="education" >
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Education & Experience</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My academic journey and professional training experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-8 flex items-center gap-3">
              <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">🎓</span>
              Education
            </h3>
            
            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <div 
                  key={edu.id}
                  className="relative bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  {/* Timeline Line */}
                  {index !== educationData.length - 1 && (
                    <div className="absolute left-8 top-20 w-0.5 h-16 bg-blue-200"></div>
                  )}
                  
                  <div className="flex gap-4">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                      {edu.icon}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-gray-800 mb-2">{edu.degree}</h4>
                      <p className="text-blue-600 font-medium mb-1">{edu.institution}</p>
                      <p className="text-gray-500 text-sm mb-2">{edu.duration}</p>
                      <p className="text-gray-700 mb-3">{edu.description}</p>
                      
                      {/* Score */}
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
                        <span className="text-green-700 font-semibold">{edu.score}</span>
                      </div>
                      
                      {/* Honors & Awards */}
                      {edu.honors.length > 0 && (
                        <div className="space-y-2">
                          {edu.honors.map((honor, honorIndex) => (
                            <div key={honorIndex} className="flex items-center gap-2 text-sm">
                              <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                              <span className="text-yellow-700 font-medium">{honor}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Internships */}
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-8 flex items-center gap-3">
                <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">💼</span>
                Internships & Training
              </h3>
              
              <div className="space-y-6">
                {internships.map((intern) => (
                  <div 
                    key={intern.id}
                    className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                        {intern.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-800 mb-1">{intern.position}</h4>
                        <p className="text-purple-600 font-medium mb-2">{intern.company}</p>
                        <p className="text-gray-500 text-sm">{intern.duration}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-8 flex items-center gap-3">
                <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">📜</span>
                Certifications
              </h3>
              
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div 
                    key={cert.id}
                    className="bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-300 transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-lg">
                        {cert.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{cert.name}</h4>
                        <p className="text-gray-600 text-sm">{cert.issuer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Internships */}
            
          </div>
        </div>
      </div>
    </section>
    </Layout>
  );
};

export default Education;