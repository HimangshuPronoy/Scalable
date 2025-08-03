import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useBusinesses } from "@/hooks/useBusinesses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const QuickBusinessSetup = () => {
  const { user } = useAuth();
  const { businesses, createBusiness, loading } = useBusinesses();
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);
  const [businessData, setBusinessData] = useState({
    name: "",
    industry: "",
  });

  const handleCreateBusiness = async () => {
    if (!businessData.name.trim() || !businessData.industry) {
      toast({
        title: "Missing Information",
        description: "Please provide business name and industry",
        variant: "destructive",
      });
      return;
    }

    setIsCreating(true);
    try {
      await createBusiness(businessData);
      setBusinessData({ name: "", industry: "" });
      toast({
        title: "Business Created",
        description: "Your business has been created successfully",
      });
    } catch (error) {
      toast({
        title: "Creation Failed",
        description: "Failed to create business. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsCreating(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <div className="animate-pulse">Loading businesses...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (businesses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            Welcome! Let's set up your first business
          </CardTitle>
          <CardDescription>
            Create your business profile to access all features
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="business-name">Business Name</Label>
            <Input
              id="business-name"
              placeholder="Enter your business name"
              value={businessData.name}
              onChange={(e) => setBusinessData({ ...businessData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="industry">Industry</Label>
            <Select
              value={businessData.industry}
              onValueChange={(value) => setBusinessData({ ...businessData, industry: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select your industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="technology">Technology</SelectItem>
                <SelectItem value="healthcare">Healthcare</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="retail">Retail</SelectItem>
                <SelectItem value="education">Education</SelectItem>
                <SelectItem value="manufacturing">Manufacturing</SelectItem>
                <SelectItem value="consulting">Consulting</SelectItem>
                <SelectItem value="real-estate">Real Estate</SelectItem>
                <SelectItem value="food-beverage">Food & Beverage</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={handleCreateBusiness}
            disabled={isCreating}
            className="w-full"
          >
            {isCreating ? (
              <>Creating...</>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-2" />
                Create Business
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          Your Businesses ({businesses.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {businesses.map((business) => (
            <div
              key={business.id}
              className="p-3 border rounded-lg flex items-center justify-between"
            >
              <div>
                <p className="font-medium">{business.name}</p>
                <p className="text-sm text-muted-foreground">{business.industry}</p>
              </div>
              {business.is_primary && (
                <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                  Primary
                </span>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};