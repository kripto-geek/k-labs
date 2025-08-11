import { useState, useEffect } from 'react';
import ASCIISkull from './ASCIISkull';

const Navigation = () => {
  const [currentCommand, setCurrentCommand] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { label: 'home', command: './home.exe', href: '#home' },
    { label: 'services', command: './work.sh', href: '#services' },
    { label: 'about', command: './about.py', href: '#about' },
    { label: 'portfolio', command: './portfolio.js', href: '#portfolio' },
    { label: 'contact', command: './contact.php', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.label);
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

  const handleNavClick = (item: typeof navItems[0]) => {
    setCurrentCommand(item.command);
    setActiveSection(item.label);
    
    const element = document.getElementById(item.label);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 p-2 transition-all duration-300 ${
      isScrolled ? 'backdrop-blur-md bg-gruvbox-dark/80' : ''
    }`}>
      <div className="terminal-window max-w-7xl mx-auto overflow-hidden">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-4">
            <ASCIISkull size="md" variant="logo" />
            <div className="hidden md:block">
              <div className="text-gruvbox-orange font-mono text-lg font-bold">K LABS</div>
              <div className="text-gruvbox-beige text-xs">Digital Necromancy</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-1 md:space-x-6 font-mono text-sm">
            <span className="hidden md:inline text-gruvbox-green">user@klabs:~$</span>
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item)}
                className={`px-3 py-1 rounded transition-all duration-200 hover:bg-gruvbox-gray ${
                  activeSection === item.label 
                    ? 'text-gruvbox-orange bg-gruvbox-gray' 
                    : 'text-gruvbox-cream hover:text-gruvbox-orange'
                }`}
              >
                <span className="hidden md:inline">{item.command}</span>
                <span className="md:hidden">{item.label}</span>
              </button>
            ))}
            <span className="animate-terminal-cursor text-gruvbox-orange ml-2">▊</span>
          </div>
        </div>
        
        {currentCommand && (
          <div className="bg-gruvbox-gray px-4 py-2 text-xs font-mono text-gruvbox-green border-t border-gruvbox-orange/20">
            $ {currentCommand} --executing...
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
