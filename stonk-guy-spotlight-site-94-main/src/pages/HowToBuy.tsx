import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ExternalLink, Copy } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const HowToBuy = () => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const contractAddress = "4X6pXmBHxYVmDDhKQ74w1GxDSqWsDT1AkUkbzRbhpoSq"; // Replace with actual CA

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(contractAddress);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Contract address copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please copy the address manually",
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold gradient-text">
              How to Buy 401kS
            </h1>
            <p className="text-lg md:text-xl text-gray-300">
              Get started with 401kS in just a few simple steps
            </p>
          </div>

          {/* Contract Address */}
          <Card className="bg-gradient-to-r from-gray-900/80 to-black/80 border-gold-500/20">
            <CardHeader>
              <CardTitle className="text-gold-400">Contract Address</CardTitle>
              <CardDescription>
                Use this address when swapping on DEX platforms
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 p-3 bg-gray-800/50 rounded-lg">
                <code className="flex-1 text-sm break-all text-gold-300">
                  {contractAddress}
                </code>
                <Button
                  onClick={copyToClipboard}
                  variant="outline"
                  size="sm"
                  className="border-gold-500 text-gold-400 hover:bg-gold-500/10"
                >
                  {copied ? "Copied!" : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Steps */}
          <div className="grid gap-6 md:gap-8">
            <Card className="bg-gradient-to-r from-gray-900/80 to-black/80 border-gold-500/20">
              <CardHeader>
                <CardTitle className="text-gold-400">Step 1: Get SOL</CardTitle>
                <CardDescription>
                  You'll need SOL in your wallet to swap for 401kS
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300">
                  Purchase SOL from any major exchange like Coinbase, Binance,
                  or Kraken and transfer it to your Solana wallet.
                </p>
                <p className="text-sm text-gray-400">
                  Recommended wallets: Phantom, Solflare, or Backpack
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-gray-900/80 to-black/80 border-gold-500/20">
              <CardHeader>
                <CardTitle className="text-gold-400">
                  Step 2: Choose Your DEX
                </CardTitle>
                <CardDescription>
                  Use a decentralized exchange to swap SOL for 401kS
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Button
                    asChild
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                  >
                    <a
                      href="https://jup.ag"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      Jupiter <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white"
                  >
                    <a
                      href="https://raydium.io"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      Raydium <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-gray-900/80 to-black/80 border-gold-500/20">
              <CardHeader>
                <CardTitle className="text-gold-400">
                  Step 3: Make the Swap
                </CardTitle>
                <CardDescription>
                  Connect your wallet and swap SOL for 401kS
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ol className="list-decimal list-inside space-y-2 text-gray-300">
                  <li>Connect your Solana wallet to the DEX</li>
                  <li>Select SOL as the token you want to swap from</li>
                  <li>
                    Paste the 401kS contract address or search for "401kS"
                  </li>
                  <li>Enter the amount of SOL you want to swap</li>
                  <li>Review the transaction and confirm the swap</li>
                </ol>
              </CardContent>
            </Card>
          </div>

          {/* Tips */}
          <Card className="bg-gradient-to-r from-gold-500/10 to-gold-600/10 border-gold-500/30">
            <CardHeader>
              <CardTitle className="text-gold-400">💡 Pro Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2 text-gray-300">
                <li>
                  • Always double-check the contract address before swapping
                </li>
                <li>
                  • Start with a small amount first if you're new to DEX trading
                </li>
                <li>• Keep some SOL in your wallet for transaction fees</li>
                <li>• Check slippage settings if your transaction fails</li>
                <li>• Join our community for the latest updates and support</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default HowToBuy;
