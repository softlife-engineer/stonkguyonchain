
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, ExternalLink, Twitter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ShillTemplates = () => {
  const { toast } = useToast();

  const shillTemplates = [
    {
      id: 1,
      title: "Diamond Hands Special",
      content: "Just bought more $401KSTONKS with my diamond hands! 💎🙌 This isn't just an investment, it's a retirement revolution! Who else is building their future one stonk at a time? #401kStonks #DiamondHands #RetirementGoals",
      category: "Bullish"
    },
    {
      id: 2,
      title: "FOMO Alert",
      content: "Don't sleep on $401KSTONKS! 🚀 While you're watching from the sidelines, smart money is accumulating. Your future self will thank you for getting in now! #FOMO #401kStonks #ToTheMoon",
      category: "Urgent"
    },
    {
      id: 3,
      title: "Community Power",
      content: "The $401KSTONKS community is the strongest I've ever seen! 🤝 We're not just investors, we're a family building generational wealth together. Join us! #CommunityFirst #401kStonks #StrongerTogether",
      category: "Community"
    },
    {
      id: 4,
      title: "Retirement Flex",
      content: "Imagine retiring early because you believed in $401KSTONKS when others didn't! 🏖️ Your 401k deserves better than boring mutual funds. Time to level up! #RetireEarly #401kStonks #FinancialFreedom",
      category: "Lifestyle"
    },
    {
      id: 5,
      title: "Technical Analysis",
      content: "The charts don't lie! $401KSTONKS is showing all the signs of a massive breakout! 📈 Strong support, growing volume, and diamond-handed holders. This is your entry point! #TechnicalAnalysis #401kStonks #Breakout",
      category: "Analysis"
    },
    {
      id: 6,
      title: "Daily Reminder",
      content: "Daily reminder that $401KSTONKS is still massively undervalued! 💰 The market hasn't caught up to what we're building here. When it does... 🚀🚀🚀 #DailyReminder #401kStonks #Undervalued",
      category: "Reminder"
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Template copied to clipboard",
    });
  };

  const tweetTemplate = (text: string) => {
    const encodedText = encodeURIComponent(text);
    window.open(`https://twitter.com/intent/tweet?text=${encodedText}`, '_blank');
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-8 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold gradient-text">Shill Templates</h1>
          <p className="text-xl text-gray-300">
            Ready-to-use templates to spread the 401kStonks revolution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shillTemplates.map((template) => (
            <Card key={template.id} className="bg-gradient-to-br from-gray-900 to-black border-gold-500/20 hover:border-gold-500/40 transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-gold-400">{template.title}</CardTitle>
                  <span className="text-xs bg-gold-500/20 text-gold-300 px-2 py-1 rounded">
                    {template.category}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300 text-sm leading-relaxed">
                  {template.content}
                </p>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(template.content)}
                    className="flex-1 border-gold-500/50 text-gold-400 hover:bg-gold-500/10"
                  >
                    <Copy className="w-4 h-4 mr-1" />
                    Copy
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => tweetTemplate(template.content)}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    <Twitter className="w-4 h-4 mr-1" />
                    Tweet
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-2xl p-8 border border-gold-500/30">
          <h2 className="text-2xl font-bold gradient-text text-center mb-6">Shill Like a Pro</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gold-400 mb-4">Best Practices</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center space-x-2">
                  <span className="text-gold-400">•</span>
                  <span>Post during peak trading hours</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-gold-400">•</span>
                  <span>Use relevant hashtags and emojis</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-gold-400">•</span>
                  <span>Engage with the community</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-gold-400">•</span>
                  <span>Share your success stories</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gold-400 mb-4">Pro Tips</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center space-x-2">
                  <span className="text-gold-400">•</span>
                  <span>Customize templates with your voice</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-gold-400">•</span>
                  <span>Share charts and data when possible</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-gold-400">•</span>
                  <span>Tag influential crypto accounts</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-gold-400">•</span>
                  <span>Be authentic and passionate</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-gray-400 mb-4">
            Remember: Always shill responsibly and follow platform guidelines!
          </p>
          <div className="flex justify-center space-x-4 text-2xl">
            <span>💎</span>
            <span>🚀</span>
            <span>📈</span>
            <span>🤝</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ShillTemplates;
