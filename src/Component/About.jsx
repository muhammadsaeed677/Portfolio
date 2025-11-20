import { useState, useEffect } from 'react';
import Layout from './Layout';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const personalInfo = [
    { label: 'Full Name', value: 'Muhammad Saeed', icon: '👤' },
    
    { label: 'Phone', value: '+92 344 5327750', icon: '📱' },
    { label: 'Email', value: 'muhammadsaeed81618@gmail.com', icon: '📧' },
    { label: 'Address', value: 'H-10, Islamabad', icon: '📍' },
    { label: 'Languages', value: 'English, Urdu, Pashto', icon: '🗣️' },
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Layout>
    <section id="about" >
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-20 right-20 w-16 h-16 bg-purple-200 rounded-full opacity-30 animate-float delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-green-200 rounded-full opacity-25 animate-pulse"></div>
      
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="w-full h-full" style={{
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-center mb-6">
  <div className="relative inline-block">
    <h2 className="text-4xl font-bold text-gray-800">
      About Me
    </h2>
    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mt-2"></div>
    <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
  </div>
</div>
          {/* Main Content Row - Description + Image */}
          <div className="flex flex-col lg:flex-row gap-8 items-start mb-12">
            {/* Description */}
            <div className="lg:w-2/3">
              <p className="text-lg text-gray-600 leading-relaxed bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-lg">
                A dedicated MERN Stack Developer specializing in building modern, scalable, and full-stack web applications. My core expertise lies in the JavaScript ecosystem, leveraging React for dynamic front-ends and Node.js for robust back-end services, supported by MongoDB. I am passionate about applying this comprehensive skill set to engineer efficient, user-centric, and end-to-end software solutions.
              </p>
              
            </div>
            
            {/* MERN Stack Developer Image - Right Side */}
            <div className="lg:w-1/3 flex justify-center lg:justify-end">
              <div className="relative group mr-20">
                <div className="w-64 h-64 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl transform group-hover:scale-105 group-hover:rotate-2 transition-all duration-700 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-600/20 animate-pulse"></div>
                  
                  <div className="relative z-10 text-center text-white">
                    <div className="text-6xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">👨‍💻</div>
                    <div className="text-lg font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
                      MERN Stack
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500 -z-10"></div>
              </div>
            </div>
          </div>

          {/* Personal Info + Objective Row */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Personal Information Grid - Left Side */}
            <div className="lg:w-3/2">
              <div className="grid md:grid-cols-3 gap-4">
                {personalInfo.map((info, index) => (
                  <div 
                    key={info.label}
                    className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-white/30 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-105 group cursor-pointer"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: isVisible ? 'fadeInUp 0.6s ease-out both' : 'none'
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                        {info.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-700 text-sm opacity-80">{info.label}</div>
                        <div className="text-gray-800 font-medium">{info.value}</div>
                      </div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Objective - Right Side */}
            
          </div>
        </div>
      </div>
    </section>
    </Layout>
  );
};

export default About;