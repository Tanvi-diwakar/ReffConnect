import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import Dashboard from "./pages/Dashboard";
import Rewards from "./pages/Rewards";
import Analytics from "./pages/Analytics";
import NotFound from "./pages/NotFound";
import ResumeUploadPage from "./pages/features/ResumeUpload";
import JobMatchingPage from "./pages/features/JobMatching";
import GamifiedRewardsPage from "./pages/features/GamifiedRewards";
import SkillDevelopmentPage from "./pages/features/SkillDevelopment";
import VoiceAIPage from "./pages/features/VoiceAI";
import AnalyticsDashboardPage from "./pages/features/AnalyticsDashboard";
import AlumniNetworkPage from "./pages/features/AlumniNetwork";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/rewards" element={
              <ProtectedRoute>
                <Rewards />
              </ProtectedRoute>
            } />
            <Route path="/analytics" element={
              <ProtectedRoute>
                <Analytics />
              </ProtectedRoute>
            } />
            <Route path="/features/smart-resume-upload" element={<ResumeUploadPage />} />
            <Route path="/features/intelligent-job-matching" element={<JobMatchingPage />} />
            <Route path="/features/gamified-rewards" element={<GamifiedRewardsPage />} />
            <Route path="/features/skill-development" element={<SkillDevelopmentPage />} />
            <Route path="/features/voice-to-voice-ai" element={<VoiceAIPage />} />
            <Route path="/features/analytics-dashboard" element={<AnalyticsDashboardPage />} />
            <Route path="/features/alumni-network" element={<AlumniNetworkPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
