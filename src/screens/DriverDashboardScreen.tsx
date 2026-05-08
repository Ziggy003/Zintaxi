import { useDriver } from '../hooks/useDriver';
import { useDriverRealtime } from '../hooks/useRealtime';
import { QRDisplay } from '../components/QRDisplay';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Car, LogOut, User, Bell, ChevronRight, History } from 'lucide-react';
import { notify } from '../lib/notifications';
import { useEffect } from 'react';

interface Props {
  onLogout: () => void;
}

export function DriverDashboardScreen({ onLogout }: Props) {
  const { driver, loading, logout } = useDriver();
  const { lastPayment, todayTotal, todayTrips } = useDriverRealtime(driver?.id || null);

  useEffect(() => {
    if (lastPayment) {
      notify.payment(lastPayment.amount_kwanza);
      // Play a small sound or vibration if possible
      if (window.navigator.vibrate) window.navigator.vibrate([200, 100, 200]);
    }
  }, [lastPayment]);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-[#0A0A0A]">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!driver) return null;

  return (
    <div className="flex flex-col h-full bg-[#0A0A0A]">
      <header className="p-6 bg-[#141414] border-b border-[#2A2A2A] flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center border border-amber-500/20">
            <User size={20} className="text-amber-500" />
          </div>
          <div>
            <p className="text-xs text-neutral-500 font-medium">Bom dia,</p>
            <p className="text-sm font-bold text-white leading-tight">{driver.full_name}</p>
          </div>
        </div>
        <button onClick={logout} className="p-2 text-neutral-500 hover:text-red-400">
          <LogOut size={20} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-20">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#141414] p-5 rounded-3xl border border-[#2A2A2A] relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-2 opacity-5">
               <TrendingUp size={48} />
             </div>
             <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold mb-1">HOJE TOTAL</p>
             <p className="mono text-2xl font-bold text-amber-500">{todayTotal.toLocaleString()} Kz</p>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-[#141414] p-5 rounded-3xl border border-[#2A2A2A] relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-2 opacity-5">
               <Car size={48} />
             </div>
             <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold mb-1">VIAGENS</p>
             <p className="mono text-2xl font-bold text-white">{todayTrips}</p>
          </motion.div>
        </div>

        {/* QR Section */}
        <div className="flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-6">
            <h3 className="bebas text-2xl tracking-wider text-neutral-100 flex items-center gap-2">
               O TEU QR CODE
            </h3>
            <span className="text-[10px] bg-green-500/10 text-green-500 px-3 py-1 rounded-full border border-green-500/20 font-bold">ACTIVO</span>
          </div>
          
          <QRDisplay 
            payload={`zintaxi://pay?v=1&qr=${driver.qr_code_id}&d=${encodeURIComponent(driver.full_name)}&p=${driver.plate}`} 
            driverName={driver.full_name} 
          />
          
          <div className="mt-8 bg-[#1C1C1C] w-full rounded-2xl p-4 flex items-center justify-between border border-[#2A2A2A]">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 bg-neutral-800 rounded-lg flex items-center justify-center">
                 <Car size={16} className="text-neutral-400" />
               </div>
               <div>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Matrícula</p>
                  <p className="text-sm font-bold text-neutral-200">{driver.plate}</p>
               </div>
             </div>
             <div className="flex items-center gap-1 text-amber-500">
               <span className="mono font-bold text-lg">{driver.rating}</span>
               <span className="text-xs">★</span>
             </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h4 className="text-[10px] text-neutral-600 uppercase tracking-widest font-bold">HISTÓRICO RECENTE</h4>
          <button className="w-full flex items-center justify-between p-4 bg-[#141414] rounded-2xl border border-[#2A2A2A] text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-neutral-800 rounded-xl flex items-center justify-center">
                <History size={20} className="text-neutral-400" />
              </div>
              <span className="font-bold text-sm text-neutral-200">Ver todas as transações</span>
            </div>
            <ChevronRight size={16} className="text-neutral-600" />
          </button>
        </div>
      </div>

      <div className="p-6 fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent pointer-events-none">
        <div className="pointer-events-auto flex justify-center">
          <div className="bg-[#1C1C1C] px-6 py-2 rounded-full border border-[#2A2A2A] shadow-2xl flex items-center gap-6">
            <button className="p-2 text-amber-500"><TrendingUp size={24} /></button>
            <button className="p-2 text-neutral-500"><Bell size={24} /></button>
            <button className="p-2 text-neutral-500"><User size={24} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
