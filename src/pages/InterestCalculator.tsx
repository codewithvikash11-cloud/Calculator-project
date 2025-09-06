import { useState } from "react";
import { DollarSign, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface InterestResult {
  simpleInterest: number;
  compoundInterest: number;
  totalAmount: number;
  difference?: number;
}

const InterestCalculator = () => {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [timeUnit, setTimeUnit] = useState("years");
  const [compoundFrequency, setCompoundFrequency] = useState("annually");
  const [result, setResult] = useState<InterestResult | null>(null);

  const getCompoundingPerYear = (frequency: string): number => {
    switch (frequency) {
      case "annually": return 1;
      case "semi-annually": return 2;
      case "quarterly": return 4;
      case "monthly": return 12;
      case "daily": return 365;
      default: return 1;
    }
  };

  const calculateInterest = () => {
    if (!principal || !rate || !time) {
      alert("Please fill in all required fields");
      return;
    }

    const P = parseFloat(principal);
    const R = parseFloat(rate);
    let T = parseFloat(time);

    // Validate inputs
    if (isNaN(P) || isNaN(R) || isNaN(T) || P <= 0 || R < 0 || T <= 0) {
      alert("Please enter valid positive numbers for all fields");
      return;
    }

    // Check for reasonable ranges
    if (P > 1000000000) { // 100 crores
      alert("Principal amount seems too high. Please verify your input.");
      return;
    }
    
    if (R > 100) { // 100% interest rate
      alert("Interest rate seems too high. Please verify your input.");
      return;
    }
    
    if (T > 100) { // 100 years
      alert("Time period seems too long. Please verify your input.");
      return;
    }

    // Convert time to years if needed
    if (timeUnit === "months") {
      T = T / 12;
    } else if (timeUnit === "days") {
      T = T / 365;
    }

    const rateDecimal = R / 100;

    // Simple Interest: SI = P × R × T
    const simpleInterest = P * rateDecimal * T;

    // Compound Interest: CI = P(1 + R/n)^(nt) - P
    const n = getCompoundingPerYear(compoundFrequency);
    const compoundAmount = P * Math.pow((1 + rateDecimal / n), n * T);
    const compoundInterest = compoundAmount - P;

    setResult({
      simpleInterest,
      compoundInterest,
      totalAmount: P + compoundInterest,
      difference: compoundInterest - simpleInterest
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEO Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full bg-accent text-accent-foreground">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-accent">Interest Calculator</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Interest Calculator - Simple & Compound Interest
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate simple and compound interest for investments, loans, and savings. 
            Compare returns and make informed financial decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Calculate Interest</span>
                </CardTitle>
                <CardDescription>
                  Enter the principal amount, interest rate, and time period
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="principal">Principal Amount ($)</Label>
                    <Input
                      id="principal"
                      type="number"
                      value={principal}
                      onChange={(e) => setPrincipal(e.target.value)}
                      placeholder="Enter principal amount"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="rate">Annual Interest Rate (%)</Label>
                    <Input
                      id="rate"
                      type="number"
                      step="0.01"
                      value={rate}
                      onChange={(e) => setRate(e.target.value)}
                      placeholder="Enter interest rate"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="time">Time Period</Label>
                    <Input
                      id="time"
                      type="number"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      placeholder="Enter time period"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="time-unit">Time Unit</Label>
                    <Select value={timeUnit} onValueChange={setTimeUnit}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="years">Years</SelectItem>
                        <SelectItem value="months">Months</SelectItem>
                        <SelectItem value="days">Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="frequency">Compounding Frequency</Label>
                  <Select value={compoundFrequency} onValueChange={setCompoundFrequency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="annually">Annually (1/year)</SelectItem>
                      <SelectItem value="semi-annually">Semi-annually (2/year)</SelectItem>
                      <SelectItem value="quarterly">Quarterly (4/year)</SelectItem>
                      <SelectItem value="monthly">Monthly (12/year)</SelectItem>
                      <SelectItem value="daily">Daily (365/year)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button onClick={calculateInterest} className="w-full" disabled={!principal || !rate || !time}>
                  Calculate Interest
                </Button>

                {result && (
                  <div className="space-y-4 p-6 bg-muted/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground">Interest Calculation Results</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-primary/10 rounded-lg">
                        <div className="text-lg font-semibold text-primary">
                          ${result.simpleInterest.toFixed(2)}
                        </div>
                        <div className="text-sm text-muted-foreground">Simple Interest</div>
                      </div>
                      
                      <div className="p-4 bg-accent/10 rounded-lg">
                        <div className="text-lg font-semibold text-accent">
                          ${result.compoundInterest.toFixed(2)}
                        </div>
                        <div className="text-sm text-muted-foreground">Compound Interest</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">
                          ${result.totalAmount.toFixed(2)}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Amount (Compound)</div>
                      </div>
                      
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold text-green-600">
                          ${result.difference?.toFixed(2)}
                        </div>
                        <div className="text-sm text-muted-foreground">Additional Compound Earnings</div>
                      </div>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      <p>Principal: ${principal} | Rate: {rate}% | Time: {time} {timeUnit}</p>
                      <p>Compounding: {compoundFrequency}</p>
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
                <CardTitle className="text-lg">Interest Types Explained</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p><strong>Simple Interest:</strong> Calculated only on the principal amount. Interest = Principal × Rate × Time.</p>
                <p><strong>Compound Interest:</strong> Calculated on principal plus accumulated interest. Earns "interest on interest".</p>
                <p>Compound interest grows exponentially and can significantly increase your returns over time, especially with frequent compounding.</p>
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
              <h3 className="font-semibold text-foreground mb-2">What's the difference between simple and compound interest?</h3>
              <p className="text-muted-foreground">Simple interest is calculated only on the principal amount, while compound interest is calculated on both principal and accumulated interest, leading to exponential growth.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">How does compounding frequency affect returns?</h3>
              <p className="text-muted-foreground">More frequent compounding (daily vs. annually) results in higher returns because interest is calculated and added more often, creating more opportunities for earning interest on interest.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Which type of interest is better for investments?</h3>
              <p className="text-muted-foreground">Compound interest is generally better for long-term investments as it provides exponential growth. The longer the time period and higher the compounding frequency, the more significant the advantage.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default InterestCalculator;