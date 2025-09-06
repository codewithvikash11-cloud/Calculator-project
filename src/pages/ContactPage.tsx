import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* SEO Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full bg-primary text-primary-foreground">
              <Mail className="w-6 h-6" />
            </div>
            <span className="text-lg font-medium text-primary">Contact Us</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Get in Touch with MegaCalculator
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions, feedback, or suggestions? We'd love to hear from you. 
            Contact our team for support or feature requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Send className="w-5 h-5" />
                  <span>Send us a Message</span>
                </CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    placeholder="Brief description of your inquiry"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Please provide details about your question, feedback, or suggestion..."
                    rows={6}
                    required
                  />
                </div>
                
                <Button className="w-full">
                  Send Message
                </Button>

                <p className="text-sm text-muted-foreground">
                  * Required fields. We typically respond within 24-48 hours.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
                <CardDescription>
                  Get in touch through any of these channels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-medium">Email Support</div>
                    <div className="text-sm text-muted-foreground">support@megacalculator.com</div>
                    <div className="text-xs text-muted-foreground">Response within 24 hours</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-medium">Phone Support</div>
                    <div className="text-sm text-muted-foreground">+1 (555) 123-4567</div>
                    <div className="text-xs text-muted-foreground">Mon-Fri, 9 AM - 6 PM EST</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-medium">Office Address</div>
                    <div className="text-sm text-muted-foreground">
                      123 Calculator Street<br />
                      Tech City, TC 12345<br />
                      United States
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Help</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="font-medium text-sm">Common Questions</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
                    <li>• How to use calculators</li>
                    <li>• Accuracy of calculations</li>
                    <li>• Mobile compatibility</li>
                    <li>• Feature requests</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-sm">Report Issues</h4>
                  <p className="text-sm text-muted-foreground">
                    Found a bug or calculation error? Let us know immediately.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>About MegaCalculator Support</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">What We Help With</h3>
              <ul className="text-muted-foreground text-sm space-y-1">
                <li>• Calculator usage and troubleshooting</li>
                <li>• Technical support and bug reports</li>
                <li>• Feature requests and suggestions</li>
                <li>• Educational content questions</li>
                <li>• Business partnerships and collaborations</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Response Times</h3>
              <ul className="text-muted-foreground text-sm space-y-1">
                <li>• Email: 24-48 hours</li>
                <li>• Phone: Immediate during business hours</li>
                <li>• Bug reports: Priority response within 12 hours</li>
                <li>• Feature requests: Reviewed monthly</li>
                <li>• General inquiries: 1-2 business days</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default ContactPage;