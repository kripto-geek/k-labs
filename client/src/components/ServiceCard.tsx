import { Code, Palette, Brush, Fingerprint, Play, Lightbulb, Terminal, Zap } from 'lucide-react';
import { useLocation } from 'wouter';

interface ServiceCardProps {
  icon: 'code' | 'palette' | 'brush' | 'fingerprint' | 'play' | 'lightbulb' | 'terminal' | 'zap';
  command: string;
  title: string;
  description: string;
  technologies: string[];
  price?: string;
  featured?: boolean;
}

const ServiceCard = ({ 
  icon, 
  command, 
  title, 
  description, 
  technologies, 
  price,
  featured = false
}: ServiceCardProps) => {
  const [, setLocation] = useLocation();

  const icons = {
    code: Code,
    palette: Palette,
    brush: Brush,
    fingerprint: Fingerprint,
    play: Play,
    lightbulb: Lightbulb,
    terminal: Terminal,
    zap: Zap
  };

  const IconComponent = icons[icon];

  const handleBuyClick = () => {
    setLocation(`/checkout?service=${encodeURIComponent(title)}&price=${encodeURIComponent(price || 'N/A')}`);
  };

  return (
    <div className={`terminal-window card-3d group relative overflow-hidden ${
      featured ? 'ring-2 ring-gruvbox-orange scale-105' : ''
    }`}>
      {featured && (
        <div className="absolute top-0 right-0 bg-gruvbox-orange text-gruvbox-dark px-3 py-1 text-xs font-bold rounded-bl-lg">
          FEATURED
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gruvbox-gray rounded-lg flex items-center justify-center group-hover:bg-gruvbox-orange transition-colors duration-300">
              <IconComponent className="text-gruvbox-orange group-hover:text-gruvbox-dark transition-colors duration-300" size={24} />
            </div>
            <div>
              <div className="font-mono text-gruvbox-orange text-sm">./{command}</div>
              <div className="text-xs text-gruvbox-beige">executable</div>
            </div>
          </div>
          {price && (
            <div className="text-right">
              <div className="text-gruvbox-orange font-bold">{price}</div>
              <div className="text-xs text-gruvbox-beige">starting at</div>
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold mb-3 text-gruvbox-cream group-hover:text-gruvbox-orange transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-gruvbox-beige mb-6 text-sm leading-relaxed">{description}</p>
        
        <div className="space-y-3">
          <div className="text-xs text-gruvbox-green font-mono">// Technologies:</div>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <span 
                key={index} 
                className="px-2 py-1 bg-gruvbox-dark text-gruvbox-cream text-xs rounded border border-gruvbox-gray hover:border-gruvbox-orange transition-colors duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gruvbox-gray">
          <div 
            onClick={handleBuyClick}
            className="w-full bg-gruvbox-gray hover:bg-gruvbox-orange text-gruvbox-cream hover:text-gruvbox-dark py-2 px-4 rounded font-mono text-sm transition-all duration-300 hover:scale-105 text-center cursor-pointer"
          >
            Execute Command
          </div>
        </div>
      </div>
      
      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gruvbox-orange/0 to-gruvbox-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default ServiceCard;
