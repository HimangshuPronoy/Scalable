import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MessageSquare,
  Users,
  Calendar,
  Trophy,
  Star,
  ArrowRight,
  ExternalLink,
  Heart,
  Zap,
} from "lucide-react";

const Community = () => {
  const stats = [
    { label: "Active Members", value: "2,000+", icon: Users },
    { label: "Daily Messages", value: "500+", icon: MessageSquare },
    { label: "Success Stories", value: "150+", icon: Trophy },
    { label: "Expert Sessions", value: "50+", icon: Calendar },
  ];

  const channels = [
    {
      name: "💡 idea-validation",
      description: "Share your business ideas and get feedback from the community",
      members: 1200,
      isPopular: true,
    },
    {
      name: "🚀 growth-strategies",
      description: "Discuss marketing, sales, and growth tactics that actually work",
      members: 800,
      isPopular: true,
    },
    {
      name: "💰 funding-and-investment",
      description: "Connect with investors and learn about funding opportunities",
      members: 600,
      isPopular: false,
    },
    {
      name: "🛠️ tools-and-resources",
      description: "Share and discover the best tools for entrepreneurs",
      members: 950,
      isPopular: false,
    },
    {
      name: "🎯 seo-and-marketing",
      description: "SEO tips, marketing strategies, and digital growth tactics",
      members: 750,
      isPopular: true,
    },
    {
      name: "📊 analytics-and-data",
      description: "Data-driven insights and analytics discussions",
      members: 400,
      isPopular: false,
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      company: "TechFlow",
      content: "The community helped me pivot my business model. The feedback was invaluable.",
      avatar: "SC",
    },
    {
      name: "Marcus Rodriguez",
      company: "LocalBiz",
      content: "Found my co-founder and first customers through the Scalable community!",
      avatar: "MR",
    },
    {
      name: "Emily Watson",
      company: "StartupLab",
      content: "The weekly expert sessions alone are worth joining. So much value!",
      avatar: "EW",
    },
  ];

  const upcomingEvents = [
    {
      title: "SEO Masterclass with Industry Expert",
      date: "Jan 15, 2024",
      time: "2:00 PM EST",
      attendees: 234,
    },
    {
      title: "Funding Strategies for Startups",
      date: "Jan 20, 2024",
      time: "1:00 PM EST",
      attendees: 156,
    },
    {
      title: "Growth Hacking Workshop",
      date: "Jan 25, 2024",
      time: "3:00 PM EST",
      attendees: 189,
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
              <Heart className="w-4 h-4 mr-2" />
              Join the movement
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Connect with
              <br />
              <span className="text-primary glow-pulse">Ambitious Entrepreneurs</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Join our vibrant Discord community of 2,000+ entrepreneurs sharing strategies, 
              celebrating wins, and supporting each other's growth.
            </p>

            <Button size="xl" className="group mb-8">
              <MessageSquare className="w-5 h-5 mr-2" />
              Join Discord Community
              <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Channels */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Popular Channels
            </h2>
            <p className="text-muted-foreground text-lg">
              Join focused discussions in channels that matter to your business.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {channels.map((channel, index) => (
              <Card key={index} className="p-6 halo-effect hover:bg-card/80 transition-all duration-300 relative">
                {channel.isPopular && (
                  <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground">
                    <Star className="w-3 h-3 mr-1" />
                    Popular
                  </Badge>
                )}
                
                <h3 className="text-lg font-semibold mb-2">{channel.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{channel.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="w-4 h-4 mr-1" />
                    {channel.members} members
                  </div>
                  <Button variant="ghost" size="sm">
                    Join
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 px-6 bg-muted/20">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Upcoming Events
            </h2>
            <p className="text-muted-foreground text-lg">
              Learn from industry experts and network with fellow entrepreneurs.
            </p>
          </div>
          
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="p-6 halo-effect hover:bg-card/80 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {event.date} at {event.time}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {event.attendees} registered
                      </div>
                    </div>
                  </div>
                  <Button className="mt-4 md:mt-0">
                    Register
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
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
              Community Success Stories
            </h2>
            <p className="text-muted-foreground text-lg">
              Real entrepreneurs, real results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 halo-effect hover:bg-card/80 transition-colors">
                <div className="flex items-center mb-4">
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
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-3xl p-12 border border-primary/20">
            <Zap className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Join the Community?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Connect with like-minded entrepreneurs, share your journey, and grow together. 
              It's completely free to join!
            </p>
            
            <Button size="xl" className="group">
              <MessageSquare className="w-5 h-5 mr-2" />
              Join Discord Now
              <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Community;