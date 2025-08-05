
import { ReactNode } from "react";
import Navigation from "./Navigation";
import TickerBanner from "./TickerBanner";
import ScrollingStonkGuy from "./ScrollingStonkGuy";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <TickerBanner />
      <div className="flex">
        <Navigation />
        <main className="flex-1 relative w-full min-w-0">
          {children}
          <ScrollingStonkGuy />
        </main>
      </div>
    </div>
  );
};

export default Layout;
