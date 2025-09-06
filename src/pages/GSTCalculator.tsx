import { useState } from "react";
import { Calculator, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface GSTResult {
  originalAmount: number;
  gstRate: number;
  gstAmount: number;
  totalAmount: number;
  netAmount?: number;
}

const GSTCalculator = () => {
  const [amount, setAmount] = useState("");
  const [gstRate, setGstRate] = useState("18");
  const [calculationType, setCalculationType] = useState("inclusive");
  const [result, setResult] = useState<GSTResult | null>(null);

  const gstRates = [
    { value: "5", label: "5% (Essential items)" },
    { value: "12", label: "12% (Standard rate)" },
    { value: "18", label: "18% (Standard rate)" },
    { value: "28", label: "28% (Luxury items)" }
  ];

  const calculateGST = () => {
    if (!amount) return;

    const originalAmount = parseFloat(amount);
    const rate = parseFloat(gstRate) / 100;

    if (calculationType === "inclusive") {
      // GST Inclusive: Amount includes GST
      const netAmount = originalAmount / (1 + rate);
      const gstAmount = originalAmount - netAmount;
      
      setResult({
        originalAmount,
        gstRate: parseFloat(gstRate),
        gstAmount,
        totalAmount: originalAmount,
        netAmount
      });
    } else {
      // GST Exclusive: Amount excludes GST
      const gstAmount = originalAmount * rate;
      const totalAmount = originalAmount + gstAmount;
      
      setResult({
        originalAmount,
        gstRate: parseFloat(gstRate),
        gstAmount,
        totalAmount
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEO Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full bg-primary text-primary-foreground">
              <Receipt className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-primary">GST Calculator</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            GST Calculator India - Calculate GST Inclusive & Exclusive
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate GST for India with all tax slabs (5%, 12%, 18%, 28%). 
            Get GST inclusive and exclusive calculations instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Calculate GST</span>
                </CardTitle>
                <CardDescription>
                  Enter amount and GST rate to calculate tax inclusive/exclusive amounts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Tabs value={calculationType} onValueChange={setCalculationType} className="space-y-6">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="inclusive">GST Inclusive</TabsTrigger>
                    <TabsTrigger value="exclusive">GST Exclusive</TabsTrigger>
                  </TabsList>

                  <TabsContent value="inclusive" className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Calculate GST from Inclusive Amount</h3>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="amount-inclusive">Amount (₹) - Including GST</Label>
                          <Input
                            id="amount-inclusive"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Enter amount including GST"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="gst-rate-inclusive">GST Rate</Label>
                          <Select value={gstRate} onValueChange={setGstRate}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {gstRates.map((rate) => (
                                <SelectItem key={rate.value} value={rate.value}>
                                  {rate.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="exclusive" className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Calculate GST for Exclusive Amount</h3>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="amount-exclusive">Amount (₹) - Excluding GST</Label>
                          <Input
                            id="amount-exclusive"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Enter amount excluding GST"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="gst-rate-exclusive">GST Rate</Label>
                          <Select value={gstRate} onValueChange={setGstRate}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {gstRates.map((rate) => (
                                <SelectItem key={rate.value} value={rate.value}>
                                  {rate.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
                
                <Button onClick={calculateGST} className="w-full" disabled={!amount}>
                  Calculate GST
                </Button>

                {result && (
                  <div className="space-y-4 p-6 bg-muted/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground">GST Calculation Results</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          ₹{result.gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-sm text-muted-foreground">GST Amount ({result.gstRate}%)</div>
                      </div>
                      
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">
                          ₹{result.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Amount</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">
                          ₹{result.originalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {calculationType === "inclusive" ? "Amount (Including GST)" : "Amount (Excluding GST)"}
                        </div>
                      </div>
                      
                      {result.netAmount && (
                        <div className="p-4 bg-background rounded-lg border">
                          <div className="text-lg font-semibold">
                            ₹{result.netAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                          </div>
                          <div className="text-sm text-muted-foreground">Net Amount (Excluding GST)</div>
                        </div>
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
                <CardTitle className="text-lg">GST Rates in India</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>5% GST:</span>
                    <span className="text-muted-foreground">Essential items</span>
                  </div>
                  <div className="flex justify-between">
                    <span>12% GST:</span>
                    <span className="text-muted-foreground">Standard rate</span>
                  </div>
                  <div className="flex justify-between">
                    <span>18% GST:</span>
                    <span className="text-muted-foreground">Standard rate</span>
                  </div>
                  <div className="flex justify-between">
                    <span>28% GST:</span>
                    <span className="text-muted-foreground">Luxury items</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  GST (Goods and Services Tax) is a comprehensive indirect tax levied on the supply of goods and services in India.
                </p>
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
              <h3 className="font-semibold text-foreground mb-2">What is GST Inclusive vs Exclusive?</h3>
              <p className="text-muted-foreground">GST Inclusive means the price already includes GST, while GST Exclusive means GST needs to be added to the base price.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">How do I calculate GST from inclusive amount?</h3>
              <p className="text-muted-foreground">For inclusive amount: Net Amount = Total Amount ÷ (1 + GST Rate/100), GST Amount = Total Amount - Net Amount.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">What are the current GST rates in India?</h3>
              <p className="text-muted-foreground">India has four GST slabs: 5% for essential items, 12% and 18% as standard rates, and 28% for luxury items.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default GSTCalculator;
