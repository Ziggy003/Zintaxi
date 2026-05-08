import { ReceiptCard } from '../components/ReceiptCard';
import { ArrowLeft, Home, Download } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  driverName: string;
  plate: string;
  amount: number;
  method: string;
  reference: string | null;
  onFinish: () => void;
}

export function SuccessScreen({ driverName, plate, amount, method, reference, onFinish }: Props) {
  return (
    <div className="flex flex-col h-full bg-[#0A0A0A]">
      <header className="p-6 flex items-center justify-between">
        <button onClick={onFinish} className="p-2 -ml-2 text-neutral-400">
          <Home size={24} />
        </button>
        <span className="bebas text-2xl tracking-widest text-amber-500">RECIBO DIGITAL</span>
        <button className="p-2 text-neutral-400">
           <Download size={24} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center">
        <motion.div
           initial={{ scale: 0.9, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="w-full"
        >
          <ReceiptCard 
            driverName={driverName}
            plate={plate}
            amount={amount}
            method={method}
            reference={reference}
            date={new Date()}
          />
        </motion.div>

        <div className="mt-12 text-center text-neutral-600 text-[10px] space-y-2 uppercase tracking-widest mb-12">
           <p>© {new Date().getFullYear()} ZinTaxi Angola</p>
           <p>Número de Contribuinte: 541738221</p>
           <p>Terminal Autêntico e Verificado</p>
        </div>
      </div>
      
      <div className="p-6">
        <button 
          onClick={onFinish}
          className="w-full h-16 bg-[#141414] text-neutral-400 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs border border-[#2A2A2A] hover:bg-neutral-800 transition-colors"
        >
          Voltar ao Início
        </button>
      </div>
    </div>
  );
}
