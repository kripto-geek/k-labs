import { ReactNode } from 'react';

interface TerminalWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

const TerminalWindow = ({ title = 'terminal', children, className = '' }: TerminalWindowProps) => {
  return (
    <div className={`terminal-window ${className}`}>
      <div className="bg-gruvbox-gray px-4 py-2 flex items-center space-x-2 rounded-t-lg">
        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        <span className="text-sm font-mono ml-4 text-gruvbox-cream">{title}</span>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default TerminalWindow;
