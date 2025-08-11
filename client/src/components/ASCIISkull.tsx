import { useState, useEffect } from 'react';

interface ASCIISkullProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'fire' | 'code' | 'logo';
}

const ASCIISkull = ({ className = '', size = 'sm', variant = 'default' }: ASCIISkullProps) => {
  const [currentState, setCurrentState] = useState(0);

  const skullVariants = {
    default: [
      `
   ╔═════════╗
  ╔▓▓▓▓▓▓▓▓▓▓▓╗
 ╔▓▓▓▓▓▓▓▓▓▓▓▓▓╗
╔▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓╗
║▓▓ █ ▓▓▓▓▓ █ ▓▓║
║▓▓▓▓▓▓▓█▓▓▓▓▓▓▓║
║▓▓▓█▓▓▓▓▓▓█▓▓▓▓║
 ║▓▓▓▓ ▀▀▀ ▓▓▓▓║
  ║▓▓▓▓▓▓▓▓▓▓▓║
  ║═══════════║`,
      `
   ╔═════════╗
  ╔▓▓▓▓▓▓▓▓▓▓▓╗
 ╔▓▓▓▓▓▓▓▓▓▓▓▓▓╗
╔▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓╗
║▓▓ ▀ ▓▓▓▓▓ ▀ ▓▓║
║▓▓▓▓▓▓▓█▓▓▓▓▓▓▓║
║▓▓▓▓█▓▓▓▓▓█▓▓▓▓║
 ║▓▓▓▓ ╚═╝ ▓▓▓▓║
  ║▓▓▓▓▓▓▓▓▓▓▓║
  ║═══════════║`

    ],
    fire: [
      `
  ██████████
██▒▒▒▒▒▒▒▒▒▒██
██▒▒██▒▒██▒▒██
██▒▒▒▒▒▒▒▒▒▒██
██▒▒▒▒▒▒▒▒▒▒██
██▒▒▒▒▒▒▒▒▒▒██
██████▒▒██████
    ██▒▒██
    ██████

   `,
      `
        ██  ██
          ██
      ██████████
    ██▒▒██▒▒██▒▒██
  ████▒▒████▒▒▒▒████
    ██▒▒▒▒▒▒▒▒▒▒██
      ██▒▒  ▒▒██
        ██████
   `
    ],
    code: [
      `________________________________________________
|      _____________________________           |
| [][] _____________________________ [_][_][_] |
| [][] [_][_][_] [_][_][_][_] [_][_] [_][_][_] |
|                                              |
| [][] [][][][][][][][][][][][][][_] [][][][]  |
| [][] [_][][][][][][][][][][][][][] [][][][]  |
| [][] [__][][][][][][][][][][][][_] [][][][]  |
| [][] [___][][][][][][][][][][][__] [__][][]  |
|          [_][______________][_]              |
|______________________________________________|
   `
    ],
    logo: [
      `
│    ██   ██   ██ │
│  ██████████  ██ │
│    ██  ██    ██ │
│  ██████████     │
│    ██  ██    ██ │
│                 │
│   K - L A B S   │`
    ]
  };

  const sizeClasses = {
    sm: 'text-[6px] leading-[0.7]',
    md: 'text-[8px] leading-[0.7]',
    lg: 'text-[10px] leading-[0.7]',
    xl: 'text-[12px] leading-[0.7]'
  };

  useEffect(() => {
    if (variant === 'logo') return; // Logo variant doesn't animate

    const interval = setInterval(() => {
      setCurrentState((prev) => (prev + 1) % skullVariants[variant].length);
    }, 2000);

    return () => clearInterval(interval);
  }, [variant]);

  const currentSkull = variant === 'logo'
    ? skullVariants[variant][0]
    : skullVariants[variant][currentState];

  return (
    <div className={`font-mono select-none ${sizeClasses[size]} ${className}`}>
      <pre className="text-gruvbox-orange-light leading-none whitespace-pre">
        {currentSkull}
      </pre>
    </div>
  );
};

export default ASCIISkull;
