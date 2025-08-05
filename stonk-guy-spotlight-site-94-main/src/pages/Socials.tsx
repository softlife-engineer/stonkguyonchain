import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Twitter, Send, BarChart3, Rocket } from "lucide-react";

const Socials = () => {
  const socialLinks = [
    {
      name: "Twitter/X",
      icon: Twitter,
      url: "https://x.com/home/s401kstonks",
      description: "Follow us for real-time stonk updates and market insights",
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Telegram",
      icon: Send,
      url: "https://t.me/s401kStonks",
      description: "Join our community chat for instant discussions",
      color: "from-blue-400 to-blue-500"
    },
    {
      name: "Dexscreener",
      icon: BarChart3,
      url: "https://dexscreener.com/solana/9onese1x4zbayt236rwjymrufohs3knrgsz97l98rqfy",
      description: "Live trading data and charts for 401kStonks",
      color: "from-green-500 to-green-600"
    },
    {
      name: "RevShare Launchpad",
      icon: Rocket,
      url: "https://revshare.dev/token-landing/4X6pXmBHxYVmDDhKQ74w1GxDSqWsDT1AkUkbzRbhpoSq",
      description: "Explore our token launch and revenue sharing platform",
      color: "from-gold-600 to-gold-700"
    }
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-8 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold gradient-text">Connect With Us</h1>
          <p className="text-xl text-gray-300">
            Join our community across all platforms and never miss a stonk opportunity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <Card 
                key={social.name}
                className="bg-gradient-to-br from-gray-900 to-black border-gold-500/20 hover:border-gold-500/40 transition-all duration-300 group cursor-pointer"
                onClick={() => window.open(social.url, '_blank')}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 bg-gradient-to-r ${social.color} rounded-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gold-400 group-hover:text-gold-300 transition-colors">
                        {social.name}
                      </h3>
                      <p className="text-gray-300 text-sm mt-1">
                        {social.description}
                      </p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-gold-400 transition-colors" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-2xl p-8 border border-gold-500/30 text-center">
          <h2 className="text-2xl font-bold gradient-text mb-4">Stay Connected</h2>
          <p className="text-gray-300 mb-6">
            Don't miss out on the latest stonk picks, community votes, and diamond hand celebrations. 
            Follow us on all platforms to be part of the 401kStonks revolution!
          </p>
          <div className="flex justify-center space-x-4">
            <span className="text-2xl">💎</span>
            <span className="text-2xl">🚀</span>
            <span className="text-2xl">📈</span>
            <span className="text-2xl">🤝</span>
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-400">
            Have a question or suggestion? Reach out to us on any platform - we love hearing from our community!
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Socials;
