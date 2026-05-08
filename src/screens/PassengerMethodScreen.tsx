import { useState } from 'react';
import { PaymentMethod } from '../lib/payments';
import { PaymentMethodCard } from '../components/PaymentMethod';
import { ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  amount: number;
  onBack: () => void;
  onConfirm: (method: PaymentMethod) => void;
  isProcessing: boolean;
}

export function PassengerMethodScreen({ amount, onBack, onConfirm, isProcessing }: Props) {
  const [selected, setSelected] = useState<PaymentMethod | null>(null);

  const METHODS: PaymentMethod[] = [
    'multicaixa_express',
    'bai',
    'bfa',
    'atlantico',
    'unitel_money',
    'africell_money'
  ];

  return (
    <div className="flex flex-col h-full bg-[#0A0A0A]">
      <header className="p-6 flex items-center gap-4 border-b border-[#2A2A2A]">
        <button onClick={onBack} disabled={isProcessing} className="p-2 -ml-2 text-neutral-400">
          <ArrowLeft size={24} />
        </button>
        <span className="bebas text-2xl tracking-widest text-amber-500">MÉTODO DE PAGAMENTO</span>
      </header>

      <div className="flex-1 p-6 flex flex-col">
        <div className="mb-8">
           <p className="text-neutral-500 text-xs uppercase tracking-[0.2em] font-bold mb-1">TOTAL A PAGAR</p>
           <h2 className="mono text-4xl text-white font-bold">{amount.toLocaleString()} <span className="text-amber-500">Kz</span></h2>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
           {METHODS.map(m => (
             <PaymentMethodCard 
               key={m} 
               method={m} 
               selected={selected === m} 
               onClick={() => setSelected(m)} 
             />
           ))}
        </div>

        <div className="pt-8 space-y-4">
           <div className="flex items-center justify-center gap-2 text-neutral-500 mb-2">
              <ShieldCheck size={14} className="text-green-500" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Enclave de Segurança ZinTaxi Ativo</span>
           </div>

           <button
             disabled={!selected || isProcessing}
             onClick={() => selected && onConfirm(selected)}
             className="w-full btn-primary h-[80px] text-2xl bebas tracking-[0.2em] flex items-center justify-center gap-4 disabled:opacity-30"
           >
             {isProcessing ? (
               <>
                 <Loader2 size={24} className="animate-spin" />
                 PROCESSANDO...
               </>
             ) : (
               <>PAGAR AGORA</>
             )}
           </button>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #2A2A2A; border-radius: 10px; }
      `}</style>
    </div>
  );
}
