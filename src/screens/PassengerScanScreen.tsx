import { QRScanner } from '../components/QRScanner';
import { motion } from 'motion/react';
import { ArrowLeft, X } from 'lucide-react';

interface Props {
  onBack: () => void;
  onScanned: (result: string) => void;
}

export function PassengerScanScreen({ onBack, onScanned }: Props) {
  return (
    <div className="flex flex-col h-full bg-black">
      <header className="p-6 flex items-center justify-between text-white z-30">
        <button onClick={onBack} className="p-2 -ml-2 text-neutral-400 hover:text-white transition-colors bg-white/5 rounded-full backdrop-blur-md">
          <ArrowLeft size={24} />
        </button>
        <span className="bebas text-2xl tracking-widest text-amber-500">DIGITAL SCAN</span>
        <button onClick={onBack} className="p-2 text-neutral-400 bg-white/5 rounded-full backdrop-blur-md">
          <X size={24} />
        </button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-[340px]"
        >
          <div className="mb-12 text-center">
            <h2 className="bebas text-5xl text-white tracking-widest mb-4">ESCANEAR TAXI</h2>
            <p className="text-neutral-500 text-sm leading-relaxed">
              Encontra o QR Code colado no vidro ou no painel do motorista.
            </p>
          </div>

          <QRScanner onScanned={onScanned} />
        </motion.div>
      </div>

      {/* Decorative scan mask */}
      <div className="fixed inset-0 pointer-events-none border-[30px] border-black opacity-40 z-20" />
      
      <div className="p-12 text-center z-30 relative">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full">
           <div className="w-2 h-2 bg-amber-500 rounded-full animate-ping" />
           <span className="text-[10px] text-amber-500 font-bold tracking-widest uppercase">Scanner Pronto</span>
        </div>
      </div>
    </div>
  );
}
