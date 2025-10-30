import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Camps from "./pages/Camps";
import Activities from "./pages/Activities";
import Login from "./pages/Login";
import CODashboard from "./pages/dashboard/CODashboard";
import ANODashboard from "./pages/dashboard/ANODashboard";
import CTODashboard from "./pages/dashboard/CTODashboard";
import GCIDashboard from "./pages/dashboard/GCIDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/camps" element={<Camps />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard/co" element={<CODashboard />} />
          <Route path="/dashboard/ano" element={<ANODashboard />} />
          <Route path="/dashboard/cto" element={<CTODashboard />} />
          <Route path="/dashboard/gci" element={<GCIDashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
