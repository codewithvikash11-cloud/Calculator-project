import { Link } from "react-router-dom";
import logo from "@/assets/megacalc-logo.png";

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src={logo} alt="MegaCalculator" className="w-8 h-8" />
              <span className="font-bold text-lg text-primary">MegaCalculator</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Free online calculators for study, finance, health, and daily life. 
              Easy, accurate, and fast calculations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/calculators" className="text-muted-foreground hover:text-primary transition-colors">
                  All Calculators
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Calculators */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Popular Tools</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/age-calculator" className="text-muted-foreground hover:text-primary transition-colors">
                  Age Calculator
                </Link>
              </li>
              <li>
                <Link to="/bmi-calculator" className="text-muted-foreground hover:text-primary transition-colors">
                  BMI Calculator
                </Link>
              </li>
              <li>
                <Link to="/percentage-calculator" className="text-muted-foreground hover:text-primary transition-colors">
                  Percentage Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 MegaCalculator. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;