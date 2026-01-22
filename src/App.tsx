import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from 'wagmi';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { I18nProvider } from "@/hooks/useI18n";
import { wagmiConfig } from "@/lib/wagmi-config";
import Landing from "./pages/Landing";
import Ritual from "./pages/Ritual";
import Quest from "./pages/Quest";
import Mint from "./pages/Mint";
import Burn from "./pages/Burn";
import CoFounder from "./pages/CoFounder";
import Treasury from "./pages/Treasury";
import Profile from "./pages/Profile";
import LeaderboardPage from "./pages/LeaderboardPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/ritual" element={<Ritual />} />
        <Route path="/quest" element={<Quest />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/mint" element={<Mint />} />
        <Route path="/burn" element={<Burn />} />
        <Route path="/cofounder" element={<CoFounder />} />
        <Route path="/treasury" element={<Treasury />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

const App = () => (
  <WagmiProvider config={wagmiConfig}>
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AnimatedRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </I18nProvider>
    </QueryClientProvider>
  </WagmiProvider>
);

export default App;

        <Route path="/mint" element={<Mint />} />

        <Route path="/burn" element={<Burn />} />

        <Route path="/cofounder" element={<CoFounder />} />

        <Route path="/treasury" element={<Treasury />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="*" element={<NotFound />} />

      </Routes>

    </AnimatePresence>

  );

}



const App = () => (

  <WagmiProvider config={wagmiConfig}>

    <QueryClientProvider client={queryClient}>

      <I18nProvider>

        <TooltipProvider>

          <Toaster />

          <Sonner />

          <BrowserRouter>

            <AnimatedRoutes />

          </BrowserRouter>

        </TooltipProvider>

      </I18nProvider>

    </QueryClientProvider>

  </WagmiProvider>

);



export default App;
