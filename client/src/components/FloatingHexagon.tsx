interface FloatingHexagonProps {
  className?: string;
  animationDelay?: number;
}

const FloatingHexagon = ({ className = '', animationDelay = 0 }: FloatingHexagonProps) => {
  return (
    <div 
      className={`animate-float ${className}`}
      style={{ animationDelay: `${animationDelay}s` }}
    >
      <div className="hexagon"></div>
    </div>
  );
};

export default FloatingHexagon;
