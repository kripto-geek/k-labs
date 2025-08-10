import { useEffect, useRef } from 'react';

const GeometricBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();

    // Geometric shapes data
    const shapes: Array<{
      x: number;
      y: number;
      size: number;
      rotation: number;
      speed: number;
      type: 'triangle' | 'hexagon' | 'diamond' | 'skull';
      opacity: number;
    }> = [];

    // Initialize shapes
    for (let i = 0; i < 25; i++) {
      shapes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 40 + 10,
        rotation: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.5 + 0.1,
        type: ['triangle', 'hexagon', 'diamond', 'skull'][Math.floor(Math.random() * 4)] as any,
        opacity: Math.random() * 0.1 + 0.02
      });
    }

    const drawTriangle = (x: number, y: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.lineTo(-size * 0.866, size * 0.5);
      ctx.lineTo(size * 0.866, size * 0.5);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    };

    const drawHexagon = (x: number, y: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const hx = size * Math.cos(angle);
        const hy = size * Math.sin(angle);
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    };

    const drawDiamond = (x: number, y: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.lineTo(size, 0);
      ctx.lineTo(0, size);
      ctx.lineTo(-size, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    };

    const drawSkull = (x: number, y: number, size: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      // Simple skull outline
      ctx.beginPath();
      ctx.arc(0, -size * 0.3, size * 0.7, 0, Math.PI * 2);
      ctx.stroke();
      
      // Eye sockets
      ctx.beginPath();
      ctx.arc(-size * 0.3, -size * 0.5, size * 0.15, 0, Math.PI * 2);
      ctx.arc(size * 0.3, -size * 0.5, size * 0.15, 0, Math.PI * 2);
      ctx.stroke();
      
      // Jaw
      ctx.beginPath();
      ctx.rect(-size * 0.4, size * 0.1, size * 0.8, size * 0.4);
      ctx.stroke();
      
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Set line style
      ctx.strokeStyle = '#d79921'; // gruvbox orange
      ctx.lineWidth = 1;
      
      shapes.forEach(shape => {
        ctx.globalAlpha = shape.opacity;
        
        switch (shape.type) {
          case 'triangle':
            drawTriangle(shape.x, shape.y, shape.size, shape.rotation);
            break;
          case 'hexagon':
            drawHexagon(shape.x, shape.y, shape.size, shape.rotation);
            break;
          case 'diamond':
            drawDiamond(shape.x, shape.y, shape.size, shape.rotation);
            break;
          case 'skull':
            drawSkull(shape.x, shape.y, shape.size, shape.rotation);
            break;
        }
        
        // Update position and rotation
        shape.rotation += shape.speed * 0.01;
        shape.y += shape.speed * 0.3;
        
        // Reset position if off screen
        if (shape.y > canvas.height + shape.size) {
          shape.y = -shape.size;
          shape.x = Math.random() * canvas.width;
        }
      });
      
      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.1 }}
    />
  );
};

export default GeometricBackground;