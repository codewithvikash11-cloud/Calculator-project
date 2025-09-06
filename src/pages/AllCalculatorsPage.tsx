import { Calculator, Heart, Percent, DollarSign, Calendar, Target, Gauge, Timer, Scale, CreditCard, BookOpen, Keyboard } from "lucide-react";
import CalculatorCard from "@/components/ui/calculator-card";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const allCalculators = [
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
  },
  {
    title: "Loan EMI Calculator",
    description: "Calculate monthly EMI for home, car, and personal loans",
    icon: CreditCard,
    href: "/emi-calculator",
    category: "Finance"
  },
  {
    title: "GST Calculator",
    description: "Calculate GST inclusive and exclusive amounts for India",
    icon: Calculator,
    href: "/gst-calculator",
    category: "Finance"
  },
  {
    title: "CGPA Calculator",
    description: "Convert CGPA to percentage for academic records",
    icon: BookOpen,
    href: "/cgpa-calculator",
    category: "Education"
  },
  {
    title: "Date Calculator",
    description: "Calculate days between two dates",
    icon: Calendar,
    href: "/date-calculator",
    category: "Personal"
  },
  {
    title: "Unit Converter",
    description: "Convert length, weight, temperature units",
    icon: Scale,
    href: "/unit-converter",
    category: "Tools"
  },
  {
    title: "Typing Speed Test",
    description: "Test your typing speed in words per minute",
    icon: Keyboard,
    href: "/typing-test",
    category: "Tools"
  }
];

const categories = ["All", "Personal", "Health", "Education", "Finance", "Tools"];

const AllCalculatorsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEO Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full bg-primary text-primary-foreground">
              <Calculator className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-primary">All Calculators</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Free Online Calculators - All Tools
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our complete collection of free online calculators for education, finance, 
            health, and everyday use. Professional tools for accurate calculations.
          </p>
        </div>

        {/* AdSense Banner */}
        <div className="mb-8">
          <div className="bg-muted/30 border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center">
            <p className="text-muted-foreground">Google AdSense Banner Placeholder (728x90)</p>
          </div>
        </div>

        {/* Calculators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {allCalculators.map((calc) => (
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

        {/* Categories Section */}
        <div className="bg-muted/30 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Calculator Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex p-3 rounded-full bg-primary text-primary-foreground mb-3">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Education</h3>
              <p className="text-sm text-muted-foreground">
                Percentage, CGPA, and academic calculation tools
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex p-3 rounded-full bg-accent text-accent-foreground mb-3">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Finance</h3>
              <p className="text-sm text-muted-foreground">
                Interest, EMI, GST, and investment calculators
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex p-3 rounded-full bg-primary text-primary-foreground mb-3">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Health & Personal</h3>
              <p className="text-sm text-muted-foreground">
                BMI, age, and personal calculation tools
              </p>
            </div>
          </div>
        </div>

        {/* SEO Content */}
        <div className="prose prose-gray max-w-none">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Why Choose MegaCalculator?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-muted-foreground">
            <div>
              <p className="mb-4">
                MegaCalculator provides a comprehensive suite of free online calculators designed 
                for students, professionals, and everyday users. Our tools are built with precision 
                and user experience in mind.
              </p>
              <p>
                Whether you're calculating your BMI, determining loan EMIs, converting units, or 
                working with percentages, our calculators deliver accurate results instantly.
              </p>
            </div>
            <div>
              <p className="mb-4">
                All our calculators are mobile-responsive, work offline, and require no downloads 
                or registrations. Simply enter your values and get immediate, precise calculations.
              </p>
              <p>
                Perfect for students preparing for exams, professionals making financial decisions, 
                or anyone needing quick and reliable calculations.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AllCalculatorsPage;