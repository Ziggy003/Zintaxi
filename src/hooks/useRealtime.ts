import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export interface IncomingPayment {
  id: string;
  amount_kwanza: number;
  payment_method: string;
  completed_at: string;
}

export function useDriverRealtime(driverId: string | null) {
  const [lastPayment, setLastPayment] = useState<IncomingPayment | null>(null);
  const [todayTotal, setTodayTotal] = useState<number>(0);
  const [todayTrips, setTodayTrips] = useState<number>(0);

  // Carrega totais do dia
  useEffect(() => {
    if (!driverId) return;
    const today = new Date().toISOString().split('T')[0];
    
    const fetchStats = async () => {
      const { data, error } = await supabase
        .from('transactions')
        .select('amount_kwanza')
        .eq('driver_id', driverId)
        .eq('status', 'completed')
        .gte('created_at', `${today}T00:00:00`);

      if (error) {
        console.error('Error fetching today stats:', error);
        return;
      }

      if (data) {
        setTodayTotal(data.reduce((sum, t) => sum + Number(t.amount_kwanza), 0));
        setTodayTrips(data.length);
      }
    };

    fetchStats();
  }, [driverId]);

  // Subscrição Realtime — recebe quando chega novo pagamento
  useEffect(() => {
    if (!driverId) return;
    
    // Explicitly casting to any because of some type issues with realtime payload frequently encountered
    const channel = supabase
      .channel(`driver_payments_${driverId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE', // We look for updates where status goes from pending to completed
          schema: 'public',
          table: 'transactions',
          filter: `driver_id=eq.${driverId}`,
        },
        (payload: any) => {
          const tx = payload.new;
          if (tx.status === 'completed' && payload.old.status !== 'completed') {
            setLastPayment(tx);
            setTodayTotal(prev => prev + Number(tx.amount_kwanza));
            setTodayTrips(prev => prev + 1);
          }
        }
      )
      .subscribe();

    return () => { 
      supabase.removeChannel(channel); 
    };
  }, [driverId]);

  return { lastPayment, todayTotal, todayTrips };
}
