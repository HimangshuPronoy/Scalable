import { NavLink, useLocation } from "react-router-dom";
import {
  BarChart3,
  Search,
  Settings,
  Building2,
  TrendingUp,
  Users,
  MessageSquare,
  FileText,
  ChevronDown,
  StickyNote,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useBusinesses } from "@/hooks/useBusinesses";
import { AddBusinessDialog } from "@/components/AddBusinessDialog";

const mainItems = [
  { title: "Dashboard", url: "/dashboard", icon: BarChart3 },
  { title: "Business Research", url: "/dashboard/research", icon: Search },
  { title: "SEO Tools", url: "/dashboard/seo", icon: TrendingUp },
  { title: "Manage Notes", url: "/dashboard/notes", icon: StickyNote },
  { title: "Resources", url: "/dashboard/resources", icon: FileText },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const { businesses, selectedBusiness, setSelectedBusiness, loading } = useBusinesses();
  const collapsed = state === "collapsed";

  const isActive = (path: string) => currentPath === path;
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive 
      ? "bg-accent text-accent-foreground font-medium border-r-2 border-primary" 
      : "hover:bg-accent/50 text-muted-foreground hover:text-foreground";

  return (
    <Sidebar collapsible="icon">
      <SidebarTrigger className="m-2 self-end" />

      <SidebarContent className="gap-0">
        {/* Business Selector */}
        {!collapsed && !loading && (
          <div className="p-4 border-b border-border">
            {businesses.length > 0 ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between text-left">
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-4 h-4" />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{selectedBusiness?.name || 'Select Business'}</span>
                        <span className="text-xs text-muted-foreground">{selectedBusiness?.industry}</span>
                      </div>
                    </div>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  {businesses.map((business) => (
                    <DropdownMenuItem
                      key={business.id}
                      onClick={() => setSelectedBusiness(business)}
                      className="flex flex-col items-start"
                    >
                      <span className="font-medium">{business.name}</span>
                      <span className="text-xs text-muted-foreground">{business.industry}</span>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuItem asChild>
                    <AddBusinessDialog>
                      <div className="w-full border-t mt-1 pt-2 cursor-pointer">
                        Add Business ({businesses.length}/2)
                      </div>
                    </AddBusinessDialog>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <AddBusinessDialog>
                <Button variant="outline" className="w-full">
                  <Building2 className="w-4 h-4 mr-2" />
                  Add Your First Business
                </Button>
              </AddBusinessDialog>
            )}
          </div>
        )}

        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls}>
                      <item.icon className="w-4 h-4" />
                      {!collapsed && <span className="text-sm">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Quick Actions */}
        {!collapsed && (
          <SidebarGroup>
            <SidebarGroupLabel>Quick Actions</SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="space-y-2 px-2">
                <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                  <NavLink to="/dashboard/research">
                    <Search className="w-4 h-4 mr-2" />
                    Research Competitor
                  </NavLink>
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                  <NavLink to="/dashboard/seo">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Generate SEO Ideas
                  </NavLink>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => window.open('https://discord.gg/abAZkFMDpU', '_blank')}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Join Discord
                </Button>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Settings */}
        <div className="mt-auto p-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <NavLink to="/dashboard/settings" className={getNavCls}>
                  <Settings className="w-4 h-4" />
                  {!collapsed && <span className="text-sm">Settings</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}