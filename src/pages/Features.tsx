import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Search,
  TrendingUp,
  Target,
  Users,
  BarChart3,
  Zap,
  Globe,
  FileText,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const Features = () => {
  const features = [
    {
      icon: Search,
      title: "AI-Powered Research",
      description: "Get deep insights into your market, competitors, and opportunities using advanced AI analysis.",
      benefits: ["Competitor analysis", "Market research", "Trend identification", "SWOT analysis"],
      isPro: false,
    },
    {
      icon: TrendingUp,
      title: "SEO Optimization",
      description: "Discover high-converting keywords and content strategies with Gemini 2.0 Flash AI.",
      benefits: ["Keyword research", "Content optimization", "Ranking analysis", "Competitor keywords"],
      isPro: true,
    },
    {
      icon: Target,
      title: "Growth Analytics",
      description: "Track KPIs, monitor growth metrics, and get actionable insights to scale faster.",
      benefits: ["Custom dashboards", "KPI tracking", "Growth forecasting", "Performance alerts"],
      isPro: false,
    },
    {
      icon: Users,
      title: "Community Access",
      description: "Connect with 2,000+ entrepreneurs and share strategies in our Discord community.",
      benefits: ["Discord community", "Networking events", "Strategy sharing", "Peer support"],
      isPro: false,
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Get deeper insights with advanced charts, export capabilities, and custom reports.",
      benefits: ["Custom reports", "Data export", "Advanced charts", "Trend analysis"],
      isPro: true,
    },
    {
      icon: Globe,
      title: "Multi-Business Management",
      description: "Manage multiple businesses from one dashboard with separate analytics and insights.",
      benefits: ["Multiple businesses", "Separate analytics", "Cross-business insights", "Unified dashboard"],
      isPro: true,
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      company: "TechFlow",
      content: "The research tools helped me identify a new market segment that increased revenue by 40%.",
      avatar: "SC",
    },
    {
      name: "Marcus Rodriguez",
      company: "LocalBiz",
      content: "The SEO features alone saved me $500/month on marketing agencies. Incredible value.",
      avatar: "MR",
    },
  ];

  return (
    <div className="min-h-screen bg-background grid-bg">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-8 border border-primary/20">
              <Zap className="w-4 h-4 mr-2" />
              Powerful tools for entrepreneurs
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Everything You Need to
              <br />
              <span className="text-primary glow-pulse">Scale Your Business</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From AI-powered research to growth analytics, get all the tools successful entrepreneurs 
              use to build and scale their businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 halo-effect hover:bg-card/80 transition-all duration-300 relative">
                {feature.isPro && (
                  <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground">
                    Pro
                  </Badge>
                )}
                
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg mr-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                </div>
                
                <p className="text-muted-foreground mb-6">{feature.description}</p>
                
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-muted/20">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How Scalable Works
            </h2>
            <p className="text-muted-foreground text-lg">
              Get started in minutes and see results in days.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Set Up Your Business</h3>
              <p className="text-muted-foreground">
                Add your business details and connect your goals to get personalized insights.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Get AI Insights</h3>
              <p className="text-muted-foreground">
                Our AI analyzes your market, competitors, and opportunities to provide actionable insights.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Scale & Grow</h3>
              <p className="text-muted-foreground">
                Implement the recommendations and track your progress with our analytics dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Loved by Entrepreneurs
            </h2>
            <p className="text-muted-foreground text-lg">
              See how Scalable is helping businesses grow faster.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 halo-effect">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
                <p className="text-muted-foreground">"{testimonial.content}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Scale Your Business?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of entrepreneurs who are building smarter with Scalable's AI-powered tools.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth">
              <Button variant="hero" size="xl" className="group">
                Start Free Today
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="outline" size="xl">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;