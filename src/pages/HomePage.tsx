import { Calculator, Heart, Percent, DollarSign, Calendar, Target, Gauge, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import CalculatorCard from "@/components/ui/calculator-card";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";

const calculators = [
  {
    title: "Age Calculator",
    description: "Calculate your exact age in years, months, and days from date of birth",
    icon: Calendar,
    href: "/age-calculator",
    category: "Personal"
  },
  {
    title: "BMI Calculator",
    description: "Calculate your Body Mass Index and health status",
    icon: Heart,
    href: "/bmi-calculator",
    category: "Health"
  },
  {
    title: "Percentage Calculator",
    description: "Calculate percentages for marks, exams, and general use",
    icon: Percent,
    href: "/percentage-calculator",
    category: "Education"
  },
  {
    title: "Interest Calculator",
    description: "Calculate simple and compound interest for investments",
    icon: DollarSign,
    href: "/interest-calculator",
    category: "Finance"
  }
];

const HomePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-full bg-primary text-primary-foreground">
                <Calculator className="w-8 h-8" />
              </div>
              <span className="text-lg font-medium text-primary">MegaCalculator</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Free Online Calculators{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                for Everyone
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              MegaCalculator offers free online calculators for study, finance, health, and daily life. 
              Easy, accurate, and fast calculations at your fingertips.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link to="#calculators">
                  Explore Calculators
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/calculators">
                  View All Tools
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AdSense Placeholder */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-muted/30 border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center">
          <p className="text-muted-foreground">Google AdSense Banner Placeholder (728x90)</p>
        </div>
      </div>

      {/* Popular Calculators Section */}
      <section id="calculators" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Popular Calculators
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our collection of professionally designed calculators for various needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {calculators.map((calc) => (
            <CalculatorCard
              key={calc.href}
              title={calc.title}
              description={calc.description}
              icon={calc.icon}
              href={calc.href}
              category={calc.category}
            />
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" asChild>
            <Link to="/calculators">
              View All Calculators
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex p-3 rounded-full bg-primary text-primary-foreground mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Accurate Results</h3>
              <p className="text-muted-foreground">
                Precise calculations using proven mathematical formulas and algorithms
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex p-3 rounded-full bg-accent text-accent-foreground mb-4">
                <Gauge className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground">
                Get instant results with our optimized calculation engines
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex p-3 rounded-full bg-primary text-primary-foreground mb-4">
                <Timer className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Always Available</h3>
              <p className="text-muted-foreground">
                Access our calculators 24/7 from any device, anywhere
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AdSense Sidebar Placeholder */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-muted/30 border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center">
          <p className="text-muted-foreground">Google AdSense Sidebar Placeholder (300x250)</p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;