import { motion } from 'motion/react';
import { Car, QrCode, UserCircle, AlertTriangle } from 'lucide-react';
import { isConfigured } from '../lib/supabase';

interface Props {
  onSelectRole: (role: 'passenger' | 'driver') => void;
}

export function HomeScreen({ onSelectRole }: Props) {
  return (
    <div className="flex flex-col items-center justify-between h-full p-8 py-12">
      <div className="flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-amber-500 rounded-[24px] flex items-center justify-center shadow-[0_0_40px_rgba(245,166,35,0.3)] mb-6"
        >
          <Car size={56} strokeWidth={2.5} className="text-black" />
        </motion.div>
        <h1 className="bebas text-6xl text-white tracking-widest leading-none">ZINTAXI</h1>
        <p className="text-amber-500 font-mono text-[10px] tracking-[0.3em] uppercase mt-2">Pagamento Digital em Angola</p>
      </div>

      <div className="w-full space-y-4">
        {!isConfigured && (
          <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-start gap-3">
            <AlertTriangle className="text-amber-500 shrink-0" size={20} />
            <div className="text-[10px] text-amber-500/80 uppercase font-bold tracking-wider leading-relaxed">
              Configuração Supabase em falta. Define as chaves VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY nos segredos/ambiente para ativar a base de dados.
            </div>
          </div>
        )}
        
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectRole('passenger')}
          className="w-full group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-amber-500 transition-transform duration-300 transform translate-y-[100%] group-hover:translate-y-0" />
          <div className="relative z-10 flex items-center gap-4 p-6 bg-amber-500 text-black rounded-[24px] font-bold">
            <QrCode size={32} />
            <div className="text-left">
              <span className="block text-2xl bebas tracking-wider">SOU PASSAGEIRO</span>
              <span className="text-[10px] opacity-70 uppercase tracking-widest">Pagar com QR Code</span>
            </div>
          </div>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectRole('driver')}
          className="w-full flex items-center gap-4 p-6 bg-[#141414] border-2 border-[#2A2A2A] text-white rounded-[24px] font-bold hover:border-amber-500/50 transition-colors"
        >
          <UserCircle size={32} className="text-neutral-500" />
          <div className="text-left">
            <span className="block text-2xl bebas tracking-wider">SOU MOTORISTA</span>
            <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Painel do Condutor</span>
          </div>
        </motion.button>
      </div>

      <p className="text-neutral-600 text-[10px] text-center uppercase tracking-widest leading-relaxed">
        Seguro • Rápido • Transparente<br />
        Feito em Angola com ❤️
      </p>
    </div>
  );
}
