import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import DashboardPreview from "@/components/DashboardPreview";
import Newsletter from "@/components/Newsletter";
import {
  ArrowRight,
  Zap,
  Target,
  TrendingUp,
  Users,
  Search,
  MessageSquare,
  Star,
  CheckCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Search,
      title: "Business Research Tool",
      description: "AI-powered competitor analysis and market research to identify opportunities and threats."
    },
    {
      icon: TrendingUp,
      title: "SEO Optimization",
      description: "Get high-converting keywords and content strategies using Gemini 2.0 Flash AI."
    },
    {
      icon: Target,
      title: "Growth Analytics",
      description: "Track your business metrics and get actionable insights to accelerate growth."
    },
    {
      icon: Users,
      title: "Community Access",
      description: "Connect with fellow entrepreneurs and share strategies in our Discord community."
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      company: "TechFlow",
      content: "Scalable helped me identify 3 new market opportunities that increased revenue by 40%.",
      rating: 5
    },
    {
      name: "Marcus Rodriguez", 
      company: "LocalBiz",
      content: "The SEO tools alone saved me $500/month on marketing agencies. Pure value.",
      rating: 5
    },
    {
      name: "Emily Watson",
      company: "StartupLab",
      content: "Finally, business tools that don't break the bank. Perfect for young entrepreneurs.",
      rating: 5
    },
  ];

  return (
    <div className="min-h-screen bg-background grid-bg">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-8 border border-primary/20">
              <Zap className="w-4 h-4 mr-2" />
              Free tools for ambitious entrepreneurs
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Scale Your Business
              <br />
              <span className="text-primary glow-pulse">Without Breaking Bank</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Get AI-powered research, SEO optimization, and growth analytics designed specifically 
              for young entrepreneurs who need results, not expensive consulting.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to="/auth">
                <Button variant="hero" size="xl" className="group">
                  Start Scaling Free
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button variant="outline" size="xl" className="group">
                <MessageSquare className="w-5 h-5 mr-2" />
                Join Discord Community
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                100% Free to start
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                No credit card required
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                2,000+ entrepreneurs
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your Business Command Center
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to research, analyze, and scale your business in one beautiful dashboard.
            </p>
          </div>
          
          <DashboardPreview />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built for Bootstrapped Entrepreneurs
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We know what it's like to build on a budget. That's why we pack enterprise-level features 
              into tools you can actually afford.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 halo-effect hover:bg-card/80 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by Growing Entrepreneurs
            </h2>
            <p className="text-muted-foreground text-lg">
              See how Scalable is helping businesses grow faster with less spend.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 halo-effect hover:bg-card/80 transition-colors">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-primary fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Scale Your Business?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of entrepreneurs who are building smarter, not harder. 
            Get started with our free tools today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button variant="hero" size="xl" className="group">
                Start Your Free Dashboard
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button variant="outline" size="xl">
              View Pricing
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold">Scalable</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-foreground transition-colors">Terms</Link>
              <Link to="/community" className="hover:text-foreground transition-colors">Community</Link>
              <Link to="/support" className="hover:text-foreground transition-colors">Support</Link>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Scalable. Built for entrepreneurs, by entrepreneurs.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
