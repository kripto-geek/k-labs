import { useEffect, useState } from 'react';
import GeometricBackground from '@/components/GeometricBackground';
import Navigation from '@/components/Navigation';
import ASCIISkull from '@/components/ASCIISkull';
import TerminalWindow from '@/components/TerminalWindow';
import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';
import ContactTerminal from '@/components/ContactTerminal';
import { Button } from '@/components/ui/button';
import wallpaperPath from '@assets/wall-02_1754801844515.webp';

const Home = () => {
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number}>>([]);

  useEffect(() => {
    // Parallax effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      
      const parallaxLayers = document.querySelectorAll('.parallax-layer');
      parallaxLayers.forEach(layer => {
        (layer as HTMLElement).style.transform = `translate3d(0, ${rate}px, 0)`;
      });
    };

    // Mouse particle effect
    const handleMouseMove = (e: MouseEvent) => {
      const newParticle = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY
      };
      
      setParticles(prev => [...prev.slice(-4), newParticle]);
    };

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, observerOptions);

    const observeElements = document.querySelectorAll('.card-3d, .terminal-window');
    observeElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const services = [
    {
      icon: 'code' as const,
      command: 'web_dev.exe',
      title: 'Full-Stack Development',
      description: 'Crafting digital experiences that blur the line between art and code. From concept to deployment, we build scalable, performant web applications.',
      technologies: ['React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL'],
      price: '$5,000',
      featured: true
    },
    {
      icon: 'palette' as const,
      command: 'ui_design.psd',
      title: 'UI/UX Design',
      description: 'Creating interfaces that users love and remember. Every pixel placed with intention, every interaction designed for delight.',
      technologies: ['Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research'],
      price: '$3,000'
    },
    {
      icon: 'terminal' as const,
      command: 'api_dev.json',
      title: 'API Development',
      description: 'Building robust backends that power your applications. Scalable architectures that grow with your business.',
      technologies: ['REST APIs', 'GraphQL', 'Microservices', 'Docker', 'AWS'],
      price: '$4,000'
    },
    {
      icon: 'brush' as const,
      command: 'branding.ai',
      title: 'Brand Identity',
      description: 'Forging memorable brands that stand out in the digital landscape. From logos to complete brand systems.',
      technologies: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Print Design'],
      price: '$2,500'
    },
    {
      icon: 'play' as const,
      command: 'animation.mp4',
      title: 'Motion Graphics',
      description: 'Bringing static designs to life with stunning animations and interactive experiences.',
      technologies: ['After Effects', 'Lottie', 'CSS Animations', 'WebGL', 'Three.js'],
      price: '$3,500'
    },
    {
      icon: 'zap' as const,
      command: 'optimize.sh',
      title: 'Performance Optimization',
      description: 'Supercharging your digital presence for speed and efficiency. Every millisecond matters.',
      technologies: ['Core Web Vitals', 'SEO', 'Performance Audits', 'CDN Setup'],
      price: '$2,000'
    }
  ];

  const portfolioProjects = [
    {
      command: 'project_necropolis',
      title: 'Digital Architecture',
      description: 'A complete brand overhaul for a futuristic architecture firm. Clean lines meet digital chaos.',
      technologies: ['React', 'Three.js', 'GSAP'],
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      imageAlt: 'Modern architectural blueprint with technical drawings'
    },
    {
      command: 'project_machina',
      title: 'Industrial Interface',
      description: 'Manufacturing dashboard that transforms complex data into intuitive visual narratives.',
      technologies: ['Vue.js', 'D3.js', 'Node.js'],
      imageUrl: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      imageAlt: 'Complex industrial machinery with metallic textures'
    },
    {
      command: 'project_synthwave',
      title: 'Retro Gaming Hub',
      description: 'A nostalgic journey through pixel art and 8-bit soundscapes. Gaming platform reimagined.',
      technologies: ['WebGL', 'Canvas API', 'Web Audio'],
      imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      imageAlt: 'Vibrant geometric patterns and abstract shapes'
    },
    {
      command: 'project_neural',
      title: 'AI Visualization',
      description: 'Making artificial intelligence tangible through interactive data visualization and neural network mapping.',
      technologies: ['TensorFlow.js', 'Python', 'WebRTC'],
      imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      imageAlt: 'Futuristic cyberpunk interface with neon elements'
    }
  ];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gruvbox-dark text-gruvbox-cream overflow-x-hidden">
      <GeometricBackground />
      
      {/* Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle animate-ping"
          style={{
            left: particle.x,
            top: particle.y,
            position: 'fixed',
            zIndex: 10,
            pointerEvents: 'none'
          }}
        />
      ))}

      <Navigation />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-gruvbox-dark via-gruvbox-bg to-gruvbox-dark"></div>
        <div className="parallax-layer">
          <img 
            src={wallpaperPath}
            alt="Gruvbox skull wallpaper inspiration"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        </div>
        
        <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - ASCII Art & Branding */}
            <div className="space-y-8">
              <div className="animate-float">
                <ASCIISkull size="xl" variant="logo" className="mx-auto" />
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold glitch-text font-mono" data-text="K LABS">
                  K LABS
                </h1>
                <div className="text-xl md:text-2xl text-gruvbox-orange-light font-mono">
                  {'<'} Digital Necromancy Studio {'/>'} 
                </div>
                <p className="text-gruvbox-beige text-lg max-w-md mx-auto">
                  Where code meets art. We resurrect ideas and breathe life into digital experiences.
                </p>
              </div>
            </div>

            {/* Right Column - Terminal Interface */}
            <div className="space-y-6">
              <TerminalWindow title="klabs_init.sh" className="text-left">
                <div className="font-mono text-sm space-y-2">
                  <div className="text-gruvbox-green">$ sudo ./initialize_klabs.sh</div>
                  <div className="text-gruvbox-orange">[████████████████████] 100%</div>
                  <div className="text-gruvbox-cream">✓ Creative engines: ONLINE</div>
                  <div className="text-gruvbox-cream">✓ Code compilers: READY</div>
                  <div className="text-gruvbox-cream">✓ Design tools: LOADED</div>
                  <div className="text-gruvbox-cream">✓ Digital necromancy: ENABLED</div>
                  <div className="text-gruvbox-green mt-4">
                    System ready for collaboration...
                    <span className="animate-terminal-cursor ml-1">▊</span>
                  </div>
                </div>
              </TerminalWindow>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-gruvbox-orange hover:bg-gruvbox-orange-dark text-gruvbox-dark font-semibold transform hover:scale-105 transition-all"
                  onClick={() => handleScrollTo('contact')}
                >
                  ./start_project.exe
                </Button>
                <Button 
                  variant="outline" 
                  className="border-gruvbox-orange text-gruvbox-orange hover:bg-gruvbox-orange hover:text-gruvbox-dark font-semibold"
                  onClick={() => handleScrollTo('portfolio')}
                >
                  ./view_portfolio.sh
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Floating ASCII Elements */}
        <div className="absolute top-32 right-16 animate-float opacity-30 hidden lg:block">
          <ASCIISkull size="md" variant="fire" />
        </div>
        <div className="absolute bottom-40 left-16 animate-float opacity-30 hidden lg:block" style={{ animationDelay: '-2s' }}>
          <ASCIISkull size="lg" variant="code" />
        </div>
        <div className="absolute top-2/3 right-1/4 animate-float opacity-20 hidden xl:block" style={{ animationDelay: '-4s' }}>
          <ASCIISkull size="sm" variant="default" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 relative scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="SERVICES"
            subtitle="Digital solutions crafted with precision and creativity"
            command="list_services.sh"
            variant="terminal"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-gruvbox-bg relative scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="ABOUT"
            subtitle="The masters behind the digital necromancy"
            command="cat ./about_klabs.md"
            variant="code"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Philosophy */}
            <TerminalWindow title="philosophy.txt">
              <div className="space-y-4">
                <h3 className="text-gruvbox-orange font-mono text-lg">Our Creed</h3>
                <div className="text-sm text-gruvbox-beige space-y-2">
                  <p>Code is poetry in motion.</p>
                  <p>Design is the soul of functionality.</p>
                  <p>Every project is a resurrection of ideas into digital reality.</p>
                </div>
                <div className="text-gruvbox-green text-xs">
                  Last modified: {new Date().toLocaleDateString()}
                </div>
              </div>
            </TerminalWindow>

            {/* Skills */}
            <TerminalWindow title="skills.json">
              <div className="font-mono text-xs space-y-2">
                <div className="text-gruvbox-green">{'{'}</div>
                <div className="ml-2">
                  <div><span className="text-gruvbox-orange">"frontend"</span>: <span className="text-gruvbox-green">["React", "Vue", "Angular"]</span>,</div>
                  <div><span className="text-gruvbox-orange">"backend"</span>: <span className="text-gruvbox-green">["Node.js", "Python", "Go"]</span>,</div>
                  <div><span className="text-gruvbox-orange">"database"</span>: <span className="text-gruvbox-green">["PostgreSQL", "MongoDB"]</span>,</div>
                  <div><span className="text-gruvbox-orange">"design"</span>: <span className="text-gruvbox-green">["Figma", "Adobe Suite"]</span>,</div>
                  <div><span className="text-gruvbox-orange">"cloud"</span>: <span className="text-gruvbox-green">["AWS", "Vercel", "Docker"]</span>,</div>
                  <div><span className="text-gruvbox-orange">"magic_level"</span>: <span className="text-gruvbox-yellow">"LEGENDARY"</span></div>
                </div>
                <div className="text-gruvbox-green">{'}'}</div>
              </div>
            </TerminalWindow>

            {/* Stats */}
            <TerminalWindow title="stats.py">
              <div className="font-mono text-xs space-y-2">
                <div className="text-gruvbox-green"># Digital Necromancy Stats</div>
                <div><span className="text-gruvbox-orange">projects_resurrected</span> = <span className="text-gruvbox-yellow">50+</span></div>
                <div><span className="text-gruvbox-orange">coffee_consumed</span> = <span className="text-gruvbox-yellow">"∞"</span></div>
                <div><span className="text-gruvbox-orange">bugs_vanquished</span> = <span className="text-gruvbox-yellow">9999</span></div>
                <div><span className="text-gruvbox-orange">dreams_coded</span> = <span className="text-gruvbox-yellow">100+</span></div>
                <div><span className="text-gruvbox-orange">client_satisfaction</span> = <span className="text-gruvbox-yellow">98.5</span>%</div>
                <div className="mt-4 text-gruvbox-green">print("Ready to code your vision!")</div>
              </div>
            </TerminalWindow>
          </div>

          {/* Team Preview */}
          <div className="text-center">
            <div className="inline-block terminal-window p-8">
              <h3 className="text-2xl font-bold mb-4 text-gruvbox-orange font-mono">
                ./meet_the_necromancers.sh
              </h3>
              <p className="text-gruvbox-beige mb-6 max-w-2xl">
                A collective of digital artisans, code poets, and pixel perfectionists. 
                We don't just build websites – we craft digital experiences that haunt users' minds in the best possible way.
              </p>
              <Button className="bg-gruvbox-gray hover:bg-gruvbox-orange text-gruvbox-cream hover:text-gruvbox-dark">
                ./view_team_profiles.exe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section id="portfolio" className="py-24 px-4 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="PORTFOLIO"
            subtitle="Witness the resurrection of ideas into digital reality"
            command="ls ./completed_projects/"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {portfolioProjects.map((project, index) => (
              <div key={index} className="terminal-window group overflow-hidden card-3d">
                <div className="relative">
                  <img 
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gruvbox-dark via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="font-mono text-gruvbox-orange text-sm mb-1">./{project.command}</div>
                    <h3 className="text-xl font-bold text-gruvbox-cream">{project.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gruvbox-beige mb-4 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-2 py-1 bg-gruvbox-dark text-gruvbox-cream text-xs rounded border border-gruvbox-gray">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-xs text-gruvbox-green font-mono">Status: COMPLETED</div>
                    <Button size="sm" variant="outline" className="border-gruvbox-orange text-gruvbox-orange hover:bg-gruvbox-orange hover:text-gruvbox-dark text-xs">
                      ./view_details.sh
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Portfolio CTA */}
          <div className="text-center">
            <TerminalWindow title="portfolio_request.sh" className="max-w-2xl mx-auto">
              <div className="text-center space-y-4">
                <div className="font-mono text-sm text-gruvbox-green">$ ./request_full_portfolio.exe</div>
                <p className="text-gruvbox-beige">
                  Want to see the complete collection of our digital resurrections? 
                  Each project tells a story of transformation from concept to reality.
                </p>
                <Button className="bg-gruvbox-orange hover:bg-gruvbox-orange-dark text-gruvbox-dark font-semibold">
                  Access Full Portfolio
                </Button>
              </div>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* Contact Terminal */}
      <section id="contact" className="py-24 px-4 bg-gruvbox-bg scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <ContactTerminal />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 bg-gruvbox-bg border-t border-gruvbox-gray">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <ASCIISkull size="md" variant="logo" />
              <p className="text-gruvbox-beige text-sm">
                Digital necromancy at its finest. We resurrect ideas and breathe life into digital experiences.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-gruvbox-orange font-mono text-lg mb-4">./quick_nav</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#home" className="text-gruvbox-cream hover:text-gruvbox-orange transition-colors">./home.exe</a></li>
                <li><a href="#services" className="text-gruvbox-cream hover:text-gruvbox-orange transition-colors">./services.sh</a></li>
                <li><a href="#about" className="text-gruvbox-cream hover:text-gruvbox-orange transition-colors">./about.py</a></li>
                <li><a href="#portfolio" className="text-gruvbox-cream hover:text-gruvbox-orange transition-colors">./portfolio.js</a></li>
                <li><a href="#contact" className="text-gruvbox-cream hover:text-gruvbox-orange transition-colors">./contact.php</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-gruvbox-orange font-mono text-lg mb-4">./services</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-gruvbox-cream">Full-Stack Development</li>
                <li className="text-gruvbox-cream">UI/UX Design</li>
                <li className="text-gruvbox-cream">API Development</li>
                <li className="text-gruvbox-cream">Brand Identity</li>
                <li className="text-gruvbox-cream">Motion Graphics</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-gruvbox-orange font-mono text-lg mb-4">./connect</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-gruvbox-green">{'>'}</span>
                  <span className="text-gruvbox-cream">hello@klabs.dev</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gruvbox-green">{'>'}</span>
                  <span className="text-gruvbox-cream">github.com/klabs</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gruvbox-green">{'>'}</span>
                  <span className="text-gruvbox-cream">@klabs_dev</span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gruvbox-gray pt-8 text-center">
            <div className="font-mono text-sm space-y-2">
              <div className="text-gruvbox-green">$ echo "© 2024 K LABS - Digital Necromancy Studio"</div>
              <div className="text-gruvbox-beige">
                © 2024 K LABS. All digital souls reserved. 
                <span className="text-gruvbox-orange"> Crafted with dark magic and clean code</span>
              </div>
              <div className="text-gruvbox-green text-xs">
                Last commit: {new Date().toISOString().split('T')[0]} | Build: STABLE | Status: ONLINE
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
