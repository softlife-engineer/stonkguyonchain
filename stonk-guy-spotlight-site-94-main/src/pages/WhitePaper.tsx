import Layout from "../components/Layout";

const Whitepaper = () => {
  return (
    <Layout>
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
              $401kS Whitepaper
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-gold-600 mx-auto rounded-full"></div>
          </div>

          {/* Hero Image */}
          <div className="mb-12 flex justify-center">
            <div className="relative max-w-2xl w-full">
              <img
                src="/lovable-uploads/photo_2025-07-23_21-07-56.jpg"
                alt="$401kS Community Movement"
                className="w-full h-auto rounded-2xl border border-gold-500/30 shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-12">
            {/* Overview */}
            <section className="bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gold-500/20">
              <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-6">
                Overview
              </h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>
                  $401kS is the first meme-powered crypto token that rewards
                  holders with real stocks. At its core, $401kS is a memetoken —
                  but with a purpose. It bridges the humor and virality of
                  internet culture with the tangible value of traditional
                  finance.
                </p>
                <p>
                  With Stonk Guy as its iconic mascot, $401kS brings the meme
                  world and real-world stock ownership together in a seamless
                  Web3 experience. Stock distributions are delivered to holders
                  every 5 minutes, with a rotating selection of stocks every 60
                  minutes. Rewards are transparently funded through a
                  transaction tax, creating a sustainable and rewarding
                  ecosystem.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 p-4 bg-black/40 rounded-lg">
                  <div>
                    <span className="text-gold-400 font-semibold">Ticker:</span>{" "}
                    $401kS
                  </div>
                  <div>
                    <span className="text-gold-400 font-semibold">Chain:</span>{" "}
                    Solana
                  </div>
                  <div>
                    <span className="text-gold-400 font-semibold">
                      Total Start Supply:
                    </span>{" "}
                    1,000,000,000
                  </div>
                  <div>
                    <span className="text-gold-400 font-semibold">
                      Liquidity:
                    </span>{" "}
                    100% burned on launch
                  </div>
                </div>
                <div className="mt-4 p-4 bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-lg border border-gold-500/30">
                  <div className="text-center">
                    <div className="text-gold-400 font-semibold mb-2">
                      Contract Address
                    </div>
                    <div className="text-xs md:text-sm text-gray-300 font-mono bg-black/40 p-3 rounded border border-gold-500/20 break-all select-all">
                      4X6pXmBHxYVmDDhKQ74w1GxDSqWsDT1AkUkbzRbhpoSq
                    </div>
                    <div className="text-xs text-gray-400 mt-2">
                      Click to select all
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Key Features */}
            <section className="bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gold-500/20">
              <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-6">
                Key Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-black/40 rounded-lg">
                    <h3 className="text-lg font-semibold text-gold-400 mb-2">
                      Real Stock Rewards
                    </h3>
                    <p className="text-gray-300 text-sm">
                      Holders receive automated stock distributions every 5
                      minutes — fast, consistent, and decentralized.
                    </p>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg">
                    <h3 className="text-lg font-semibold text-gold-400 mb-2">
                      Deflationary Supply
                    </h3>
                    <p className="text-gray-300 text-sm">
                      3% of every stock distribution is permanently burned,
                      reducing overall supply and supporting long-term price
                      appreciation.
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-black/40 rounded-lg">
                    <h3 className="text-lg font-semibold text-gold-400 mb-2">
                      Built on Solana
                    </h3>
                    <p className="text-gray-300 text-sm">
                      Ultra-fast, low-fee transactions optimized for frequent
                      rewards and efficient delivery.
                    </p>
                  </div>
                  <div className="p-4 bg-black/40 rounded-lg">
                    <h3 className="text-lg font-semibold text-gold-400 mb-2">
                      Memes Meet Markets
                    </h3>
                    <p className="text-gray-300 text-sm">
                      Led by the legendary Stonk Guy, $401kS merges meme culture
                      with real financial benefit. The reward system is fully
                      backed by a 9% transaction tax — no gimmicks, no
                      guesswork.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Tokenomics */}
            <section className="bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gold-500/20">
              <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-6">
                Tokenomics
              </h2>
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">
                    <div className="text-3xl font-bold gradient-text mb-2 space-y-1">
                      <p>Buy/Sell Tax: 9%</p>
                      <p>Minimum Holdings: 100k $401kS</p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-black/40 rounded-lg border border-gold-500/20">
                    <div className="text-xl font-bold text-gold-400 mb-3">
                      80% – Stock Rewards
                    </div>
                    <p className="text-gray-300">
                      Sent to holders in real stocks every 5 minutes via
                      automated distribution.
                    </p>
                  </div>
                  <div className="p-6 bg-black/40 rounded-lg border border-gold-500/20">
                    <div className="text-xl font-bold text-gold-400 mb-3">
                      20% – Development Fund
                    </div>
                    <div className="text-gray-300">
                      <p className="mb-2">Allocated for:</p>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>Marketing</li>
                        <li>Community growth</li>
                        <li>Airdrops</li>
                        <li>Treasury and strategic partnerships</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-lg border border-gold-500/30">
                  <div className="text-lg font-semibold text-gold-400 mb-2">
                    Burn Mechanism
                  </div>
                  <p className="text-gray-300">
                    3% of every stock distribution is permanently burned —
                    helping decrease total supply and reinforcing token scarcity
                    over time.
                  </p>
                </div>
              </div>
            </section>

            {/* Vision */}
            <section className="bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gold-500/20">
              <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-6">
                Vision
              </h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>
                  The current financial system is rigid and outdated. $401kS
                  introduces a refreshing alternative — a memetoken with a
                  real-world twist. By pairing cultural relevance with financial
                  innovation, we offer a token that delivers both entertainment
                  and tangible value.
                </p>
                <p>
                  Beyond the memes, $401kS is designed to create a new kind of
                  asset ownership — engaging, automated, and community-driven.
                  Our strategy focuses on sustainability, transparency, and
                  continuous expansion of stock reward options.
                </p>
                <div className="text-center py-6">
                  <div className="text-2xl font-bold gradient-text">
                    STONKS — where memes and markets move together.
                  </div>
                </div>
              </div>
            </section>

            {/* Stonk Guy Lore */}
            <section className="bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gold-500/20">
              <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-6">
                Stonk Guy Lore
              </h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>
                  Stonk Guy, our beloved mascot, was born from one of the
                  internet's most iconic memes — the blank-faced, suit-wearing
                  optimist who believed in green candles no matter what the
                  chart said. He doesn't flinch at volatility. He doesn't read
                  earnings reports. He simply believes: STONKS go up.
                </p>
                <p>
                  Now, Stonk Guy leads the $401kS movement — not just holding
                  the line, but redefining it. His mission? To bring real-world
                  value to meme culture and prove that humor and wealth creation
                  can coexist — without compromise.
                </p>
                <div className="text-center py-4">
                  <div className="text-lg font-semibold text-gold-400">
                    He's not just a meme. He's a symbol of financial disruption,
                    optimism, and evolution.
                  </div>
                </div>
              </div>
            </section>

            {/* Stock Rotation */}
            <section className="bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gold-500/20">
              <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-6">
                Stock Rotation
              </h2>
              <p className="text-gray-300 mb-6">
                Stock rewards rotate every 60 minutes and include leading
                equities such as:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { symbol: "SP500", name: "Standard & Poor's 5000" },
                  { symbol: "NVDA", name: "NVIDIA" },
                  { symbol: "TSLA", name: "Tesla" },
                  { symbol: "CRCL", name: "Circle" },
                ].map((stock) => (
                  <div
                    key={stock.symbol}
                    className="p-3 bg-black/40 rounded-lg border border-gold-500/20 text-center"
                  >
                    <div className="font-bold text-gold-400">
                      {stock.symbol}
                    </div>
                    <div className="text-sm text-gray-400">{stock.name}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Artist Section */}
            <section className="bg-gradient-to-r from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gold-500/20">
              <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-6">
                Stonk Guy Entertainment
              </h2>
              <div className="text-center space-y-6">
                <p className="text-gray-300 leading-relaxed">
                  Get ready for exclusive Stonk Guy AI-generated songs and music
                  videos that capture the essence of diamond hands and moon
                  missions.
                </p>
                <div className="p-8 bg-black/40 rounded-lg border border-gold-500/20">
                  <div className="text-4xl mb-4">🎵</div>
                  <div className="text-xl font-bold gradient-text mb-2">
                    AI Songs & Music Videos
                  </div>
                  <div className="text-lg text-gold-400 animate-pulse">
                    Coming Soon...
                  </div>
                  <p className="text-sm text-gray-400 mt-4">
                    Epic beats for epic gains
                  </p>
                </div>
              </div>
            </section>

            {/* Footer */}
            <div className="text-center py-12">
              <div className="text-3xl font-bold gradient-text mb-4">
                Real value. Real rewards. Real STONKS.
              </div>
              <div className="w-32 h-1 bg-gradient-to-r from-gold-500 to-gold-600 mx-auto rounded-full"></div>
            </div>

            {/* Disclaimer */}
            <section className="bg-gradient-to-r from-red-900/20 to-orange-900/20 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-red-500/20 mt-8">
              <h3 className="text-lg font-bold text-red-400 mb-4">
                ⚠️ Disclaimer
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                401k Stonks is made for entertainment purposes. Do your own
                research, and invest only what you can afford.
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Whitepaper;
