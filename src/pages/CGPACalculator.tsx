import { useState } from "react";
import { BookOpen, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface CGPAConversion {
  cgpa: number;
  percentage: number;
  grade: string;
  description: string;
}

const CGPACalculator = () => {
  const [cgpa, setCgpa] = useState("");
  const [scale, setScale] = useState("10");
  const [result, setResult] = useState<CGPAConversion | null>(null);

  const getGradeAndDescription = (percentage: number) => {
    if (percentage >= 90) return { grade: "A+", description: "Outstanding" };
    if (percentage >= 80) return { grade: "A", description: "Excellent" };
    if (percentage >= 70) return { grade: "B+", description: "Very Good" };
    if (percentage >= 60) return { grade: "B", description: "Good" };
    if (percentage >= 50) return { grade: "C+", description: "Satisfactory" };
    if (percentage >= 40) return { grade: "C", description: "Pass" };
    return { grade: "F", description: "Fail" };
  };

  const calculatePercentage = () => {
    if (!cgpa) return;

    const cgpaValue = parseFloat(cgpa);
    const scaleValue = parseFloat(scale);
    
    if (cgpaValue < 0 || cgpaValue > scaleValue) {
      alert(`CGPA must be between 0 and ${scaleValue}`);
      return;
    }

    // Standard conversion formula: Percentage = (CGPA / Scale) × 100
    const percentage = (cgpaValue / scaleValue) * 100;
    const { grade, description } = getGradeAndDescription(percentage);

    setResult({
      cgpa: cgpaValue,
      percentage: Math.round(percentage * 100) / 100,
      grade,
      description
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
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-primary">CGPA Calculator</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            CGPA to Percentage Converter - Academic Grade Calculator
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Convert your CGPA to percentage for academic records, job applications, and higher studies. 
            Support for different grading scales (4.0, 10.0).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Convert CGPA to Percentage</span>
                </CardTitle>
                <CardDescription>
                  Enter your CGPA and select the grading scale to get equivalent percentage
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cgpa">CGPA Score</Label>
                    <Input
                      id="cgpa"
                      type="number"
                      step="0.01"
                      min="0"
                      max={scale}
                      value={cgpa}
                      onChange={(e) => setCgpa(e.target.value)}
                      placeholder="Enter your CGPA"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="scale">Grading Scale</Label>
                    <Select value={scale} onValueChange={setScale}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="4">4.0 Scale (US System)</SelectItem>
                        <SelectItem value="10">10.0 Scale (Indian System)</SelectItem>
                        <SelectItem value="5">5.0 Scale</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Button onClick={calculatePercentage} className="w-full" disabled={!cgpa}>
                  Convert to Percentage
                </Button>

                {result && (
                  <div className="space-y-4 p-6 bg-muted/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground">Conversion Results</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {result.percentage}%
                        </div>
                        <div className="text-sm text-muted-foreground">Percentage</div>
                      </div>
                      
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">
                          {result.grade}
                        </div>
                        <div className="text-sm text-muted-foreground">Grade</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">
                          {result.cgpa}/{scale}
                        </div>
                        <div className="text-sm text-muted-foreground">CGPA Score</div>
                      </div>
                      
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">
                          {result.description}
                        </div>
                        <div className="text-sm text-muted-foreground">Performance Level</div>
                      </div>
                    </div>

                    <div className="text-sm text-muted-foreground bg-blue-50 p-3 rounded-lg">
                      <strong>Formula:</strong> Percentage = (CGPA ÷ Scale) × 100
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
                <CardTitle className="text-lg">Grading Scales</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <h4 className="font-semibold">10.0 Scale (India)</h4>
                  <p className="text-muted-foreground">Commonly used in Indian universities and colleges</p>
                </div>
                <div>
                  <h4 className="font-semibold">4.0 Scale (US)</h4>
                  <p className="text-muted-foreground">Standard grading system in US universities</p>
                </div>
                <div>
                  <h4 className="font-semibold">5.0 Scale</h4>
                  <p className="text-muted-foreground">Alternative grading system used in some institutions</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Grade Equivalents</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>A+ (90-100%):</span>
                  <span className="text-muted-foreground">Outstanding</span>
                </div>
                <div className="flex justify-between">
                  <span>A (80-89%):</span>
                  <span className="text-muted-foreground">Excellent</span>
                </div>
                <div className="flex justify-between">
                  <span>B+ (70-79%):</span>
                  <span className="text-muted-foreground">Very Good</span>
                </div>
                <div className="flex justify-between">
                  <span>B (60-69%):</span>
                  <span className="text-muted-foreground">Good</span>
                </div>
                <div className="flex justify-between">
                  <span>C+ (50-59%):</span>
                  <span className="text-muted-foreground">Satisfactory</span>
                </div>
                <div className="flex justify-between">
                  <span>C (40-49%):</span>
                  <span className="text-muted-foreground">Pass</span>
                </div>
                <div className="flex justify-between">
                  <span>F (Below 40%):</span>
                  <span className="text-muted-foreground">Fail</span>
                </div>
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
              <h3 className="font-semibold text-foreground mb-2">How do I convert CGPA to percentage?</h3>
              <p className="text-muted-foreground">The standard formula is: Percentage = (CGPA ÷ Scale) × 100. For example, 8.5 CGPA on 10 scale = (8.5 ÷ 10) × 100 = 85%.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Which grading scale should I use?</h3>
              <p className="text-muted-foreground">Use 10.0 scale for Indian universities, 4.0 scale for US universities, and 5.0 scale for institutions that use this system.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Is CGPA to percentage conversion accurate?</h3>
              <p className="text-muted-foreground">This calculator uses the standard conversion formula. However, some institutions may have their own conversion methods, so verify with your academic office.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default CGPACalculator;
