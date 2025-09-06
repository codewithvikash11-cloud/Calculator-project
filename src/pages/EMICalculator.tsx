import { useState } from "react";
import { CreditCard, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface EMIResult {
  monthlyEMI: number;
  totalAmount: number;
  totalInterest: number;
  yearlyBreakdown: Array<{
    year: number;
    principal: number;
    interest: number;
    balance: number;
  }>;
}

const EMICalculator = () => {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [loanTenure, setLoanTenure] = useState("");
  const [tenureType, setTenureType] = useState("years");
  const [result, setResult] = useState<EMIResult | null>(null);

  const calculateEMI = () => {
    if (!loanAmount || !interestRate || !loanTenure) {
      alert("Please fill in all required fields");
      return;
    }

    const P = parseFloat(loanAmount);
    const r = parseFloat(interestRate);
    let n = parseFloat(loanTenure);
    
    // Validate inputs
    if (isNaN(P) || isNaN(r) || isNaN(n) || P <= 0 || r < 0 || n <= 0) {
      alert("Please enter valid positive numbers for all fields");
      return;
    }

    // Check for reasonable ranges
    if (P > 100000000) { // 10 crores
      alert("Loan amount seems too high. Please verify your input.");
      return;
    }
    
    if (r > 50) { // 50% interest rate
      alert("Interest rate seems too high. Please verify your input.");
      return;
    }
    
    if (n > 600) { // 50 years in months
      alert("Loan tenure seems too long. Please verify your input.");
      return;
    }

    const monthlyRate = r / 12 / 100; // Monthly interest rate
    
    if (tenureType === "years") {
      n = n * 12; // Convert years to months
    }

    // EMI Formula: EMI = [P x R x (1+R)^N]/[(1+R)^N-1]
    const emi = (P * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    const totalAmount = emi * n;
    const totalInterest = totalAmount - P;

    // Calculate yearly breakdown
    const yearlyBreakdown = [];
    let remainingBalance = P;
    const years = tenureType === "years" ? parseFloat(loanTenure) : parseFloat(loanTenure) / 12;
    
    for (let year = 1; year <= Math.ceil(years); year++) {
      const monthsInYear = year <= years ? 12 : (years % 1) * 12;
      let yearlyPrincipal = 0;
      let yearlyInterest = 0;

      for (let month = 1; month <= monthsInYear && remainingBalance > 0; month++) {
        const monthlyInterest = remainingBalance * monthlyRate;
        const monthlyPrincipal = emi - monthlyInterest;
        
        yearlyInterest += monthlyInterest;
        yearlyPrincipal += monthlyPrincipal;
        remainingBalance -= monthlyPrincipal;
      }

      if (yearlyPrincipal > 0) {
        yearlyBreakdown.push({
          year,
          principal: yearlyPrincipal,
          interest: yearlyInterest,
          balance: Math.max(0, remainingBalance)
        });
      }
    }

    setResult({
      monthlyEMI: emi,
      totalAmount,
      totalInterest,
      yearlyBreakdown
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
              <CreditCard className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-accent">EMI Calculator</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Loan EMI Calculator - Home, Car, Personal Loan EMI
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate your monthly EMI for home loans, car loans, and personal loans. 
            Get detailed payment breakdown and plan your finances.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Calculate Your EMI</span>
                </CardTitle>
                <CardDescription>
                  Enter loan details to calculate monthly EMI and payment breakdown
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="loan-amount">Loan Amount (₹)</Label>
                    <Input
                      id="loan-amount"
                      type="number"
                      value={loanAmount}
                      onChange={(e) => setLoanAmount(e.target.value)}
                      placeholder="Enter loan amount"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="interest-rate">Interest Rate (% per annum)</Label>
                    <Input
                      id="interest-rate"
                      type="number"
                      step="0.01"
                      value={interestRate}
                      onChange={(e) => setInterestRate(e.target.value)}
                      placeholder="Enter interest rate"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="loan-tenure">Loan Tenure</Label>
                    <Input
                      id="loan-tenure"
                      type="number"
                      value={loanTenure}
                      onChange={(e) => setLoanTenure(e.target.value)}
                      placeholder="Enter tenure"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="tenure-type">Tenure Type</Label>
                    <Select value={tenureType} onValueChange={setTenureType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="years">Years</SelectItem>
                        <SelectItem value="months">Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Button onClick={calculateEMI} className="w-full" disabled={!loanAmount || !interestRate || !loanTenure}>
                  Calculate EMI
                </Button>

                {result && (
                  <div className="space-y-6 p-6 bg-muted/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground">EMI Calculation Results</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          ₹{result.monthlyEMI.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </div>
                        <div className="text-sm text-muted-foreground">Monthly EMI</div>
                      </div>
                      
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">
                          ₹{result.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Interest</div>
                      </div>
                      
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          ₹{result.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Amount</div>
                      </div>
                    </div>

                    {/* Yearly Breakdown */}
                    <div className="overflow-x-auto">
                      <h4 className="font-semibold mb-3">Yearly Payment Breakdown</h4>
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-2">Year</th>
                            <th className="text-right p-2">Principal</th>
                            <th className="text-right p-2">Interest</th>
                            <th className="text-right p-2">Balance</th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.yearlyBreakdown.slice(0, 5).map((row) => (
                            <tr key={row.year} className="border-b">
                              <td className="p-2">{row.year}</td>
                              <td className="text-right p-2">₹{row.principal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                              <td className="text-right p-2">₹{row.interest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                              <td className="text-right p-2">₹{row.balance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {result.yearlyBreakdown.length > 5 && (
                        <p className="text-xs text-muted-foreground mt-2">
                          Showing first 5 years. Total tenure: {result.yearlyBreakdown.length} years
                        </p>
                      )}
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
                <CardTitle className="text-lg">EMI Calculation Guide</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>EMI (Equated Monthly Installment) is the fixed amount you pay monthly towards your loan repayment.</p>
                <p>It includes both principal and interest components. Early in the loan term, interest forms a larger portion of EMI.</p>
                <p>Use this calculator to plan your loan affordability and compare different loan options before making decisions.</p>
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
              <h3 className="font-semibold text-foreground mb-2">What is EMI and how is it calculated?</h3>
              <p className="text-muted-foreground">EMI is the fixed monthly payment towards a loan. It's calculated using the formula: EMI = [P x R x (1+R)^N]/[(1+R)^N-1], where P is principal, R is monthly interest rate, and N is tenure in months.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Can I prepay my loan to reduce EMI burden?</h3>
              <p className="text-muted-foreground">Yes, most loans allow prepayment. You can either reduce the tenure while keeping EMI same, or reduce EMI while keeping tenure same. Prepayment helps save significant interest over the loan term.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">What factors affect my EMI amount?</h3>
              <p className="text-muted-foreground">EMI depends on three main factors: loan amount (principal), interest rate, and loan tenure. Higher loan amount or interest rate increases EMI, while longer tenure reduces monthly EMI but increases total interest paid.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default EMICalculator;