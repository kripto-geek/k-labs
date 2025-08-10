import { useEffect, useRef } from 'react';

const MatrixBackground = () => {
  const matrixRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const characters = '01ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ';
    let animationFrameId: number;

    const createMatrixChar = () => {
      if (!matrixRef.current) return;

      const char = document.createElement('div');
      char.className = 'matrix-char';
      char.textContent = characters.charAt(Math.floor(Math.random() * characters.length));
      char.style.left = Math.random() * 100 + '%';
      char.style.animationDuration = (Math.random() * 3 + 2) + 's';
      char.style.opacity = (Math.random() * 0.3).toString();
      matrixRef.current.appendChild(char);

      setTimeout(() => {
        if (char.parentNode) {
          char.remove();
        }
      }, 5000);
    };

    const animate = () => {
      if (Math.random() < 0.1) {
        createMatrixChar();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return <div ref={matrixRef} className="matrix-bg" />;
};

export default MatrixBackground;
