import { useState } from "react";
import { Percent, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const PercentageCalculator = () => {
  // Basic percentage calculation
  const [basicValue, setBasicValue] = useState("");
  const [basicTotal, setBasicTotal] = useState("");
  const [basicResult, setBasicResult] = useState<number | null>(null);

  // Percentage of number
  const [percentValue, setPercentValue] = useState("");
  const [numberValue, setNumberValue] = useState("");
  const [percentResult, setPercentResult] = useState<number | null>(null);

  // Percentage change
  const [oldValue, setOldValue] = useState("");
  const [newValue, setNewValue] = useState("");
  const [changeResult, setChangeResult] = useState<number | null>(null);

  const calculateBasicPercentage = () => {
    if (!basicValue || !basicTotal) {
      alert("Please enter both values");
      return;
    }
    
    const value = parseFloat(basicValue);
    const total = parseFloat(basicTotal);
    
    if (isNaN(value) || isNaN(total) || total <= 0) {
      alert("Please enter valid numbers. Total must be greater than 0.");
      return;
    }
    
    const result = (value / total) * 100;
    setBasicResult(result);
  };

  const calculatePercentageOfNumber = () => {
    if (!percentValue || !numberValue) {
      alert("Please enter both values");
      return;
    }
    
    const percent = parseFloat(percentValue);
    const number = parseFloat(numberValue);
    
    if (isNaN(percent) || isNaN(number)) {
      alert("Please enter valid numbers");
      return;
    }
    
    const result = (percent / 100) * number;
    setPercentResult(result);
  };

  const calculatePercentageChange = () => {
    if (!oldValue || !newValue) {
      alert("Please enter both values");
      return;
    }
    
    const old = parseFloat(oldValue);
    const newVal = parseFloat(newValue);
    
    if (isNaN(old) || isNaN(newVal) || old === 0) {
      alert("Please enter valid numbers. Old value cannot be zero.");
      return;
    }
    
    const result = ((newVal - old) / old) * 100;
    setChangeResult(result);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEO Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full bg-primary text-primary-foreground">
              <Percent className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-primary">Percentage Calculator</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Percentage Calculator - Calculate Percentages Online
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate percentages for marks, exams, discounts, and general use. 
            Multiple percentage calculation tools in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Percentage Calculators</span>
                </CardTitle>
                <CardDescription>
                  Choose from different percentage calculation methods
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="basic" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="basic">Basic %</TabsTrigger>
                    <TabsTrigger value="of-number">% of Number</TabsTrigger>
                    <TabsTrigger value="change">% Change</TabsTrigger>
                  </TabsList>

                  <TabsContent value="basic" className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">What percentage is X of Y?</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="basic-value">Value (X)</Label>
                          <Input
                            id="basic-value"
                            type="number"
                            value={basicValue}
                            onChange={(e) => setBasicValue(e.target.value)}
                            placeholder="Enter value"
                          />
                        </div>
                        <div>
                          <Label htmlFor="basic-total">Total (Y)</Label>
                          <Input
                            id="basic-total"
                            type="number"
                            value={basicTotal}
                            onChange={(e) => setBasicTotal(e.target.value)}
                            placeholder="Enter total"
                          />
                        </div>
                      </div>
                      <Button 
                        onClick={calculateBasicPercentage} 
                        className="w-full mt-4" 
                        disabled={!basicValue || !basicTotal}
                      >
                        Calculate Percentage
                      </Button>
                      {basicResult !== null && (
                        <div className="mt-4 p-4 bg-primary/10 rounded-lg text-center">
                          <div className="text-2xl font-bold text-primary">
                            {basicResult.toFixed(2)}%
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {basicValue} is {basicResult.toFixed(2)}% of {basicTotal}
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="of-number" className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">What is X% of Y?</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="percent-value">Percentage (%)</Label>
                          <Input
                            id="percent-value"
                            type="number"
                            value={percentValue}
                            onChange={(e) => setPercentValue(e.target.value)}
                            placeholder="Enter percentage"
                          />
                        </div>
                        <div>
                          <Label htmlFor="number-value">Number</Label>
                          <Input
                            id="number-value"
                            type="number"
                            value={numberValue}
                            onChange={(e) => setNumberValue(e.target.value)}
                            placeholder="Enter number"
                          />
                        </div>
                      </div>
                      <Button 
                        onClick={calculatePercentageOfNumber} 
                        className="w-full mt-4" 
                        disabled={!percentValue || !numberValue}
                      >
                        Calculate Result
                      </Button>
                      {percentResult !== null && (
                        <div className="mt-4 p-4 bg-accent/10 rounded-lg text-center">
                          <div className="text-2xl font-bold text-accent">
                            {percentResult.toFixed(2)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {percentValue}% of {numberValue} = {percentResult.toFixed(2)}
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="change" className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Percentage Change</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="old-value">Old Value</Label>
                          <Input
                            id="old-value"
                            type="number"
                            value={oldValue}
                            onChange={(e) => setOldValue(e.target.value)}
                            placeholder="Enter old value"
                          />
                        </div>
                        <div>
                          <Label htmlFor="new-value">New Value</Label>
                          <Input
                            id="new-value"
                            type="number"
                            value={newValue}
                            onChange={(e) => setNewValue(e.target.value)}
                            placeholder="Enter new value"
                          />
                        </div>
                      </div>
                      <Button 
                        onClick={calculatePercentageChange} 
                        className="w-full mt-4" 
                        disabled={!oldValue || !newValue}
                      >
                        Calculate Change
                      </Button>
                      {changeResult !== null && (
                        <div className="mt-4 p-4 bg-primary/10 rounded-lg text-center">
                          <div className={`text-2xl font-bold ${changeResult >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {changeResult >= 0 ? '+' : ''}{changeResult.toFixed(2)}%
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {changeResult >= 0 ? 'Increase' : 'Decrease'} from {oldValue} to {newValue}
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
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
                <CardTitle className="text-lg">Percentage Calculation Guide</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>Percentages are used in many areas including academic grading, financial calculations, statistics, and everyday shopping discounts.</p>
                <p>Our calculator supports three main types: basic percentage calculation, finding a percentage of a number, and calculating percentage change.</p>
                <p>Perfect for students calculating exam scores, professionals analyzing data trends, and anyone needing quick percentage calculations.</p>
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
              <h3 className="font-semibold text-foreground mb-2">How do I calculate what percentage one number is of another?</h3>
              <p className="text-muted-foreground">Divide the first number by the second number, then multiply by 100. For example, 25 ÷ 100 × 100 = 25%.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">What's the difference between percentage and percentage point?</h3>
              <p className="text-muted-foreground">Percentage is a proportion out of 100, while percentage point is the arithmetic difference between two percentages. For example, from 20% to 25% is a 5 percentage point increase or a 25% relative increase.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">How to calculate exam percentage?</h3>
              <p className="text-muted-foreground">Divide your obtained marks by total marks and multiply by 100. For example, if you scored 85 out of 100, your percentage is 85%.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default PercentageCalculator;