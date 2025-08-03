import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Mail, Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('newsletter_subscriptions')
        .insert([
          {
            email: email.toLowerCase(),
            source: 'landing_page'
          }
        ]);

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          toast({
            title: "Already subscribed! 📧",
            description: "This email is already on our list. Check your inbox for our latest updates.",
          });
        } else {
          throw error;
        }
      } else {
        setIsSubscribed(true);
        toast({
          title: "Welcome to Scalable! 🚀",
          description: "You'll receive exclusive scaling tips and early access to new features.",
        });
      }
      setEmail("");
    } catch (error: any) {
      toast({
        title: "Subscription failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <Card className="relative p-8 bg-card/50 border-border backdrop-blur-sm overflow-hidden halo-effect">
          {/* Background Pattern */}
          <div className="absolute inset-0 grid-bg opacity-20"></div>
          
          <div className="relative z-10 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Mail className="w-8 h-8 text-primary" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold mb-3">
              Get Free Scaling Insights
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join 10,000+ entrepreneurs getting weekly actionable tips to scale their businesses. 
              No fluff, just proven strategies that work.
            </p>

            {!isSubscribed ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-background/50 border-border"
                  required
                />
                <Button type="submit" variant="hero" className="group" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                  )}
                  {isLoading ? "Subscribing..." : "Subscribe Free"}
                </Button>
              </form>
            ) : (
              <div className="max-w-md mx-auto">
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                  <p className="text-primary font-medium">✅ You're all set!</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Check your email for a welcome message with exclusive scaling resources.
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-center space-x-6 mt-8 text-sm text-muted-foreground">
              <div className="flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                Free forever
              </div>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                No spam, ever
              </div>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                Unsubscribe anytime
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Newsletter;