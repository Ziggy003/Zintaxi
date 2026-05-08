import { format } from 'date-fns';
import { pt } from 'date-fns/locale';
import { CheckCircle2, Copy, Share2 } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  driverName: string;
  plate: string;
  amount: number;
  method: string;
  reference: string | null;
  date: Date;
}

export function ReceiptCard({ driverName, plate, amount, method, reference, date }: Props) {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full"
    >
      <div className="relative bg-[#1C1C1C] rounded-[32px] p-8 border border-[#2A2A2A] overflow-hidden shadow-2xl">
        {/* Confetti-like accent */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-500/10 rounded-full blur-[60px]" />
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
            <CheckCircle2 size={32} strokeWidth={2.5} className="text-black" />
          </div>
          <h2 className="bebas text-4xl text-white tracking-wider">PAGAMENTO CONCLUÍDO</h2>
          <p className="text-neutral-500 text-sm mt-1">Transação processada com sucesso</p>
        </div>

        <div className="space-y-6 border-t border-b border-[#2A2A2A] py-6 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-neutral-500 text-xs uppercase tracking-widest font-bold">VALOR TOTAL</span>
            <span className="mono text-2xl font-bold text-amber-500">{amount.toLocaleString()} Kz</span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <span className="text-neutral-500 text-sm">Motorista</span>
              <div className="text-right">
                <p className="font-bold text-neutral-100">{driverName}</p>
                <p className="text-xs text-neutral-500 uppercase">{plate}</p>
              </div>
            </div>
            
            <div className="flex justify-between items-center text-sm">
              <span className="text-neutral-500">Método</span>
              <span className="font-bold text-neutral-300 capitalize">{method.replace('_', ' ')}</span>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-neutral-500">Data e Hora</span>
              <span className="font-medium text-neutral-400">
                {format(date, "d 'de' MMMM, HH:mm", { locale: pt })}
              </span>
            </div>
          </div>
        </div>

        {reference && (
          <div className="bg-[#141414] p-4 rounded-2xl border border-[#2A2A2A] flex items-center justify-between">
            <div>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold mb-1">REF. BANCÁRIA</p>
              <p className="mono font-bold text-neutral-300 text-sm">{reference}</p>
            </div>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(reference);
                // toast is handled via notifications.ts but here we could trigger a micro feedback
              }}
              className="p-2 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400"
            >
              <Copy size={16} />
            </button>
          </div>
        )}

        {/* Decorative sawtooth bottom border */}
        <div className="absolute -bottom-1 left-0 right-0 flex justify-center gap-1 opacity-20">
           {Array.from({length: 20}).map((_, i) => (
             <div key={i} className="w-4 h-4 bg-amber-500 rotate-45" />
           ))}
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <button className="flex-1 btn-primary bg-neutral-100 text-black flex items-center justify-center gap-2">
          <Share2 size={18} />
          Enviar Comprovativo
        </button>
      </div>
    </motion.div>
  );
}
