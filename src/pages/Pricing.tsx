import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { useAuth } from "@/hooks/useAuth";
import { usePayment } from "@/hooks/usePayment";
import { useToast } from "@/hooks/use-toast";
import {
  Check,
  Star,
  ArrowRight,
  Zap,
  Crown,
  Sparkles,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

const Pricing = () => {
  const { user } = useAuth();
  const { hasPaidAccess, loading, createPaymentSession, checkPaymentStatus } = usePayment();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      toast({
        title: "Payment Successful! 🎉",
        description: "Welcome to Scalable Pro! Your account has been upgraded.",
      });
      // Refresh payment status
      setTimeout(checkPaymentStatus, 2000);
    } else if (searchParams.get('canceled') === 'true') {
      toast({
        title: "Payment Canceled",
        description: "Your payment was canceled. You can try again anytime.",
        variant: "destructive",
      });
    }
  }, [searchParams]);

  const handleUpgrade = async () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please sign in to upgrade your account.",
        variant: "destructive",
      });
      return;
    }

    if (hasPaidAccess) {
      toast({
        title: "Already Upgraded!",
        description: "You already have Pro access. Enjoy the premium features!",
      });
      return;
    }

    setIsProcessing(true);
    try {
      await createPaymentSession();
    } catch (error) {
      toast({
        title: "Payment Error",
        description: "Failed to create payment session. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const freeFeatures = [
    "Basic business research",
    "3 SEO keyword searches per month",
    "Community access",
    "Basic analytics dashboard",
  ];

  const proFeatures = [
    "Unlimited business research",
    "Unlimited SEO keyword searches",
    "Advanced competitor analysis",
    "Priority community support",
    "Advanced analytics & insights",
    "Export data to CSV/PDF",
    "Email support",
    "Early access to new features",
  ];

  return (
    <div className="min-h-screen bg-background grid-bg">
      <Navigation />
      
      <section className="pt-20 pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-8 border border-primary/20">
              <Sparkles className="w-4 h-4 mr-2" />
              Simple, transparent pricing
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Choose Your Plan
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Start free and upgrade when you're ready to scale. No contracts, no hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <Card className="p-8 relative">
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <div className="text-4xl font-bold mb-2">$0</div>
                <p className="text-muted-foreground">Forever free</p>
              </div>

              <ul className="space-y-4 mb-8">
                {freeFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to="/auth">
                <Button variant="outline" className="w-full" size="lg">
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </Card>

            {/* Pro Plan */}
            <Card className={`p-8 relative border-2 ${hasPaidAccess ? 'border-primary' : 'border-primary/20'}`}>
              {!hasPaidAccess && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}
              
              {hasPaidAccess && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-white">
                  <Crown className="w-4 h-4 mr-1" />
                  Current Plan
                </Badge>
              )}

              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  <Crown className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="text-4xl font-bold mb-2">$12.99</div>
                <p className="text-muted-foreground">One-time payment</p>
              </div>

              <ul className="space-y-4 mb-8">
                {proFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className="w-full" 
                size="lg" 
                onClick={handleUpgrade}
                disabled={isProcessing || loading || hasPaidAccess}
              >
                {loading ? (
                  "Checking status..."
                ) : hasPaidAccess ? (
                  <>
                    <Crown className="w-4 h-4 mr-2" />
                    You have Pro access!
                  </>
                ) : isProcessing ? (
                  "Processing..."
                ) : user ? (
                  <>
                    Upgrade to Pro
                    <Star className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  "Sign in to upgrade"
                )}
              </Button>
            </Card>
          </div>

          {/* FAQ Section */}
          <div className="mt-20 text-center">
            <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
              <div>
                <h3 className="font-semibold mb-2">Can I upgrade later?</h3>
                <p className="text-muted-foreground">Yes! You can upgrade to Pro at any time. Your Pro access is permanent once purchased.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
                <p className="text-muted-foreground">We accept all major credit cards, debit cards, and PayPal through our secure Stripe checkout.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Is there a refund policy?</h3>
                <p className="text-muted-foreground">Yes, we offer a 30-day money-back guarantee if you're not satisfied with your purchase.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Do I need a credit card for the free plan?</h3>
                <p className="text-muted-foreground">No! The free plan is completely free with no credit card required.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;