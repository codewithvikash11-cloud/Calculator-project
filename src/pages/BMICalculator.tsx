import { useState } from "react";
import { Heart, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface BMIResult {
  bmi: number;
  category: string;
  description: string;
  color: string;
}

const BMICalculator = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState("metric");
  const [result, setResult] = useState<BMIResult | null>(null);

  const getBMICategory = (bmi: number): BMIResult => {
    if (bmi < 18.5) {
      return {
        bmi,
        category: "Underweight",
        description: "Below normal weight range",
        color: "text-blue-600"
      };
    } else if (bmi < 25) {
      return {
        bmi,
        category: "Normal Weight",
        description: "Healthy weight range",
        color: "text-green-600"
      };
    } else if (bmi < 30) {
      return {
        bmi,
        category: "Overweight",
        description: "Above normal weight range",
        color: "text-yellow-600"
      };
    } else {
      return {
        bmi,
        category: "Obese",
        description: "Significantly above normal weight",
        color: "text-red-600"
      };
    }
  };

  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Please enter both weight and height");
      return;
    }

    let weightKg = parseFloat(weight);
    let heightM = parseFloat(height);

    // Validate inputs
    if (isNaN(weightKg) || isNaN(heightM) || weightKg <= 0 || heightM <= 0) {
      alert("Please enter valid positive numbers for weight and height");
      return;
    }

    if (unit === "imperial") {
      // Convert pounds to kg and inches to meters
      weightKg = weightKg * 0.453592;
      heightM = heightM * 0.0254;
    } else {
      // Convert height from cm to meters if needed
      if (heightM > 3) {
        heightM = heightM / 100;
      }
    }

    // Additional validation after conversion
    if (heightM <= 0 || weightKg <= 0) {
      alert("Invalid input values. Please check your entries.");
      return;
    }

    const bmi = weightKg / (heightM * heightM);
    
    // Check for reasonable BMI range
    if (bmi < 10 || bmi > 100) {
      alert("The calculated BMI seems unusual. Please verify your input values.");
      return;
    }

    const result = getBMICategory(bmi);
    setResult(result);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEO Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full bg-accent text-accent-foreground">
              <Heart className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-accent">BMI Calculator</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            BMI Calculator - Calculate Your Body Mass Index
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate your Body Mass Index (BMI) to assess if you're in a healthy weight range. 
            Get instant results with health recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Calculate Your BMI</span>
                </CardTitle>
                <CardDescription>
                  Enter your weight and height to calculate your Body Mass Index
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="unit">Unit System</Label>
                  <Select value={unit} onValueChange={setUnit}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="metric">Metric (kg, cm)</SelectItem>
                      <SelectItem value="imperial">Imperial (lbs, inches)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="weight">
                      Weight {unit === "metric" ? "(kg)" : "(lbs)"}
                    </Label>
                    <Input
                      id="weight"
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder={unit === "metric" ? "Enter weight in kg" : "Enter weight in lbs"}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="height">
                      Height {unit === "metric" ? "(cm)" : "(inches)"}
                    </Label>
                    <Input
                      id="height"
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder={unit === "metric" ? "Enter height in cm" : "Enter height in inches"}
                    />
                  </div>
                </div>
                
                <Button onClick={calculateBMI} className="w-full" disabled={!weight || !height}>
                  Calculate BMI
                </Button>

                {result && (
                  <div className="space-y-4 p-6 bg-muted/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground">Your BMI Results</h3>
                    
                    <div className="text-center p-6 bg-background rounded-lg border">
                      <div className="text-4xl font-bold text-primary mb-2">
                        {result.bmi.toFixed(1)}
                      </div>
                      <div className={`text-xl font-semibold ${result.color} mb-1`}>
                        {result.category}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {result.description}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">BMI Categories:</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="p-2 bg-blue-50 rounded">Underweight: Below 18.5</div>
                        <div className="p-2 bg-green-50 rounded">Normal: 18.5 - 24.9</div>
                        <div className="p-2 bg-yellow-50 rounded">Overweight: 25 - 29.9</div>
                        <div className="p-2 bg-red-50 rounded">Obese: 30 and above</div>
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
                <CardTitle className="text-lg">Understanding BMI</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>Body Mass Index (BMI) is a simple calculation using a person's height and weight to gauge if they have a healthy body weight.</p>
                <p>BMI is widely used by healthcare professionals as a screening tool to identify potential weight-related health problems.</p>
                <p>While BMI is a useful indicator, it doesn't measure body fat directly and may not be accurate for athletes or elderly individuals.</p>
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
              <h3 className="font-semibold text-foreground mb-2">What is a healthy BMI range?</h3>
              <p className="text-muted-foreground">A healthy BMI ranges from 18.5 to 24.9. This range is associated with the lowest risk of heart disease and other health complications.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Is BMI accurate for everyone?</h3>
              <p className="text-muted-foreground">BMI is a general screening tool and may not be accurate for athletes with high muscle mass, elderly individuals, or people with certain medical conditions. Consult a healthcare provider for personalized advice.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">How often should I check my BMI?</h3>
              <p className="text-muted-foreground">For general health monitoring, checking your BMI monthly or quarterly is sufficient. If you're actively trying to lose or gain weight, weekly checks can help track progress.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default BMICalculator;