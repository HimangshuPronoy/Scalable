import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { TrendingUp, Users, DollarSign, Target } from "lucide-react";

export interface KPIMetric {
  id: string;
  metric_type: string;
  value: number;
  period_start: string;
  period_end: string;
  notes?: string;
  business_id: string;
  created_at: string;
}

export interface MetricSummary {
  label: string;
  value: string;
  change: string;
  icon: any;
}

export const useMetrics = (businessId?: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [metrics, setMetrics] = useState<KPIMetric[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMetrics = async () => {
    if (!user || !businessId) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('kpi_metrics')
        .select('*')
        .eq('user_id', user.id)
        .eq('business_id', businessId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setMetrics(data || []);
    } catch (error) {
      console.error('Error fetching metrics:', error);
      toast({
        title: "Error",
        description: "Failed to load metrics",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const createMetric = async (metricData: {
    metric_type: string;
    value: number;
    period_start: string;
    period_end: string;
    notes?: string;
  }) => {
    if (!user || !businessId) return;

    try {
      const { data, error } = await supabase
        .from('kpi_metrics')
        .insert({
          ...metricData,
          user_id: user.id,
          business_id: businessId,
        })
        .select()
        .single();

      if (error) throw error;

      const newMetric = data as KPIMetric;
      setMetrics(prev => [newMetric, ...prev]);

      toast({
        title: "Success",
        description: "Metric added successfully",
      });

      return newMetric;
    } catch (error) {
      console.error('Error creating metric:', error);
      toast({
        title: "Error",
        description: "Failed to add metric",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateMetric = async (id: string, updates: Partial<KPIMetric>) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('kpi_metrics')
        .update(updates)
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;

      const updatedMetric = data as KPIMetric;
      setMetrics(prev => 
        prev.map(m => m.id === id ? updatedMetric : m)
      );

      toast({
        title: "Success",
        description: "Metric updated successfully",
      });

      return updatedMetric;
    } catch (error) {
      console.error('Error updating metric:', error);
      toast({
        title: "Error",
        description: "Failed to update metric",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteMetric = async (id: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('kpi_metrics')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

      setMetrics(prev => prev.filter(m => m.id !== id));

      toast({
        title: "Success",
        description: "Metric deleted successfully",
      });
    } catch (error) {
      console.error('Error deleting metric:', error);
      toast({
        title: "Error",
        description: "Failed to delete metric",
        variant: "destructive",
      });
      throw error;
    }
  };

  const getMetricSummary = (): MetricSummary[] => {
    const latestMetrics = getLatestMetricsByType();
    const previousMetrics = getPreviousMetricsByType();
    
    return [
      {
        label: "Monthly Growth",
        value: formatMetricValue(latestMetrics.growth || 0, '%'),
        change: calculateChange(latestMetrics.growth, previousMetrics.growth),
        icon: TrendingUp,
      },
      {
        label: "Active Users", 
        value: formatMetricValue(latestMetrics.users || 0),
        change: calculateChange(latestMetrics.users, previousMetrics.users),
        icon: Users,
      },
      {
        label: "Revenue",
        value: formatMetricValue(latestMetrics.revenue || 0, '$'),
        change: calculateChange(latestMetrics.revenue, previousMetrics.revenue),
        icon: DollarSign,
      },
      {
        label: "Conversion Rate",
        value: formatMetricValue(latestMetrics.conversion || 0, '%'),
        change: calculateChange(latestMetrics.conversion, previousMetrics.conversion),
        icon: Target,
      },
    ];
  };

  const getLatestMetricsByType = () => {
    const latest: Record<string, number> = {};
    
    ['growth', 'users', 'revenue', 'conversion'].forEach(type => {
      const typeMetrics = metrics.filter(m => m.metric_type === type);
      if (typeMetrics.length > 0) {
        latest[type] = typeMetrics[0].value;
      }
    });
    
    return latest;
  };

  const getPreviousMetricsByType = () => {
    const previous: Record<string, number> = {};
    
    ['growth', 'users', 'revenue', 'conversion'].forEach(type => {
      const typeMetrics = metrics.filter(m => m.metric_type === type);
      if (typeMetrics.length > 1) {
        previous[type] = typeMetrics[1].value;
      }
    });
    
    return previous;
  };

  const formatMetricValue = (value: number, prefix = '', suffix = '') => {
    if (prefix === '$') {
      return `$${(value / 1000).toFixed(1)}k`;
    }
    if (suffix === '%' || prefix === '%') {
      return `${value}%`;
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}k`;
    }
    return value.toString();
  };

  const calculateChange = (current?: number, previous?: number) => {
    if (!current || !previous) return '+0%';
    const change = ((current - previous) / previous) * 100;
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(1)}%`;
  };

  useEffect(() => {
    fetchMetrics();
  }, [user, businessId]);

  return {
    metrics,
    loading,
    createMetric,
    updateMetric,
    deleteMetric,
    refetch: fetchMetrics,
    getMetricSummary,
  };
};