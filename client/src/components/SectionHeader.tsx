import { ReactNode } from 'react';
import ASCIISkull from './ASCIISkull';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  command?: string;
  children?: ReactNode;
  variant?: 'default' | 'code' | 'terminal';
}

const SectionHeader = ({ 
  title, 
  subtitle, 
  command, 
  children, 
  variant = 'default' 
}: SectionHeaderProps) => {
  
  if (variant === 'terminal') {
    return (
      <div className="text-center mb-16">
        <div className="terminal-window max-w-2xl mx-auto">
          <div className="p-8 font-mono">
            <div className="flex items-center justify-center mb-4">
              <ASCIISkull size="lg" variant="code" />
            </div>
            <div className="text-gruvbox-green mb-2">$ {command || 'execute_section.sh'}</div>
            <div className="text-gruvbox-orange mb-2">[████████████████████] 100%</div>
            <div className="text-gruvbox-cream mb-4">✓ {title} loaded</div>
            {subtitle && (
              <div className="text-gruvbox-beige mb-4">// {subtitle}</div>
            )}
            {children}
            <div className="text-gruvbox-green mt-4">Ready for input<span className="animate-terminal-cursor ml-1">▊</span></div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'code') {
    return (
      <div className="text-center mb-16">
        <div className="bg-gruvbox-bg border border-gruvbox-gray rounded-lg p-8 max-w-3xl mx-auto">
          <div className="font-mono text-sm mb-6">
            <div className="text-gruvbox-green mb-1">{'/* Section Initialization */'}</div>
            <div>
              <span className="text-gruvbox-orange">const </span>
              <span className="text-gruvbox-cream">{command || 'section'} = </span>
              <span className="text-gruvbox-beige">{'{'}</span>
            </div>
            <div className="ml-4">
              <span className="text-gruvbox-orange">title: </span>
              <span className="text-gruvbox-green">"{title}"</span>
              <span className="text-gruvbox-beige">,</span>
            </div>
            {subtitle && (
              <div className="ml-4">
                <span className="text-gruvbox-orange">description: </span>
                <span className="text-gruvbox-green">"{subtitle}"</span>
                <span className="text-gruvbox-beige">,</span>
              </div>
            )}
            <div className="ml-4">
              <span className="text-gruvbox-orange">initialized: </span>
              <span className="text-gruvbox-green">true</span>
            </div>
            <div className="text-gruvbox-beige">{'};'}</div>
          </div>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="text-center mb-16">
      <h2 className="text-5xl md:text-6xl font-bold mb-6">
        <span className="text-gruvbox-orange font-mono">[</span>
        <span className="text-gruvbox-cream">{title}</span>
        <span className="text-gruvbox-orange font-mono">]</span>
      </h2>
      {subtitle && (
        <p className="text-xl text-gruvbox-beige max-w-2xl mx-auto">{subtitle}</p>
      )}
      <div className="w-32 h-1 bg-gradient-to-r from-gruvbox-orange to-gruvbox-yellow mx-auto mt-6"></div>
      {children}
    </div>
  );
};

export default SectionHeader;