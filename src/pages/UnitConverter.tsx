import { useState } from "react";
import { Scale, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface ConversionResult {
  value: number;
  fromUnit: string;
  toUnit: string;
  result: number;
}

const UnitConverter = () => {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("");
  const [toUnit, setToUnit] = useState("");
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [category, setCategory] = useState("length");

  const conversionFactors = {
    length: {
      "mm": 1,
      "cm": 10,
      "m": 1000,
      "km": 1000000,
      "in": 25.4,
      "ft": 304.8,
      "yd": 914.4,
      "mi": 1609344
    },
    weight: {
      "mg": 1,
      "g": 1000,
      "kg": 1000000,
      "oz": 28349.5,
      "lb": 453592,
      "ton": 1000000000
    },
    temperature: {
      "celsius": 0,
      "fahrenheit": 32,
      "kelvin": 273.15
    }
  };

  const unitLabels = {
    length: {
      "mm": "Millimeter (mm)",
      "cm": "Centimeter (cm)",
      "m": "Meter (m)",
      "km": "Kilometer (km)",
      "in": "Inch (in)",
      "ft": "Foot (ft)",
      "yd": "Yard (yd)",
      "mi": "Mile (mi)"
    },
    weight: {
      "mg": "Milligram (mg)",
      "g": "Gram (g)",
      "kg": "Kilogram (kg)",
      "oz": "Ounce (oz)",
      "lb": "Pound (lb)",
      "ton": "Metric Ton (ton)"
    },
    temperature: {
      "celsius": "Celsius (°C)",
      "fahrenheit": "Fahrenheit (°F)",
      "kelvin": "Kelvin (K)"
    }
  };

  const convertTemperature = (value: number, from: string, to: string): number => {
    let celsius: number;
    
    // Convert to Celsius first
    switch (from) {
      case "celsius":
        celsius = value;
        break;
      case "fahrenheit":
        celsius = (value - 32) * 5/9;
        break;
      case "kelvin":
        celsius = value - 273.15;
        break;
      default:
        return value;
    }
    
    // Convert from Celsius to target unit
    switch (to) {
      case "celsius":
        return celsius;
      case "fahrenheit":
        return celsius * 9/5 + 32;
      case "kelvin":
        return celsius + 273.15;
      default:
        return celsius;
    }
  };

  const calculateConversion = () => {
    if (!value || !fromUnit || !toUnit) return;

    const inputValue = parseFloat(value);
    
    if (category === "temperature") {
      const convertedValue = convertTemperature(inputValue, fromUnit, toUnit);
      setResult({
        value: inputValue,
        fromUnit,
        toUnit,
        result: Math.round(convertedValue * 100) / 100
      });
    } else {
      const factors = conversionFactors[category as keyof typeof conversionFactors];
      const fromFactor = factors[fromUnit as keyof typeof factors];
      const toFactor = factors[toUnit as keyof typeof factors];
      
      // Convert to base unit, then to target unit
      const baseValue = inputValue * fromFactor;
      const convertedValue = baseValue / toFactor;
      
      setResult({
        value: inputValue,
        fromUnit,
        toUnit,
        result: Math.round(convertedValue * 1000000) / 1000000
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
              <Scale className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-primary">Unit Converter</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Unit Converter - Length, Weight, Temperature Converter
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Convert between different units of length, weight, and temperature. 
            Accurate conversions for metric, imperial, and other measurement systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Unit Converter</span>
                </CardTitle>
                <CardDescription>
                  Select category and units to convert between different measurement systems
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Tabs value={category} onValueChange={setCategory} className="space-y-6">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="length">Length</TabsTrigger>
                    <TabsTrigger value="weight">Weight</TabsTrigger>
                    <TabsTrigger value="temperature">Temperature</TabsTrigger>
                  </TabsList>

                  <TabsContent value="length" className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="value-length">Value</Label>
                        <Input
                          id="value-length"
                          type="number"
                          step="0.01"
                          value={value}
                          onChange={(e) => setValue(e.target.value)}
                          placeholder="Enter value"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="from-length">From</Label>
                        <Select value={fromUnit} onValueChange={setFromUnit}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select unit" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(unitLabels.length).map(([key, label]) => (
                              <SelectItem key={key} value={key}>
                                {label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="to-length">To</Label>
                        <Select value={toUnit} onValueChange={setToUnit}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select unit" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(unitLabels.length).map(([key, label]) => (
                              <SelectItem key={key} value={key}>
                                {label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="weight" className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="value-weight">Value</Label>
                        <Input
                          id="value-weight"
                          type="number"
                          step="0.01"
                          value={value}
                          onChange={(e) => setValue(e.target.value)}
                          placeholder="Enter value"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="from-weight">From</Label>
                        <Select value={fromUnit} onValueChange={setFromUnit}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select unit" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(unitLabels.weight).map(([key, label]) => (
                              <SelectItem key={key} value={key}>
                                {label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="to-weight">To</Label>
                        <Select value={toUnit} onValueChange={setToUnit}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select unit" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(unitLabels.weight).map(([key, label]) => (
                              <SelectItem key={key} value={key}>
                                {label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="temperature" className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="value-temp">Value</Label>
                        <Input
                          id="value-temp"
                          type="number"
                          step="0.01"
                          value={value}
                          onChange={(e) => setValue(e.target.value)}
                          placeholder="Enter value"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="from-temp">From</Label>
                        <Select value={fromUnit} onValueChange={setFromUnit}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select unit" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(unitLabels.temperature).map(([key, label]) => (
                              <SelectItem key={key} value={key}>
                                {label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="to-temp">To</Label>
                        <Select value={toUnit} onValueChange={setToUnit}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select unit" />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(unitLabels.temperature).map(([key, label]) => (
                              <SelectItem key={key} value={key}>
                                {label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
                
                <Button onClick={calculateConversion} className="w-full" disabled={!value || !fromUnit || !toUnit}>
                  Convert Units
                </Button>

                {result && (
                  <div className="space-y-4 p-6 bg-muted/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground">Conversion Result</h3>
                    
                    <div className="text-center p-6 bg-primary/10 rounded-lg">
                      <div className="text-3xl font-bold text-primary mb-2">
                        {result.result}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {result.value} {unitLabels[category as keyof typeof unitLabels][result.fromUnit as keyof typeof unitLabels[typeof category]]} = {result.result} {unitLabels[category as keyof typeof unitLabels][result.toUnit as keyof typeof unitLabels[typeof category]]}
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
                <CardTitle className="text-lg">Conversion Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <h4 className="font-semibold">Length</h4>
                  <p className="text-muted-foreground">Convert between metric (mm, cm, m, km) and imperial (in, ft, yd, mi) units</p>
                </div>
                <div>
                  <h4 className="font-semibold">Weight</h4>
                  <p className="text-muted-foreground">Convert between metric (mg, g, kg, ton) and imperial (oz, lb) units</p>
                </div>
                <div>
                  <h4 className="font-semibold">Temperature</h4>
                  <p className="text-muted-foreground">Convert between Celsius, Fahrenheit, and Kelvin scales</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Common Conversions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>1 meter:</span>
                  <span className="text-muted-foreground">3.28 feet</span>
                </div>
                <div className="flex justify-between">
                  <span>1 kilometer:</span>
                  <span className="text-muted-foreground">0.62 miles</span>
                </div>
                <div className="flex justify-between">
                  <span>1 kilogram:</span>
                  <span className="text-muted-foreground">2.20 pounds</span>
                </div>
                <div className="flex justify-between">
                  <span>0°C:</span>
                  <span className="text-muted-foreground">32°F</span>
                </div>
                <div className="flex justify-between">
                  <span>100°C:</span>
                  <span className="text-muted-foreground">212°F</span>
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
              <h3 className="font-semibold text-foreground mb-2">How accurate are the conversions?</h3>
              <p className="text-muted-foreground">Our conversions use standard conversion factors and are accurate to 6 decimal places for most units. Temperature conversions use precise mathematical formulas.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Can I convert between different measurement systems?</h3>
              <p className="text-muted-foreground">Yes, you can convert between metric and imperial systems. For example, convert meters to feet, kilograms to pounds, or Celsius to Fahrenheit.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">What temperature scales are supported?</h3>
              <p className="text-muted-foreground">We support Celsius (°C), Fahrenheit (°F), and Kelvin (K). The conversions use standard scientific formulas for accurate results.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default UnitConverter;
