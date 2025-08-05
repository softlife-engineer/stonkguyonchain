import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Info,
  Share2,
  BarChart3,
  MessageSquare,
  Vote,
  FileText,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const Navigation = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/how-to-buy", icon: Vote, label: "How to Buy" },
    { path: "/about", icon: Info, label: "About Us" },
    { path: "/socials", icon: Share2, label: "Socials" },
    { path: "/dexscreener", icon: BarChart3, label: "Dexscreener" },
    { path: "/shill-templates", icon: MessageSquare, label: "Shill Templates" },
    { path: "/whitepaper", icon: FileText, label: "Whitepaper" }, // ✅ ADDED WHITEPAPER
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleMobileMenu}
        className="fixed top-20 left-4 z-50 md:hidden bg-gradient-to-r from-gold-500 to-gold-600 text-black p-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Toggle navigation menu"
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Navigation Sidebar */}
      <nav
        className={`${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0
        fixed md:static
        top-0 left-0
        w-64 min-h-screen
        bg-gradient-to-b from-gray-900 to-black
        border-r border-gold-500/20
        p-4 md:p-6
        transition-transform duration-300 ease-in-out
        z-50 md:z-auto
        overflow-y-auto`}
      >
        <div className="mb-8 md:mb-12 mt-16 md:mt-0 flex justify-center">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-gold-400/20 to-gold-600/20 flex items-center justify-center">
            <img
              src="/lovable-uploads/03f8a887-0167-49c0-9c20-a312ef121065.png"
              alt="401kStonks Logo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <ul className="space-y-3 md:space-y-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 group ${
                    isActive
                      ? "bg-gold-500/20 text-gold-400 gold-glow"
                      : "text-gray-300 hover:bg-gold-500/10 hover:text-gold-400"
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium truncate">{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 bg-gold-400 rounded-full animate-glow flex-shrink-0"></div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 md:mt-12 p-4 bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-lg border border-gold-500/30">
          <p className="text-xs md:text-sm text-gold-300 text-center">
            🚀 401kS Community 🚀
          </p>
        </div>
      </nav>
    </>
  );
};

export default Navigation;
