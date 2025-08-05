
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Dexscreener = () => {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-8 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold gradient-text">Live Trading Data</h1>
          <p className="text-xl text-gray-300">
            Real-time market data and trading tools for 401kStonks
          </p>
        </div>

        <Card className="bg-gradient-to-br from-gray-900 to-black border-gold-500/20">
          <CardHeader>
            <CardTitle className="text-gold-400 text-center">401kStonks Live Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-96 md:h-[600px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border border-gold-500/20 overflow-hidden">
              <iframe
                src="https://dexscreener.com/solana/9onese1x4zbayt236rwjymrufohs3knrgsz97l98rqfy?embed=1&theme=dark"
                className="w-full h-full border-0"
                title="401kStonks DexScreener Chart"
                loading="lazy"
              />
            </div>
          </CardContent>
        </Card>


        <div className="bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-2xl p-8 border border-gold-500/30">
          <h2 className="text-2xl font-bold gradient-text text-center mb-6">Trading Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gold-400 mb-2">Quick Buy</h3>
              <p className="text-gray-300">
                Integrated trading interface for instant purchases
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-gold-400 mb-2">Portfolio Tracker</h3>
              <p className="text-gray-300">
                Monitor your 401kStonks holdings and performance
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dexscreener;
