import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, Users, DollarSign, ArrowUpRight } from "lucide-react";

const DashboardPreview = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("dashboard-preview");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <div id="dashboard-preview" className="w-full max-w-6xl mx-auto">
      <div 
        className={`relative transform transition-all duration-1000 ${
          isVisible ? "preview-enter" : "opacity-0 translate-y-20"
        }`}
      >
        {/* Dashboard Container with Halo Effect */}
        <div className="relative bg-card border border-border rounded-xl p-6 shadow-2xl halo-effect hover:shadow-[0_0_50px_rgba(255,255,255,0.1)] transition-all duration-500">
          {/* Dashboard Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">Business Dashboard</h3>
              <p className="text-sm text-muted-foreground">TechStartup Co Overview</p>
            </div>
            <Button variant="elegant" size="sm">
              View Full Dashboard
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-secondary/50 border-secondary hover:bg-secondary/70 transition-colors">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-primary/10 rounded-md">
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Growth</p>
                  <p className="text-lg font-semibold">+24%</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-secondary/50 border-secondary hover:bg-secondary/70 transition-colors">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-primary/10 rounded-md">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Users</p>
                  <p className="text-lg font-semibold">1,429</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-secondary/50 border-secondary hover:bg-secondary/70 transition-colors">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-primary/10 rounded-md">
                  <DollarSign className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Revenue</p>
                  <p className="text-lg font-semibold">$12.4k</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-secondary/50 border-secondary hover:bg-secondary/70 transition-colors">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-primary/10 rounded-md">
                  <BarChart3 className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Conversion</p>
                  <p className="text-lg font-semibold">3.2%</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Chart Area Simulation */}
          <Card className="p-6 bg-secondary/30 border-secondary">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-medium">Revenue Analytics</h4>
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <div className="w-3 h-3 bg-primary/50 rounded-full"></div>
                <div className="w-3 h-3 bg-primary/25 rounded-full"></div>
              </div>
            </div>
            
            {/* Simulated Chart */}
            <div className="h-32 flex items-end space-x-2">
              {[40, 65, 45, 80, 55, 70, 85, 60, 75, 90, 85, 95].map((height, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-t from-primary/60 to-primary/20 rounded-t flex-1 transition-all duration-500 hover:from-primary/80 hover:to-primary/40"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </Card>

          {/* Recent Activity */}
          <div className="mt-6">
            <h4 className="text-sm font-medium mb-3">Recent Research</h4>
            <div className="space-y-2">
              {[
                "Competitor analysis for 'project management software'",
                "SEO keywords generated for landing page",
                "Market research: SaaS pricing strategies"
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-md bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <span className="text-xs text-muted-foreground">{activity}</span>
                  <span className="text-xs text-primary">2h ago</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Labels */}
        <div className="absolute -right-4 top-8 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium animate-pulse">
          Live Data
        </div>
        <div className="absolute -left-4 bottom-8 bg-card border border-border px-3 py-1 rounded-full text-xs font-medium">
          AI Powered
        </div>
      </div>
    </div>
  );
};

export default DashboardPreview;