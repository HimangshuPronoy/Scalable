import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export const usePayment = () => {
  const [hasPaidAccess, setHasPaidAccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const checkPaymentStatus = async () => {
    if (!user) {
      setHasPaidAccess(false);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke('verify-payment');
      if (error) throw error;
      setHasPaidAccess(data?.hasPaidAccess || false);
    } catch (error) {
      console.error('Error checking payment status:', error);
      setHasPaidAccess(false);
    } finally {
      setLoading(false);
    }
  };

  const createPaymentSession = async () => {
    if (!user) throw new Error("Must be logged in to purchase");

    const { data, error } = await supabase.functions.invoke('create-payment');
    if (error) throw error;
    
    if (data?.url) {
      window.open(data.url, '_blank');
    }
    
    return data;
  };

  useEffect(() => {
    checkPaymentStatus();
  }, [user]);

  return {
    hasPaidAccess,
    loading,
    checkPaymentStatus,
    createPaymentSession,
  };
};