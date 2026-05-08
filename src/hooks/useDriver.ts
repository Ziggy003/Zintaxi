import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export interface Driver {
  id: string;
  full_name: string;
  phone: string;
  plate: string;
  qr_code_id: string;
  rating: number;
  total_trips: number;
}

export function useDriver() {
  const [driver, setDriver] = useState<Driver | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDriver = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setDriver(null);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('drivers')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        console.error('Error fetching driver profile:', error);
      } else {
        setDriver(data);
      }
      setLoading(false);
    };

    fetchDriver();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      fetchDriver();
    });

    return () => subscription.unsubscribe();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return { driver, loading, logout };
}
