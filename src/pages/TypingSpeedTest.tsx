import { useState, useEffect, useRef } from "react";
import { Keyboard, Timer, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface TypingResult {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  timeElapsed: number;
}

const TypingSpeedTest = () => {
  const [isTestActive, setIsTestActive] = useState(false);
  const [isTestComplete, setIsTestComplete] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [result, setResult] = useState<TypingResult | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const testText = "The quick brown fox jumps over the lazy dog. This is a standard typing test sentence that contains all letters of the alphabet. Practice makes perfect when it comes to improving your typing speed and accuracy. Keep practicing regularly to see significant improvements in your typing skills.";

  const startTest = () => {
    setIsTestActive(true);
    setIsTestComplete(false);
    setTimeElapsed(0);
    setUserInput("");
    setResult(null);
    
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const stopTest = () => {
    setIsTestActive(false);
    setIsTestComplete(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    calculateResults();
  };

  const calculateResults = () => {
    const correctChars = testText.split('').reduce((count, char, index) => {
      return count + (userInput[index] === char ? 1 : 0);
    }, 0);
    
    const totalChars = Math.min(userInput.length, testText.length);
    const incorrectChars = totalChars - correctChars;
    const accuracy = totalChars > 0 ? (correctChars / totalChars) * 100 : 0;
    
    // WPM calculation: (correct characters / 5) / (time in minutes)
    const wpm = timeElapsed > 0 ? (correctChars / 5) / (timeElapsed / 60) : 0;

    setResult({
      wpm: Math.round(wpm),
      accuracy: Math.round(accuracy * 100) / 100,
      correctChars,
      incorrectChars,
      totalChars,
      timeElapsed
    });
  };

  useEffect(() => {
    if (isTestActive) {
      intervalRef.current = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTestActive]);

  useEffect(() => {
    if (userInput.length >= testText.length && isTestActive) {
      stopTest();
    }
  }, [userInput, isTestActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getWPMLevel = (wpm: number) => {
    if (wpm >= 70) return { level: "Expert", color: "text-green-600" };
    if (wpm >= 50) return { level: "Advanced", color: "text-blue-600" };
    if (wpm >= 30) return { level: "Intermediate", color: "text-yellow-600" };
    if (wpm >= 20) return { level: "Beginner", color: "text-orange-600" };
    return { level: "Needs Practice", color: "text-red-600" };
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEO Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full bg-primary text-primary-foreground">
              <Keyboard className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-primary">Typing Speed Test</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Typing Speed Test - Test Your WPM and Accuracy
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Test your typing speed in words per minute (WPM) and accuracy. 
            Practice regularly to improve your typing skills and productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Test Area */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Timer className="w-5 h-5" />
                  <span>Typing Speed Test</span>
                </CardTitle>
                <CardDescription>
                  Type the text below as quickly and accurately as possible
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Timer and Controls */}
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary">
                    {formatTime(timeElapsed)}
                  </div>
                  <div className="flex gap-2">
                    {!isTestActive && !isTestComplete && (
                      <Button onClick={startTest}>
                        Start Test
                      </Button>
                    )}
                    {isTestActive && (
                      <Button variant="destructive" onClick={stopTest}>
                        Stop Test
                      </Button>
                    )}
                    {(isTestComplete || result) && (
                      <Button onClick={startTest}>
                        Try Again
                      </Button>
                    )}
                  </div>
                </div>

                {/* Test Text */}
                <div className="p-4 bg-muted/30 rounded-lg">
                  <p className="text-sm leading-relaxed">
                    {testText.split('').map((char, index) => {
                      let className = "text-foreground";
                      if (index < userInput.length) {
                        className = userInput[index] === char 
                          ? "text-green-600 bg-green-100" 
                          : "text-red-600 bg-red-100";
                      }
                      return (
                        <span key={index} className={className}>
                          {char}
                        </span>
                      );
                    })}
                  </p>
                </div>

                {/* Input Area */}
                <div>
                  <Textarea
                    ref={textareaRef}
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Start typing here..."
                    className="min-h-[120px] resize-none"
                    disabled={!isTestActive}
                  />
                </div>

                {/* Results */}
                {result && (
                  <div className="space-y-4 p-6 bg-muted/30 rounded-lg">
                    <h3 className="text-lg font-semibold text-foreground">Test Results</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <div className="text-3xl font-bold text-primary">{result.wpm}</div>
                        <div className="text-sm text-muted-foreground">Words Per Minute</div>
                        <div className={`text-xs font-medium ${getWPMLevel(result.wpm).color}`}>
                          {getWPMLevel(result.wpm).level}
                        </div>
                      </div>
                      
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-3xl font-bold text-accent">{result.accuracy}%</div>
                        <div className="text-sm text-muted-foreground">Accuracy</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold text-green-600">{result.correctChars}</div>
                        <div className="text-sm text-muted-foreground">Correct Characters</div>
                      </div>
                      
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold text-red-600">{result.incorrectChars}</div>
                        <div className="text-sm text-muted-foreground">Incorrect Characters</div>
                      </div>
                      
                      <div className="p-4 bg-background rounded-lg border">
                        <div className="text-lg font-semibold">{result.totalChars}</div>
                        <div className="text-sm text-muted-foreground">Total Characters</div>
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
                <CardTitle className="text-lg">Typing Speed Levels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-green-600">70+ WPM:</span>
                  <span className="text-muted-foreground">Expert</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-600">50-69 WPM:</span>
                  <span className="text-muted-foreground">Advanced</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-yellow-600">30-49 WPM:</span>
                  <span className="text-muted-foreground">Intermediate</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-600">20-29 WPM:</span>
                  <span className="text-muted-foreground">Beginner</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-600">Below 20 WPM:</span>
                  <span className="text-muted-foreground">Needs Practice</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tips to Improve</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>• Practice regularly for consistent improvement</p>
                <p>• Focus on accuracy before speed</p>
                <p>• Use proper finger positioning</p>
                <p>• Take breaks to avoid fatigue</p>
                <p>• Practice with different types of text</p>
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
              <h3 className="font-semibold text-foreground mb-2">How is WPM calculated?</h3>
              <p className="text-muted-foreground">WPM (Words Per Minute) is calculated as: (Correct Characters ÷ 5) ÷ (Time in Minutes). This standard formula considers 5 characters as one word.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">What's a good typing speed?</h3>
              <p className="text-muted-foreground">A good typing speed is typically 40-60 WPM. Professional typists often achieve 70+ WPM. Focus on accuracy first, then gradually increase speed.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">How can I improve my typing speed?</h3>
              <p className="text-muted-foreground">Practice regularly, use proper finger positioning, focus on accuracy over speed initially, and take breaks to avoid fatigue. Consistent practice is key to improvement.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default TypingSpeedTest;
