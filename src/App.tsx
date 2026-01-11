import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Ritual from "./pages/Ritual";
import Mint from "./pages/Mint";
import Burn from "./pages/Burn";
import CoFounder from "./pages/CoFounder";
import Treasury from "./pages/Treasury";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/ritual" element={<Ritual />} />
          <Route path="/mint" element={<Mint />} />
          <Route path="/burn" element={<Burn />} />
          <Route path="/cofounder" element={<CoFounder />} />
          <Route path="/treasury" element={<Treasury />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
