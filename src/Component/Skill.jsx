import Layout from "./Layout";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "JavaScript (ES6+)", level: 85 },
        { name: "React.js", level: 80 },
      ],
      icon: "💻"
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 75 },
        { name: "Express.js", level: 70 },
        { name: "RESTful APIs", level: 80 },
      ],
      icon: "⚙️"
    },
    {
      title: "Database",
      skills: [
        { name: "MongoDB", level: 75 },
        { name: "SQL", level: 70 },
      ],
      icon: "🗄️"
    },
    {
      title: "Tools ",
      skills: [
        { name: "Git & GitHub", level: 80 },
        { name: "PostMan", level: 85 },
        
      ],
      icon: "🛠️"
    }
  ];

  return (
    <Layout>
    <section id="skills" >
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are the technologies and skills I've been working with
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={category.title}
              className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-blue-600 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-1000 ease-out transform origin-left"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${(categoryIndex * 200) + (skillIndex * 100)}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-center text-gray-800 mb-8">Soft Skills</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Problem-Solving', 'Adaptability', 'Team Work', 'Communication', 'Analytical Thinking'].map((skill, index) => (
              <div 
                key={skill}
                className="bg-white px-6 py-3 rounded-full border border-blue-200 text-blue-600 font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-sm flex items-center gap-2"
              >
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </Layout>
  );
};

export default Skills;