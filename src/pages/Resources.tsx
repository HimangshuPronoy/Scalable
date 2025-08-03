import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useBusinesses } from "@/hooks/useBusinesses";
import {
  Search,
  BookOpen,
  ExternalLink,
  Star,
  Clock,
  Lightbulb,
  Loader2,
  FileText,
  Globe,
  Video,
  User,
  Building2,
} from "lucide-react";

interface Resource {
  title: string;
  description: string;
  url: string;
  type: "article" | "tool" | "course" | "video" | "book";
  difficulty: "beginner" | "intermediate" | "advanced";
  rating: number;
  source: string;
}

export default function Resources() {
  const { toast } = useToast();
  const { selectedBusiness } = useBusinesses();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [resources, setResources] = useState<Resource[]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  const handleSearch = async () => {
    if (!query.trim()) {
      toast({
        title: "Error",
        description: "Please enter a search query",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('ai-resource-finder', {
        body: {
          query: query.trim(),
          business_type: selectedBusiness?.industry || 'general business',
          business_name: selectedBusiness?.name || 'business'
        }
      });

      if (error) throw error;

      setResources(data.resources || []);
      setSearchHistory(prev => [query, ...prev.filter(q => q !== query)].slice(0, 5));
      
      toast({
        title: "Success",
        description: `Found ${data.resources?.length || 0} relevant resources`,
      });
    } catch (error) {
      console.error('Error finding resources:', error);
      toast({
        title: "Error",
        description: "Failed to find resources. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "article": return FileText;
      case "tool": return Lightbulb;
      case "course": return BookOpen;
      case "video": return Video;
      case "book": return BookOpen;
      default: return Globe;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-100 text-green-800";
      case "intermediate": return "bg-yellow-100 text-yellow-800";
      case "advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) 
            ? "fill-yellow-400 text-yellow-400" 
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AI Resource Finder</h1>
          <p className="text-muted-foreground mt-2">
            Discover curated resources, tools, and insights powered by Gemini 2.0
          </p>
        </div>
        {selectedBusiness && (
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Building2 className="w-4 h-4" />
            <span>For {selectedBusiness.name}</span>
          </div>
        )}
      </div>

      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="w-5 h-5" />
            <span>Find Resources</span>
          </CardTitle>
          <CardDescription>
            Search for business resources, tools, courses, and insights tailored to your needs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Input
              placeholder="e.g., 'marketing automation tools for SaaS' or 'startup funding guides'"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1"
            />
            <Button onClick={handleSearch} disabled={loading}>
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              Search
            </Button>
          </div>

          {/* Search History */}
          {searchHistory.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Recent searches:</p>
              <div className="flex flex-wrap gap-2">
                {searchHistory.map((historyQuery, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="cursor-pointer hover:bg-accent"
                    onClick={() => setQuery(historyQuery)}
                  >
                    <Clock className="w-3 h-3 mr-1" />
                    {historyQuery}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      {resources.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Found {resources.length} Resources</h2>
            <Badge variant="secondary">
              Powered by Gemini 2.0
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => {
              const TypeIcon = getTypeIcon(resource.type);
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        <TypeIcon className="w-5 h-5 text-primary" />
                        <Badge variant="outline" className="text-xs">
                          {resource.type}
                        </Badge>
                      </div>
                      <Badge className={`text-xs ${getDifficultyColor(resource.difficulty)}`}>
                        {resource.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                      {resource.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {resource.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        {renderStars(resource.rating)}
                        <span className="text-sm text-muted-foreground ml-1">
                          {resource.rating.toFixed(1)}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {resource.source}
                      </span>
                    </div>

                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      onClick={() => window.open(resource.url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Resource
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && resources.length === 0 && (
        <Card className="p-12">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Discover Resources</h3>
              <p className="text-muted-foreground">
                Search for business resources, tools, and insights tailored to your industry and needs.
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Try searching for:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "marketing automation tools",
                  "startup funding guides", 
                  "customer retention strategies",
                  "project management software"
                ].map((suggestion, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="cursor-pointer hover:bg-accent"
                    onClick={() => setQuery(suggestion)}
                  >
                    {suggestion}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}