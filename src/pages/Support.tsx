import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  MessageSquare,
  Mail,
  Clock,
  HelpCircle,
  Search,
  ArrowRight,
  CheckCircle,
  BookOpen,
  Video,
  FileText,
} from "lucide-react";

const Support = () => {
  const faqs = [
    {
      question: "How do I get started with Scalable?",
      answer: "Simply sign up for a free account and add your first business. Our onboarding guide will walk you through setting up your dashboard and using the core features.",
    },
    {
      question: "What's the difference between free and pro plans?",
      answer: "The free plan includes basic research tools and limited SEO searches. Pro gives you unlimited access to all features, advanced analytics, and priority support.",
    },
    {
      question: "Can I export my data?",
      answer: "Yes! Pro users can export all their data including research results, analytics, and reports to CSV or PDF formats.",
    },
    {
      question: "How accurate is the AI research?",
      answer: "Our AI uses multiple data sources and is trained on the latest market data. While we strive for accuracy, always verify important business decisions with additional research.",
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee for Pro purchases. Contact support if you're not satisfied with your experience.",
    },
    {
      question: "How do I join the Discord community?",
      answer: "The Discord invite link is available in your dashboard after signing up. It's free for all users!",
    },
  ];

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      description: "Get help via email within 24 hours",
      action: "support@scalable.com",
      isPro: false,
    },
    {
      icon: MessageSquare,
      title: "Priority Support",
      description: "Direct chat support for Pro users",
      action: "Start Chat",
      isPro: true,
    },
    {
      icon: Video,
      title: "Screen Share Help",
      description: "One-on-one screen sharing sessions",
      action: "Book Session",
      isPro: true,
    },
  ];

  const resources = [
    {
      icon: BookOpen,
      title: "Documentation",
      description: "Complete guides and tutorials",
      count: "50+ articles",
    },
    {
      icon: Video,
      title: "Video Tutorials",
      description: "Step-by-step video guides",
      count: "25+ videos",
    },
    {
      icon: FileText,
      title: "Templates",
      description: "Business plan and strategy templates",
      count: "15+ templates",
    },
  ];

  return (
    <div className="min-h-screen bg-background grid-bg">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-8 border border-primary/20">
              <HelpCircle className="w-4 h-4 mr-2" />
              We're here to help
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              How Can We
              <br />
              <span className="text-primary glow-pulse">Help You?</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Find answers to common questions, get in touch with our support team, 
              or explore our comprehensive resources.
            </p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Search for help..." 
                className="pl-10 pr-4 py-3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
            <p className="text-muted-foreground">Choose the best way to reach us</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactMethods.map((method, index) => (
              <Card key={index} className="p-6 text-center halo-effect hover:bg-card/80 transition-all duration-300">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <method.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold mb-2">{method.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{method.description}</p>
                
                {method.isPro && (
                  <div className="text-xs text-primary mb-4 font-medium">Pro Feature</div>
                )}
                
                <Button 
                  variant={method.isPro ? "default" : "outline"} 
                  className="w-full"
                  disabled={method.isPro}
                >
                  {method.action}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-6 bg-muted/20">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Quick answers to common questions</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6 halo-effect">
                <div className="flex items-start">
                  <div className="p-2 bg-primary/10 rounded-full mr-4 mt-1">
                    <HelpCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">{faq.question}</h3>
                    <p className="text-muted-foreground text-sm">{faq.answer}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Self-Help Resources</h2>
            <p className="text-muted-foreground">Explore our comprehensive help center</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <Card key={index} className="p-6 text-center halo-effect hover:bg-card/80 transition-all duration-300 cursor-pointer">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <resource.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
                <p className="text-muted-foreground text-sm mb-2">{resource.description}</p>
                <p className="text-xs text-primary font-medium">{resource.count}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-2xl">
          <Card className="p-8 halo-effect">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Send us a Message</h2>
              <p className="text-muted-foreground">Can't find what you're looking for? We're here to help!</p>
            </div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your name" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
              </div>
              
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="How can we help?" />
              </div>
              
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us more about your question or issue..."
                  rows={5}
                />
              </div>
              
              <Button type="submit" className="w-full" size="lg">
                <Mail className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Response Time */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-8 text-center bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Our Response Times</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <span>Email: Within 24 hours</span>
              </div>
              <div className="flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <span>Pro Support: Within 4 hours</span>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Support;