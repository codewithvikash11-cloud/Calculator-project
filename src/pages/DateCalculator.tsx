import { useState } from "react";
import { Calendar, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface DateResult {
  days: number;
  weeks: number;
  months: number;
  years: number;
  weekdays: number;
  weekends: number;
  businessDays: number;
}

const DateCalculator = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [result, setResult] = useState<DateResult | null>(null);

  const calculateDateDifference = () => {
    if (!startDate || !endDate) return;

    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (start > end) {
      alert("Start date must be before end date");
      return;
    }

    const timeDiff = end.getTime() - start.getTime();
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(days / 7);
    
    // Calculate months and years more accurately
    const startYear = start.getFullYear();
    const startMonth = start.getMonth();
    const endYear = end.getFullYear();
    const endMonth = end.getMonth();
    
    const years = endYear - startYear;
    const months = (endYear - startYear) * 12 + (endMonth - startMonth);
    
    // Calculate weekdays and weekends
    let weekdays = 0;
    let weekends = 0;
    let businessDays = 0;
    
    const currentDate = new Date(start);
    while (currentDate <= end) {
      const dayOfWeek = currentDate.getDay();
      if (dayOfWeek >= 1 && dayOfWeek <= 5) {
        weekdays++;
        businessDays++;
      } else {
        weekends++;
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    setResult({
      days,
      weeks,
      months,
      years,
      weekdays,
      weekends,
      businessDays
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
            <span className="text-lg font-medium text-primary">Date Calculator</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Date Calculator - Calculate Days Between Two Dates
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate the exact number of days, weeks, months, and years between two dates. 
            Get detailed breakdown including weekdays, weekends, and business days.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Calculate Date Difference</span>
                </CardTitle>
                <CardDescription>
                  Select start and end dates to calculate the time difference
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="start-date">Start Date</Label>
                    <Input
                      id="start-date"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="end-date">End Date</Label>
                    <Input
                      id="end-date"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </div>
                
                <Button onClick={calculateDateDifference} className="w-full" disabled={!startDate || !endDate}>
                  Calculate Difference
                </Button>

                {result && (
                  <div className="space-y-4 p-6 bg-muted/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground">Date Difference Results</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <div className="text-2xl font-bold text-primary">{result.days}</div>
                        <div className="text-sm text-muted-foreground">Total Days</div>
                      </div>
                      
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">{result.weeks}</div>
                        <div className="text-sm text-muted-foreground">Weeks</div>
                      </div>
                      
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <div className="text-2xl font-bold text-primary">{result.months}</div>
                        <div className="text-sm text-muted-foreground">Months</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">{result.years}</div>
                        <div className="text-sm text-muted-foreground">Years</div>
                      </div>
                      
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">{result.weekdays}</div>
                        <div className="text-sm text-muted-foreground">Weekdays (Mon-Fri)</div>
                      </div>
                      
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">{result.weekends}</div>
                        <div className="text-sm text-muted-foreground">Weekends (Sat-Sun)</div>
                      </div>
                    </div>

                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-lg font-semibold text-green-700">{result.businessDays}</div>
                      <div className="text-sm text-muted-foreground">Business Days (Excluding Weekends)</div>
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
                <CardTitle className="text-lg">Date Calculation Guide</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>This calculator helps you find the exact time difference between two dates, including:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Total days between dates</li>
                  <li>Number of complete weeks</li>
                  <li>Months and years difference</li>
                  <li>Weekdays vs weekends count</li>
                  <li>Business days calculation</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Common Use Cases</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div>
                  <h4 className="font-semibold">Project Planning</h4>
                  <p className="text-muted-foreground">Calculate project duration and deadlines</p>
                </div>
                <div>
                  <h4 className="font-semibold">Leave Calculation</h4>
                  <p className="text-muted-foreground">Count vacation days and business days</p>
                </div>
                <div>
                  <h4 className="font-semibold">Event Planning</h4>
                  <p className="text-muted-foreground">Plan events with accurate timeframes</p>
                </div>
                <div>
                  <h4 className="font-semibold">Age Calculation</h4>
                  <p className="text-muted-foreground">Calculate exact age in days</p>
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
              <h3 className="font-semibold text-foreground mb-2">How accurate is the date calculation?</h3>
              <p className="text-muted-foreground">Our calculator provides precise calculations including leap years and varying month lengths. The results are accurate to the day.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">What's the difference between weekdays and business days?</h3>
              <p className="text-muted-foreground">Weekdays are Monday through Friday. Business days typically exclude weekends and may also exclude holidays, but our calculator counts weekdays as business days.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Can I calculate future dates?</h3>
              <p className="text-muted-foreground">Yes, you can calculate the difference between any two dates, including future dates. This is useful for planning events, projects, or deadlines.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default DateCalculator;
