import { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-200/50 py-2' 
        : 'bg-transparent py-4'
    }`}>
      <nav className="container mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo with image */}
          <a 
            href="#home" 
            className="group relative"
            onClick={() => setActiveSection('home')}
          >
            <div className={`
              text-2xl font-bold transition-all duration-500 transform
              ${isScrolled ? 'text-gray-800' : 'text-blue-700'}
              group-hover:text-blue-600
              flex items-center gap-2
            `}>
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 overflow-hidden
                ${isScrolled 
                  ? 'bg-blue-100 group-hover:bg-blue-200' 
                  : 'bg-white/20 group-hover:bg-white/40'
                }
                border-2 border-blue-500/30 group-hover:border-blue-500/60
                group-hover:scale-110 group-hover:rotate-12
              `}>
                {/* Logo Image */}
                <img 
                  src="/logo.png" // Use forward slash for public folder
                  alt="Muhammad Saeed - MERN Stack Developer"
                  className="w-10 h-10 object-cover rounded-full transition-all duration-300 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback if image doesn't load
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback text if image fails to load */}
                <div className="hidden items-center justify-center w-full h-full text-sm font-bold text-blue-600">
                  MS
                </div>
              </div>
              <span className="hidden sm:block transition-all duration-300 opacity-100 group-hover:opacity-0">
                Portfolio
              </span>
            </div>
            
            {/* Ripple effect on hover */}
            <div className="absolute -inset-2 rounded-full bg-blue-200/30 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-ping"></div>
          </a>
          
          {/* Desktop Menu with enhanced animations */}
          <div className="hidden md:flex space-x-1">
            {navItems.map((item, index) => (
              <a 
                key={item.name}
                href={item.href}
                onClick={() => setActiveSection(item.href.substring(1))}
                className={`
                  relative px-6 py-3 rounded-lg font-medium transition-all duration-500 transform
                  ${activeSection === item.href.substring(1)
                    ? 'text-blue-600 scale-105 bg-blue-50/80 shadow-lg'
                    : isScrolled 
                      ? 'text-gray-600 hover:text-blue-600' 
                      : 'text-gray-600 hover:text-blue-600'
                  }
                  hover:scale-105 hover:bg-blue-50/50
                  group
                `}
                style={{ 
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Animated background */}
                <div className={`
                  absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 
                  opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-95 group-hover:scale-100
                  ${activeSection === item.href.substring(1) ? 'opacity-100 scale-100' : ''}
                `}></div>
                
                {item.name}
                
                {/* Enhanced underline animation */}
                <span className={`
                  absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 
                  transition-all duration-500 transform -translate-x-1/2
                  group-hover:w-4/5
                  ${activeSection === item.href.substring(1) ? 'w-4/5' : ''}
                `}></span>
                
                {/* Top border on active */}
                <span className={`
                  absolute top-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 
                  transition-all duration-500 transform -translate-x-1/2
                  ${activeSection === item.href.substring(1) ? 'w-3/5' : ''}
                `}></span>
                
                {/* Floating dots */}
                <div className={`
                  absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full opacity-0
                  transition-all duration-300
                  ${activeSection === item.href.substring(1) ? 'opacity-100 animate-ping' : ''}
                `}></div>
              </a>
            ))}
          </div>

          {/* Enhanced Mobile Menu Button */}
          <button 
            className={`
              md:hidden p-3 rounded-xl transition-all duration-500
              ${isScrolled 
                ? 'bg-gray-100 hover:bg-blue-100 text-gray-600 hover:text-blue-600' 
                : 'bg-white/20 hover:bg-blue-500/30 text-white hover:text-blue-200'
              }
              transform hover:scale-110 hover:rotate-180
            `}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 relative">
              {/* Animated hamburger lines */}
              <span className={`
                absolute left-0 top-1 w-6 h-0.5 transition-all duration-500
                ${isScrolled ? 'bg-gray-600' : 'bg-white'}
                ${isMenuOpen ? 'rotate-45 top-3 bg-blue-600' : ''}
              `}></span>
              <span className={`
                absolute left-0 top-3 w-6 h-0.5 transition-all duration-500
                ${isScrolled ? 'bg-gray-600' : 'bg-white'}
                ${isMenuOpen ? 'opacity-0 -translate-x-4' : ''}
              `}></span>
              <span className={`
                absolute left-0 top-5 w-6 h-0.5 transition-all duration-500
                ${isScrolled ? 'bg-gray-600' : 'bg-white'}
                ${isMenuOpen ? '-rotate-45 top-3 bg-blue-600' : ''}
              `}></span>
              
              {/* Circular background animation */}
              <div className={`
                absolute inset-0 rounded-full border-2 transition-all duration-500
                ${isScrolled ? 'border-gray-300' : 'border-white/30'}
                ${isMenuOpen ? 'border-blue-500/50 scale-150 rotate-180' : ''}
              `}></div>
            </div>
          </button>
        </div>

        {/* Enhanced Mobile Menu */}
        <div className={`
          md:hidden transition-all duration-700 ease-out overflow-hidden
          ${isMenuOpen 
            ? 'max-h-96 opacity-100 mt-4 translate-y-0' 
            : 'max-h-0 opacity-0 -translate-y-4'
          }
        `}>
          <div className={`
            bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-4 border border-gray-200/50
            transform transition-all duration-500
            ${isMenuOpen ? 'scale-100 rotate-0' : 'scale-95 -rotate-3'}
          `}>
            {navItems.map((item, index) => (
              <a 
                key={item.name}
                href={item.href}
                onClick={() => {
                  setIsMenuOpen(false);
                  setActiveSection(item.href.substring(1));
                }}
                className={`
                  flex items-center justify-between py-4 px-4 rounded-xl transition-all duration-500 transform
                  ${activeSection === item.href.substring(1)
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white scale-105 shadow-lg'
                    : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:scale-105'
                  }
                  border-b border-gray-100/50 last:border-0
                  group
                `}
                style={{ 
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <span className="font-semibold flex-1 text-center">{item.name}</span>
                
                {/* Animated arrow */}
                <svg 
                  className={`
                    w-4 h-4 transition-all duration-500 transform
                    ${activeSection === item.href.substring(1) 
                      ? 'translate-x-1 rotate-0 opacity-100' 
                      : 'group-hover:translate-x-1 opacity-0 group-hover:opacity-100'
                    }
                  `} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                
                {/* Active indicator */}
                <div className={`
                  w-2 h-2 rounded-full transition-all duration-500
                  ${activeSection === item.href.substring(1) 
                    ? 'bg-white scale-125' 
                    : 'bg-blue-500/0 group-hover:bg-blue-500/50'
                  }
                `}></div>
              </a>
            ))}
            
            {/* Mobile menu footer */}
            <div className="mt-4 pt-4 border-t border-gray-200/50 text-center">
              <p className="text-sm text-gray-500 animate-pulse">
                👆 Tap to navigate
              </p>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Progress bar */}
      <div className={`
        absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 
        transition-all duration-1000 transform origin-left
        ${isScrolled ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}
      `}></div>
    </header>
  );
};

export default Header;