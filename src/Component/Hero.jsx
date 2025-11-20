import Layout from "./Layout";

const Hero = () => {
  return (
    <Layout >
    <section id="home" >
      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            {/* Welcome Badge */}
            <div className="mb-6 animate-bounce">
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium shadow-sm inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                Available for opportunities
              </span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4 leading-tight">
              Hi, I'm <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Muhammad Saeed</span>
            </h1>
            
            {/* Subtitle */}
            <h2 className="text-2xl md:text-3xl text-gray-600 mb-6 font-light">
              MERN Stack Developer
            </h2>
            
            {/* Description */}
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl">
              Graduated with a Bachelor of Science in Information Technology from the International Islamic University Islamabad (IIUI).
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a 
                href="#projects" 
                className="group bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 font-semibold"
              >
                <svg className="w-5 h-5 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                View Projects
              </a>
              
              <a 
                href="#contact" 
                className="group border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105 font-semibold text-center flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Me
              </a>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center lg:text-left">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="text-2xl font-bold text-blue-600">6 Months+</div>
                <div className="text-sm text-gray-600">Experience</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="text-2xl font-bold text-blue-600">2+</div>
                <div className="text-sm text-gray-600">Internships</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="text-2xl font-bold text-blue-600">MERN</div>
                <div className="text-sm text-gray-600">Stack</div>
              </div>
            </div>
          </div>

          {/* Profile Image/Icon */}
          <div className="lg:w-1/2 flex justify-center">
  <div className="relative">
    {/* Main Profile Picture Container */}
    <div className="w-80 h-80 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-2xl transform hover:scale-105 transition-all duration-500 overflow-hidden border-4 border-white/20 hover:border-white/30 group">
      {/* Profile Image with Loading State */}
      <div className="relative w-full h-full">
        <img 
          src="/profile.jpeg" 
          alt="Muhammad Saeed - MERN Stack Developer"
          className="w-full h-full object-cover rounded-full transform group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
          onLoad={(e) => {
            e.target.style.opacity = '1';
          }}
          onError={(e) => {
            e.target.style.display = 'none';
            const fallback = e.target.nextSibling;
            fallback.style.display = 'flex';
            fallback.style.opacity = '1';
          }}
          style={{ opacity: 0, transition: 'opacity 0.5s ease-in-out' }}
        />

        {/* Fallback content */}
        <div className="hidden absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white">
          <div className="text-center transform group-hover:scale-110 transition-transform duration-500">
            <div className="text-6xl font-bold mb-2">MS</div>
            <div className="text-lg font-light">Developer</div>
          </div>
        </div>
      </div>
    </div>

    {/* Floating Icons */}
    <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-white shadow-lg animate-bounce border-2 border-white/50 hover:scale-110 transition-transform duration-300 cursor-pointer">
      <span className="text-2xl hover:rotate-12 transition-transform duration-300">🚀</span>
    </div>
    
    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center text-white shadow-lg animate-pulse border-2 border-white/50 hover:scale-110 transition-transform duration-300 cursor-pointer">
      <span className="text-xl hover:rotate-12 transition-transform duration-300">💻</span>
    </div>

    <div className="absolute top-8 -right-8 w-12 h-12 bg-red-400 rounded-full flex items-center justify-center text-white shadow-lg animate-float border-2 border-white/50 hover:scale-110 transition-transform duration-300 cursor-pointer">
      <span className="text-lg hover:rotate-12 transition-transform duration-300">⭐</span>
    </div>
  </div>
</div>

        </div>
      </div>
    </section>
    </Layout>
  );
};

export default Hero;