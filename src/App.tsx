import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AllCalculatorsPage from "./pages/AllCalculatorsPage";
import AgeCalculator from "./pages/AgeCalculator";
import BMICalculator from "./pages/BMICalculator";
import PercentageCalculator from "./pages/PercentageCalculator";
import InterestCalculator from "./pages/InterestCalculator";
import EMICalculator from "./pages/EMICalculator";
import GSTCalculator from "./pages/GSTCalculator";
import CGPACalculator from "./pages/CGPACalculator";
import DateCalculator from "./pages/DateCalculator";
import UnitConverter from "./pages/UnitConverter";
import TypingSpeedTest from "./pages/TypingSpeedTest";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/calculators" element={<AllCalculatorsPage />} />
          <Route path="/age-calculator" element={<AgeCalculator />} />
          <Route path="/bmi-calculator" element={<BMICalculator />} />
          <Route path="/percentage-calculator" element={<PercentageCalculator />} />
          <Route path="/interest-calculator" element={<InterestCalculator />} />
          <Route path="/emi-calculator" element={<EMICalculator />} />
          <Route path="/gst-calculator" element={<GSTCalculator />} />
          <Route path="/cgpa-calculator" element={<CGPACalculator />} />
          <Route path="/date-calculator" element={<DateCalculator />} />
          <Route path="/unit-converter" element={<UnitConverter />} />
          <Route path="/typing-test" element={<TypingSpeedTest />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
