import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useBusinesses } from "@/hooks/useBusinesses";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Loader2, Target, Building, TrendingUp, Users, Building2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function BusinessResearch() {
  const { user } = useAuth();
  const { selectedBusiness } = useBusinesses();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [researchType, setResearchType] = useState("competitor_analysis");
  const [results, setResults] = useState(null);

  const handleResearch = async () => {
    if (!query.trim()) {
      toast({
        title: "Query required",
        description: "Please enter a research query",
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
      const { data, error } = await supabase.functions.invoke('ai-research', {
        body: {
          query: query.trim(),
          researchType,
          businessId: selectedBusiness.id,
          businessName: selectedBusiness.name,
          businessIndustry: selectedBusiness.industry
        }
      });

      if (error) throw error;

      if (data && data.insights) {
        setResults(data);
        
        // Save research session to database
        await supabase.from('research_sessions').insert({
          user_id: user.id,
          business_id: selectedBusiness.id,
          title: query.trim(),
          query: query.trim(),
          research_type: researchType,
          results: data,
          insights_count: data.insights?.length || 0
        });

        toast({
          title: "Research Complete",
          description: `Generated ${data.insights?.length || 0} insights for "${query}"`,
        });
      } else {
        throw new Error(data?.error || 'Research failed');
      }
    } catch (error) {
      console.error('Research error:', error);
      toast({
        title: "Research Failed",
        description: error.message || "Failed to complete research",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderResults = () => {
    if (!results) return null;

    if (results.insights && Array.isArray(results.insights)) {
      return (
        <div className="space-y-4">
          {results.insights.map((insight, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{insight.title || `Insight ${index + 1}`}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{insight.content || insight}</p>
                {insight.actionItems && Array.isArray(insight.actionItems) && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Action Items:</h4>
                    <ul className="space-y-1">
                      {insight.actionItems.map((item, idx) => (
                        <li key={idx} className="text-sm border-l-2 border-primary pl-3">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      );
    }

    return (
      <Card>
        <CardHeader>
          <CardTitle>Research Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="whitespace-pre-wrap text-sm">{JSON.stringify(results, null, 2)}</div>
        </CardContent>
      </Card>
    );
  };

  if (!selectedBusiness) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <Building2 className="w-16 h-16 text-muted-foreground mx-auto" />
          <div>
            <h2 className="text-lg font-semibold">No Business Selected</h2>
            <p className="text-muted-foreground">Please select a business from the sidebar to start research.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center space-x-2">
        <Search className="w-6 h-6" />
        <h1 className="text-2xl font-bold">AI Business Research</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5" />
              <span>Research Configuration</span>
            </CardTitle>
            <CardDescription>
              Configure your AI-powered business research
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="research-type">Research Type</Label>
              <Select value={researchType} onValueChange={setResearchType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select research type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="competitor_analysis">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>Competitor Analysis</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="market_research">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>Market Research</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="industry_trends">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>Industry Trends</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="swot_analysis">
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4" />
                      <span>SWOT Analysis</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="query">Research Query</Label>
              <Input
                id="query"
                placeholder="e.g., 'Top competitors in digital marketing space'"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <Button 
              onClick={handleResearch} 
              disabled={isLoading || !query.trim()}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Researching...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Start Research
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Research Templates</CardTitle>
            <CardDescription>Click to use these proven research queries</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { 
                type: "competitor_analysis", 
                query: "Who are the top 5 competitors in [your industry]?",
                description: "Identify main competitors"
              },
              { 
                type: "market_research", 
                query: "What are the latest trends in [your industry] for 2024?",
                description: "Discover industry trends"
              },
              { 
                type: "swot_analysis", 
                query: "SWOT analysis for [your business type] in current market",
                description: "Strengths, weaknesses, opportunities, threats"
              },
              { 
                type: "industry_trends", 
                query: "Emerging technologies affecting [your industry]",
                description: "Technology impact analysis"
              }
            ].map((template, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="w-full justify-start text-left h-auto p-3"
                onClick={() => {
                  setResearchType(template.type);
                  setQuery(template.query);
                }}
              >
                <div>
                  <div className="font-medium">{template.query}</div>
                  <div className="text-xs text-muted-foreground">
                    {template.type.replace('_', ' ')} • {template.description}
                  </div>
                </div>
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      {results && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Research Results</h2>
          {renderResults()}
        </div>
      )}
    </div>
  );
}