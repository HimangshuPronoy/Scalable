import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface Business {
  id: string;
  name: string;
  industry: string;
  description?: string;
  logo_url?: string;
  website_url?: string;
  is_primary: boolean;
  created_at: string;
}

export const useBusinesses = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchBusinesses = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .eq('user_id', user.id)
        .order('is_primary', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;

      setBusinesses(data || []);
      
      // Set primary business as selected, or first business if no primary
      const primaryBusiness = data?.find(b => b.is_primary) || data?.[0];
      if (primaryBusiness && !selectedBusiness) {
        setSelectedBusiness(primaryBusiness);
      }
    } catch (error) {
      console.error('Error fetching businesses:', error);
      toast({
        title: "Error",
        description: "Failed to load businesses",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const createBusiness = async (businessData: {
    name: string;
    industry: string;
    description?: string;
    website_url?: string;
  }) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('businesses')
        .insert({
          ...businessData,
          user_id: user.id,
          is_primary: businesses.length === 0, // First business is primary
        })
        .select()
        .single();

      if (error) throw error;

      const newBusiness = data as Business;
      setBusinesses(prev => [newBusiness, ...prev]);
      
      if (businesses.length === 0) {
        setSelectedBusiness(newBusiness);
      }

      toast({
        title: "Success",
        description: "Business created successfully",
      });

      return newBusiness;
    } catch (error: any) {
      console.error('Error creating business:', error);
      if (error.message?.includes('maximum of 2 businesses')) {
        toast({
          title: "Limit Reached",
          description: "You can have a maximum of 2 businesses",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to create business",
          variant: "destructive",
        });
      }
      throw error;
    }
  };

  const updateBusiness = async (id: string, updates: Partial<Business>) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('businesses')
        .update(updates)
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;

      const updatedBusiness = data as Business;
      setBusinesses(prev => 
        prev.map(b => b.id === id ? updatedBusiness : b)
      );

      if (selectedBusiness?.id === id) {
        setSelectedBusiness(updatedBusiness);
      }

      toast({
        title: "Success",
        description: "Business updated successfully",
      });

      return updatedBusiness;
    } catch (error) {
      console.error('Error updating business:', error);
      toast({
        title: "Error",
        description: "Failed to update business",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteBusiness = async (id: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('businesses')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

      setBusinesses(prev => prev.filter(b => b.id !== id));
      
      if (selectedBusiness?.id === id) {
        const remainingBusinesses = businesses.filter(b => b.id !== id);
        setSelectedBusiness(remainingBusinesses[0] || null);
      }

      toast({
        title: "Success",
        description: "Business deleted successfully",
      });
    } catch (error) {
      console.error('Error deleting business:', error);
      toast({
        title: "Error",
        description: "Failed to delete business",
        variant: "destructive",
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, [user]);

  return {
    businesses,
    selectedBusiness,
    setSelectedBusiness,
    loading,
    createBusiness,
    updateBusiness,
    deleteBusiness,
    refetch: fetchBusinesses,
  };
};