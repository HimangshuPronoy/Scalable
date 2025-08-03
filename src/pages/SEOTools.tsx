import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useBusinesses } from "@/hooks/useBusinesses";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { TrendingUp, Loader2, FileText, Target, Lightbulb, Building2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SEOTools() {
  const { user } = useAuth();
  const { selectedBusiness } = useBusinesses();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [topic, setTopic] = useState("");
  const [contentType, setContentType] = useState("blog_post");
  const [targetAudience, setTargetAudience] = useState("");
  const [keywords, setKeywords] = useState("");
  const [results, setResults] = useState(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast({
        title: "Topic required",
        description: "Please enter a topic for SEO content generation",
        variant: "destructive",
      });
      return;
    }

    if (!selectedBusiness) {
      toast({
        title: "Business required",
        description: "Please select a business first",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-seo-generator', {
        body: {
          topic: topic.trim(),
          contentType,
          targetAudience: targetAudience.trim(),
          keywords: keywords.trim(),
          businessId: selectedBusiness.id,
          businessName: selectedBusiness.name,
          businessIndustry: selectedBusiness.industry
        }
      });

      if (error) throw error;

      if (data && data.content) {
        setResults(data);
        toast({
          title: "SEO Content Generated",
          description: `Generated comprehensive SEO content for "${topic}"`,
        });
      } else {
        throw new Error(data?.error || 'SEO generation failed');
      }
    } catch (error) {
      console.error('SEO generation error:', error);
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate SEO content",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderResults = () => {
    if (!results) return null;

    if (typeof results === 'object' && results.content) {
      return (
        <Card>
          <CardHeader>
            <CardTitle>SEO Content Strategy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="whitespace-pre-wrap text-sm">{results.content}</div>
          </CardContent>
        </Card>
      );
    }

    return (
      <div className="space-y-4">
        {Object.entries(results).map(([key, value]) => (
          <Card key={key}>
            <CardHeader>
              <CardTitle className="text-lg capitalize">{key.replace(/[_-]/g, ' ')}</CardTitle>
            </CardHeader>
            <CardContent>
              {Array.isArray(value) ? (
                <ul className="space-y-2">
                  {value.map((item, index) => (
                    <li key={index} className="text-sm border-l-2 border-primary pl-3">
                      {typeof item === 'object' ? JSON.stringify(item, null, 2) : String(item)}
                    </li>
                  ))}
                </ul>
              ) : typeof value === 'object' ? (
                <pre className="text-sm whitespace-pre-wrap bg-muted p-3 rounded">{JSON.stringify(value, null, 2)}</pre>
              ) : (
                <p className="text-sm">{String(value)}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  if (!selectedBusiness) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <Building2 className="w-16 h-16 text-muted-foreground mx-auto" />
          <div>
            <h2 className="text-lg font-semibold">No Business Selected</h2>
            <p className="text-muted-foreground">Please select a business from the sidebar to start SEO content generation.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center space-x-2">
        <TrendingUp className="w-6 h-6" />
        <h1 className="text-2xl font-bold">AI SEO Content Generator</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5" />
              <span>Content Configuration</span>
            </CardTitle>
            <CardDescription>
              Configure your AI-powered SEO content generation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="content-type">Content Type</Label>
              <Select value={contentType} onValueChange={setContentType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select content type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="blog_post">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4" />
                      <span>Blog Post</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="landing_page">
                    <div className="flex items-center space-x-2">
                      <Target className="w-4 h-4" />
                      <span>Landing Page</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="product_page">
                    <div className="flex items-center space-x-2">
                      <Lightbulb className="w-4 h-4" />
                      <span>Product Page</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="service_page">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>Service Page</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="topic">Main Topic</Label>
              <Input
                id="topic"
                placeholder="e.g., 'Digital Marketing for Small Business'"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="target-audience">Target Audience</Label>
              <Input
                id="target-audience"
                placeholder="e.g., 'Small business owners aged 25-45'"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="keywords">Focus Keywords (comma-separated)</Label>
              <Textarea
                id="keywords"
                placeholder="e.g., 'digital marketing, small business, online presence'"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                rows={2}
              />
            </div>

            <Button 
              onClick={handleGenerate} 
              disabled={isLoading || !topic.trim()}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Generate SEO Content
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SEO Content Templates</CardTitle>
            <CardDescription>Click to use these proven SEO content strategies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { 
                type: "blog_post", 
                topic: "How to Choose the Best [Your Product/Service]",
                audience: "First-time buyers",
                keywords: "best, guide, comparison, review"
              },
              { 
                type: "landing_page", 
                topic: "[Your Service] for [Target Market]",
                audience: "Business decision makers",
                keywords: "service, solution, professional, expert"
              },
              { 
                type: "blog_post", 
                topic: "Top 10 [Industry] Trends in 2024",
                audience: "Industry professionals",
                keywords: "trends, 2024, industry, latest, new"
              },
              { 
                type: "service_page", 
                topic: "Professional [Your Service] Services",
                audience: "Local customers",
                keywords: "professional, local, service, near me"
              }
            ].map((template, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="w-full justify-start text-left h-auto p-3"
                onClick={() => {
                  setContentType(template.type);
                  setTopic(template.topic);
                  setTargetAudience(template.audience);
                  setKeywords(template.keywords);
                }}
              >
                <div>
                  <div className="font-medium">{template.topic}</div>
                  <div className="text-xs text-muted-foreground">
                    {template.type.replace('_', ' ')} • {template.audience}
                  </div>
                </div>
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      {results && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Generated SEO Content</h2>
          {renderResults()}
        </div>
      )}
    </div>
  );
}