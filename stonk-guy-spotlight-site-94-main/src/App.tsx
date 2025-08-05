
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AboutUs from "./pages/AboutUs";

import Socials from "./pages/Socials";
import Dexscreener from "./pages/Dexscreener";
import ShillTemplates from "./pages/ShillTemplates";
import HowToBuy from "./pages/HowToBuy";
import NotFound from "./pages/NotFound";
import Whitepaper from "./pages/WhitePaper";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/how-to-buy" element={<HowToBuy />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/socials" element={<Socials />} />
          <Route path="/whitepaper" element={<Whitepaper />} />
          <Route path="/dexscreener" element={<Dexscreener />} />
          <Route path="/shill-templates" element={<ShillTemplates />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
