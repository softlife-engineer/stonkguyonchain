
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <Layout>
      <div className="min-h-screen flex flex-col p-4 md:p-8">
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Hero Text */}
            <div className="space-y-6 md:space-y-8 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold gradient-text leading-tight">
                401kStonks
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Transform your retirement strategy with smart crypto investments. 
                Join the 401kS community and take control of your financial future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  asChild
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-black font-bold py-3 px-6 md:px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Link to="/how-to-buy">Buy 401kS</Link>
                </Button>
                <Button 
                  asChild
                  variant="outline"
                  className="border-gold-500 text-gold-400 hover:bg-gold-500/10 py-3 px-6 md:px-8 rounded-lg transition-all duration-300"
                >
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>

            {/* Hero Image - Stonk Guy */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-60 h-60 sm:w-80 sm:h-80 bg-gradient-to-br from-gold-400/20 to-gold-600/20 rounded-full animate-float shadow-2xl flex items-center justify-center overflow-hidden">
                  <img 
                    src="/lovable-uploads/03f8a887-0167-49c0-9c20-a312ef121065.png" 
                    alt="401kStonks Logo" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-6 h-6 sm:w-8 sm:h-8 bg-gold-400 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-8 -left-8 w-4 h-4 sm:w-6 sm:h-6 bg-gold-500 rounded-full animate-pulse"></div>
                <div className="absolute top-1/2 -left-8 sm:-left-12 w-3 h-3 sm:w-4 sm:h-4 bg-gold-300 rounded-full animate-ping"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-16 md:mt-20 w-full max-w-4xl mx-auto px-4 md:px-8">
          <div className="bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gold-500/20 text-center">
            <h2 className="text-xl md:text-2xl font-bold gradient-text mb-4">Ready to Start?</h2>
            <p className="text-gray-300 mb-6">
              401kS is your gateway to smart crypto investments. Learn how to get started and join our growing community.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
