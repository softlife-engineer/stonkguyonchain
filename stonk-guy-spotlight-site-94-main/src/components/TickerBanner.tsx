
import { useState, useEffect } from "react";

const TickerBanner = () => {
  const [currentBuy, setCurrentBuy] = useState("AAPL");
  
  const buyOptions = ["AAPL", "MSFT", "GOOGL", "TSLA", "NVDA", "AMD", "META"];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBuy(prev => {
        const currentIndex = buyOptions.indexOf(prev);
        return buyOptions[(currentIndex + 1) % buyOptions.length];
      });
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-gold-500 to-gold-600 text-black py-2 md:py-3 overflow-hidden relative">
      <div className="animate-marquee whitespace-nowrap">
        <span className="text-sm md:text-lg font-bold mx-4">
          🚀 Latest 401kStonks Buy: ${currentBuy} - Diamond Hands Loading... 💎
        </span>
        <span className="text-sm md:text-lg font-bold mx-4">
          🚀 Latest 401kStonks Buy: ${currentBuy} - Diamond Hands Loading... 💎
        </span>
      </div>
    </div>
  );
};

export default TickerBanner;
