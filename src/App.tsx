import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import LoginPage from "@/pages/LoginPage";
import Dashboard from "@/pages/Dashboard";
import ClassroomsPage from "@/pages/ClassroomsPage";
import FacultyPage from "@/pages/FacultyPage";
import SubjectsPage from "@/pages/SubjectsPage";
import SchedulerPage from "@/pages/SchedulerPage";
import ConflictsPage from "@/pages/ConflictsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppContent = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return <LoginPage />;

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/classrooms" element={<ClassroomsPage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/subjects" element={<SubjectsPage />} />
        <Route path="/scheduler" element={<SchedulerPage />} />
        <Route path="/conflicts" element={<ConflictsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
