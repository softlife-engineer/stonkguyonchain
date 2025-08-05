
import { useState, useEffect } from "react";

const ScrollingStonkGuy = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setIsVisible(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-40 pointer-events-none"
      style={{
        transform: `translateY(${Math.sin(scrollY * 0.01) * 10}px)`,
      }}
    >
      <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-gold-400/20 to-gold-600/20 rounded-full animate-bounce shadow-lg">
        <div className="absolute inset-1 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border-2 border-gold-500/50 flex items-center justify-center">
          <span className="text-lg md:text-2xl">🤵</span>
        </div>
      </div>
    </div>
  );
};

export default ScrollingStonkGuy;
