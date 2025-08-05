
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AboutUs = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-8 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold gradient-text">About 401kStonks</h1>
          <p className="text-xl text-gray-300">
            Revolutionizing retirement investing, one stonk at a time
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gold-500/20">
            <CardHeader>
              <CardTitle className="text-gold-400">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
            <p>
              At 401kStonks, we believe that retirement investing should be as exciting 
              as it is rewarding. Our mission is to democratize access to crypto investments 
              and create a community focused on long-term wealth building.
            </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-900 to-black border-gold-500/20">
            <CardHeader>
              <CardTitle className="text-gold-400">Our Vision</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-300">
            <p>
              We envision a future where every investor has the tools, knowledge, and 
              community support needed to build generational wealth through strategic 
              crypto investments and smart portfolio management.
            </p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-r from-gold-500/10 to-gold-600/10 border-gold-500/30">
          <CardHeader>
            <CardTitle className="text-2xl gradient-text text-center">Our Story</CardTitle>
          </CardHeader>
          <CardContent className="text-gray-300 space-y-4">
            <p>
              Founded by a group of crypto enthusiasts who believed that digital assets 
              could play a key role in modern portfolios, 401kStonks started as a simple idea: 
              creating a community-focused approach to cryptocurrency investing with a 
              long-term perspective.
            </p>
            <p>
              What began as weekend discussions about crypto and investing has evolved 
              into a growing community of like-minded individuals who understand that the 
              best investment strategy combines solid research with community insights.
            </p>
            <p>
              Today, 401kStonks is building a community of investors who are taking control 
              of their financial future through smart crypto investments. We're not 
              just building portfolios—we're building a community.
            </p>
          </CardContent>
        </Card>

        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold gradient-text">Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-gray-900 to-black rounded-lg border border-gold-500/20">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-xl font-bold text-gold-400 mb-2">Long-term Focus</h3>
              <p className="text-gray-300">Patient investing approach with unwavering commitment to our strategy.</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-gray-900 to-black rounded-lg border border-gold-500/20">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold text-gold-400 mb-2">Growth Minded</h3>
              <p className="text-gray-300">Ambitious goals and the determination to achieve sustainable growth.</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-gray-900 to-black rounded-lg border border-gold-500/20">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gold-400 mb-2">Community First</h3>
              <p className="text-gray-300">Every decision is made with our community's best interests at heart.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutUs;
