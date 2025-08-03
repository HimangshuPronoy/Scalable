import { Routes, Route } from "react-router-dom";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import ProtectedRoute from "@/components/ProtectedRoute";
import BusinessResearch from "@/pages/BusinessResearch";
import SEOTools from "@/pages/SEOTools";
import Resources from "@/pages/Resources";
import Settings from "@/pages/Settings";
import Notes from "@/pages/Notes";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Search,
  Lightbulb,
  Target,
  MessageSquare,
  ArrowUpRight,
  Plus,
  Building2,
} from "lucide-react";
import { useBusinesses } from "@/hooks/useBusinesses";
import { useMetrics } from "@/hooks/useMetrics";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { MetricsForm } from "@/components/MetricsForm";
import { AddBusinessDialog } from "@/components/AddBusinessDialog";
import { QuickBusinessSetup } from "@/components/QuickBusinessSetup";

const DashboardHome = () => {
  const { user } = useAuth();
  const { businesses, selectedBusiness, loading: businessLoading } = useBusinesses();
  const { getMetricSummary, loading: metricsLoading } = useMetrics(selectedBusiness?.id);
  const [recentResearch, setRecentResearch] = useState<any[]>([]);
  const [researchLoading, setResearchLoading] = useState(true);

  // Fetch recent research sessions
  useEffect(() => {
    const fetchRecentResearch = async () => {
      if (!user || !selectedBusiness) {
        setResearchLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('research_sessions')
          .select('*')
          .eq('user_id', user.id)
          .eq('business_id', selectedBusiness.id)
          .order('created_at', { ascending: false })
          .limit(3);

        if (error) throw error;
        setRecentResearch(data || []);
      } catch (error) {
        console.error('Error fetching research:', error);
      } finally {
        setResearchLoading(false);
      }
    };

    fetchRecentResearch();
  }, [user, selectedBusiness]);

  const metrics = getMetricSummary();

  const quickActions = [
    { 
      title: "Analyze Competitor", 
      description: "Research competitor strategies", 
      icon: Search,
      path: "/dashboard/research"
    },
    { 
      title: "Generate SEO Ideas", 
      description: "Get keyword suggestions", 
      icon: Lightbulb,
      path: "/dashboard/seo"
    },
    { 
      title: "Add Metrics", 
      description: "Track business performance", 
      icon: BarChart3,
      action: "metrics"
    },
    { 
      title: "Join Community", 
      description: "Connect with entrepreneurs", 
      icon: MessageSquare,
      action: "discord"
    },
  ];

  if (businessLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (businesses.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] p-6">
        <div className="w-full max-w-md">
          <QuickBusinessSetup />
        </div>
      </div>
    );
  }

  const handleQuickAction = (action: any) => {
    if (action.action === "discord") {
      window.open('https://discord.gg/abAZkFMDpU', '_blank');
    }
    // Other actions handled by wrapping components
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="text-muted-foreground">
            Here's what's happening with {selectedBusiness?.name || 'your business'}
          </p>
        </div>
        <div className="flex space-x-2">
          {selectedBusiness && (
            <MetricsForm businessId={selectedBusiness.id}>
              <Button variant="outline" className="group">
                <Plus className="w-4 h-4 mr-2" />
                Add Metric
              </Button>
            </MetricsForm>
          )}
          <Button variant="hero" className="group">
            <Plus className="w-4 h-4 mr-2" />
            New Research
            <ArrowUpRight className="w-4 h-4 ml-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="p-6 halo-effect hover:bg-card/80 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-bold mt-1">{metric.value}</p>
                <p className="text-xs text-primary mt-1">{metric.change} from previous</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <metric.icon className="w-5 h-5 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Area */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Performance Overview</h3>
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <div className="w-3 h-3 bg-primary/50 rounded-full"></div>
              <div className="w-3 h-3 bg-primary/25 rounded-full"></div>
            </div>
          </div>
          
          {/* Chart placeholder - can be replaced with real chart later */}
          <div className="h-64 flex items-center justify-center bg-muted/20 rounded-lg border-2 border-dashed border-muted">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Chart visualization coming soon</p>
              <p className="text-sm text-muted-foreground">Add metrics to see performance trends</p>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {quickActions.map((action, index) => (
              action.action === "metrics" && selectedBusiness ? (
                <MetricsForm key={index} businessId={selectedBusiness.id}>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-auto p-4 halo-effect"
                  >
                    <action.icon className="w-5 h-5 mr-3" />
                    <div className="text-left">
                      <p className="font-medium">{action.title}</p>
                      <p className="text-xs text-muted-foreground">{action.description}</p>
                    </div>
                  </Button>
                </MetricsForm>
              ) : (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start h-auto p-4 halo-effect"
                  onClick={() => handleQuickAction(action)}
                >
                  <action.icon className="w-5 h-5 mr-3" />
                  <div className="text-left">
                    <p className="font-medium">{action.title}</p>
                    <p className="text-xs text-muted-foreground">{action.description}</p>
                  </div>
                </Button>
              )
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Research */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Recent Research</h3>
          <Button variant="ghost" size="sm">
            View All
            <ArrowUpRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        
        {researchLoading ? (
          <div className="flex items-center justify-center h-24">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          </div>
        ) : recentResearch.length > 0 ? (
          <div className="space-y-4">
            {recentResearch.map((research, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors halo-effect">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-primary/10 rounded-md">
                    <Search className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{research.title}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-xs text-primary font-medium capitalize">{research.research_type}</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(research.created_at).toLocaleDateString()}
                      </span>
                      <span className="text-xs text-muted-foreground">{research.insights_count} insights</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h4 className="text-lg font-medium mb-2">No research yet</h4>
            <p className="text-muted-foreground mb-4">Start your first AI research session to see results here</p>
            <Button variant="outline">
              <Search className="w-4 h-4 mr-2" />
              Start Research
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

const Dashboard = () => {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background grid-bg">
        <SidebarProvider>
          <div className="flex min-h-screen w-full">
            <AppSidebar />
            <SidebarInset>
              <Routes>
                <Route index element={<DashboardHome />} />
                <Route path="research" element={<BusinessResearch />} />
                <Route path="seo" element={<SEOTools />} />
                <Route path="notes" element={<Notes />} />
                <Route path="resources" element={<Resources />} />
                <Route path="settings" element={<Settings />} />
              </Routes>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </div>
    </ProtectedRoute>
  );
};

export default Dashboard;
