import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  ArrowRight,
  TrendingUp,
  User,
  BookOpen,
} from "lucide-react";

const Blog = () => {
  const featuredPost = {
    title: "The Complete Guide to Scaling Your SaaS Business in 2024",
    excerpt: "Learn the proven strategies that helped 100+ SaaS companies achieve sustainable growth without burning cash.",
    author: "Sarah Chen",
    date: "January 8, 2024",
    readTime: "12 min read",
    category: "Growth",
    image: "/api/placeholder/600/300",
  };

  const posts = [
    {
      title: "10 AI Tools Every Entrepreneur Should Use in 2024",
      excerpt: "Discover the AI tools that are revolutionizing how small businesses operate and compete.",
      author: "Marcus Rodriguez",
      date: "January 5, 2024",
      readTime: "8 min read",
      category: "Tools",
      isPopular: true,
    },
    {
      title: "From Idea to $100K ARR: A Bootstrap Journey",
      excerpt: "How one entrepreneur built a profitable SaaS business without raising external funding.",
      author: "Emily Watson",
      date: "January 2, 2024",
      readTime: "15 min read",
      category: "Success Story",
      isPopular: false,
    },
    {
      title: "SEO for Startups: The Ultimate 2024 Guide",
      excerpt: "Master SEO fundamentals and grow your organic traffic without spending thousands on agencies.",
      author: "David Kim",
      date: "December 28, 2023",
      readTime: "10 min read",
      category: "SEO",
      isPopular: true,
    },
    {
      title: "Building a Remote Team That Actually Works",
      excerpt: "Practical tips for hiring, managing, and scaling a distributed team of high performers.",
      author: "Lisa Park",
      date: "December 25, 2023",
      readTime: "12 min read",
      category: "Team",
      isPopular: false,
    },
    {
      title: "Customer Acquisition on a Shoestring Budget",
      excerpt: "7 proven strategies to acquire customers when you have more time than money.",
      author: "Michael Thompson",
      date: "December 22, 2023",
      readTime: "9 min read",
      category: "Marketing",
      isPopular: true,
    },
    {
      title: "The Psychology of Pricing: What Really Works",
      excerpt: "Understand how customers think about price and optimize your pricing strategy accordingly.",
      author: "Jennifer Adams",
      date: "December 18, 2023",
      readTime: "11 min read",
      category: "Pricing",
      isPopular: false,
    },
  ];

  const categories = [
    { name: "All Posts", count: 42 },
    { name: "Growth", count: 12 },
    { name: "Tools", count: 8 },
    { name: "SEO", count: 6 },
    { name: "Marketing", count: 10 },
    { name: "Success Story", count: 6 },
  ];

  return (
    <div className="min-h-screen bg-background grid-bg">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-8 border border-primary/20">
              <BookOpen className="w-4 h-4 mr-2" />
              Latest insights & strategies
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              The Scalable
              <br />
              <span className="text-primary glow-pulse">Entrepreneur Blog</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Practical advice, proven strategies, and real stories from entrepreneurs 
              who are building and scaling successful businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Featured Article</h2>
          </div>
          
          <Card className="overflow-hidden halo-effect hover:bg-card/80 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto bg-muted flex items-center justify-center">
                <div className="text-6xl text-muted-foreground">📈</div>
              </div>
              <div className="p-8">
                <Badge className="mb-4">{featuredPost.category}</Badge>
                <h3 className="text-2xl font-bold mb-4 leading-tight">{featuredPost.title}</h3>
                <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {featuredPost.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {featuredPost.readTime}
                    </div>
                  </div>
                  
                  <Button variant="ghost" className="group">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card className="p-6 mb-6">
                  <h3 className="font-semibold mb-4">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category, index) => (
                      <div key={index} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                        <span className="text-sm">{category.name}</span>
                        <span className="text-xs text-muted-foreground">{category.count}</span>
                      </div>
                    ))}
                  </div>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Newsletter</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get weekly insights delivered to your inbox.
                  </p>
                  <Button size="sm" className="w-full">
                    Subscribe
                  </Button>
                </Card>
              </div>
            </div>

            {/* Posts Grid */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">Latest Posts</h2>
                <div className="flex items-center text-sm text-muted-foreground">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  Trending topics
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {posts.map((post, index) => (
                  <Card key={index} className="p-6 halo-effect hover:bg-card/80 transition-all duration-300 relative">
                    {post.isPopular && (
                      <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground">
                        Popular
                      </Badge>
                    )}
                    
                    <Badge variant="outline" className="mb-4">{post.category}</Badge>
                    <h3 className="text-lg font-semibold mb-3 leading-tight">{post.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center">
                          <User className="w-3 h-3 mr-1" />
                          {post.author}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {post.readTime}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3 mr-1" />
                          {post.date}
                        </div>
                        
                        <Button variant="ghost" size="sm" className="group">
                          Read
                          <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              
              {/* Load More */}
              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  Load More Posts
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;