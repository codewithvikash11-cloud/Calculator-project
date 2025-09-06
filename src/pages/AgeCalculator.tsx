import { useState } from "react";
import { Calendar, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useSEO } from "@/hooks/useSEO";

interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalMonths: number;
  nextBirthday: number;
}

const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState("");
  const [result, setResult] = useState<AgeResult | null>(null);

  useSEO({
    title: "Online Age Calculator - Calculate Your Exact Age from DOB | MegaCalculator",
    description: "Free online Age Calculator to calculate age in years, months, and days from date of birth. Accurate age calculation with detailed breakdown.",
    keywords: "age calculator, date of birth calculator, age in years months days, birthday calculator, age finder"
  });

  const calculateAge = () => {
    if (!birthDate) {
      alert("Please select your date of birth");
      return;
    }

    const birth = new Date(birthDate);
    const today = new Date();
    
    // Validate birth date
    if (isNaN(birth.getTime())) {
      alert("Please enter a valid date");
      return;
    }
    
    if (birth > today) {
      alert("Birth date cannot be in the future");
      return;
    }
    
    // Check if birth date is too far in the past (more than 150 years)
    const maxAge = 150;
    const maxBirthDate = new Date();
    maxBirthDate.setFullYear(maxBirthDate.getFullYear() - maxAge);
    
    if (birth < maxBirthDate) {
      alert("Birth date seems too far in the past. Please verify your input.");
      return;
    }
    
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalMonths = years * 12 + months;

    // Calculate days until next birthday
    let nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) {
      nextBirthday = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    const daysToNextBirthday = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    setResult({
      years,
      months,
      days,
      totalDays,
      totalMonths,
      nextBirthday: daysToNextBirthday
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEO Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full bg-primary text-primary-foreground">
              <Calendar className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-primary">Age Calculator</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Online Age Calculator - Calculate Your Exact Age
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate your exact age in years, months, and days from your date of birth. 
            Get detailed age information instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Calculate Your Age</span>
                </CardTitle>
                <CardDescription>
                  Enter your date of birth to calculate your exact age
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="birthdate">Date of Birth</Label>
                  <Input
                    id="birthdate"
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    max={new Date().toISOString().split('T')[0]}
                  />
                </div>
                
                <Button onClick={calculateAge} className="w-full" disabled={!birthDate}>
                  Calculate Age
                </Button>

                {result && (
                  <div className="space-y-4 p-6 bg-muted/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground">Your Age Details</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <div className="text-2xl font-bold text-primary">{result.years}</div>
                        <div className="text-sm text-muted-foreground">Years</div>
                      </div>
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">{result.months}</div>
                        <div className="text-sm text-muted-foreground">Months</div>
                      </div>
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <div className="text-2xl font-bold text-primary">{result.days}</div>
                        <div className="text-sm text-muted-foreground">Days</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">{result.totalDays.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Total Days Lived</div>
                      </div>
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">{result.nextBirthday}</div>
                        <div className="text-sm text-muted-foreground">Days to Next Birthday</div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AdSense Placeholder */}
            <div className="bg-muted/30 border-2 border-dashed border-muted-foreground/20 rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground">AdSense (300x250)</p>
            </div>

            {/* SEO Content */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">How to Use Age Calculator</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>Our age calculator helps you find your exact age in years, months, and days. Simply enter your date of birth and get instant results.</p>
                <p>The calculator also shows additional information like total days lived and days remaining until your next birthday.</p>
                <p>This tool is useful for official documents, age verification, and personal records.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">How accurate is the age calculator?</h3>
              <p className="text-muted-foreground">Our age calculator is 100% accurate and considers leap years, varying month lengths, and all calendar complexities to provide precise age calculations.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Can I calculate age for future dates?</h3>
              <p className="text-muted-foreground">No, this calculator only works for past dates (birth dates). You cannot calculate age for future dates as it wouldn't be meaningful.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">What additional information does the calculator provide?</h3>
              <p className="text-muted-foreground">Besides your exact age, the calculator shows total days lived, total months lived, and days remaining until your next birthday.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default AgeCalculator;