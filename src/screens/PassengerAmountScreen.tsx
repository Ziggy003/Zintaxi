import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, User, Car, ArrowRight } from 'lucide-react';

interface Props {
  driverName: string;
  plate: string;
  onBack: () => void;
  onConfirm: (amount: number) => void;
}

export function PassengerAmountScreen({ driverName, plate, onBack, onConfirm }: Props) {
  const [amount, setAmount] = useState<string>('');

  const PRESETS = [150, 200, 300, 500, 1000];

  const handleConfirm = () => {
    const val = parseFloat(amount);
    if (val > 0) onConfirm(val);
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0A0A]">
      <header className="p-6 flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2 text-neutral-400">
          <ArrowLeft size={24} />
        </button>
        <span className="bebas text-2xl tracking-widest text-amber-500">VALOR DA CORRIDA</span>
      </header>

      <div className="flex-1 p-6 flex flex-col">
        {/* Driver Card */}
        <div className="bg-[#141414] p-4 rounded-3xl border border-[#2A2A2A] mb-8 flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center text-amber-500">
                <User size={24} />
              </div>
              <div>
                <p className="font-bold text-neutral-100">{driverName}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                   <Car size={12} className="text-neutral-500" />
                   <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">{plate}</span>
                </div>
              </div>
           </div>
           <div className="bg-amber-500/10 text-amber-500 text-[10px] font-bold px-3 py-1 rounded-full border border-amber-500/20">
             VERIFICADO
           </div>
        </div>

        {/* Amount Input */}
        <div className="flex-1 flex flex-col justify-center items-center gap-8">
           <div className="flex flex-col items-center">
              <div className="flex items-baseline gap-2 mb-2">
                 <span className="bebas text-4xl text-amber-500">Kz</span>
                 <input 
                   type="tel"
                   value={amount}
                   onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
                   placeholder="0"
                   className="bg-transparent text-white bebas text-8xl w-full max-w-[240px] text-center focus:outline-none placeholder:text-neutral-900"
                   autoFocus
                 />
              </div>
              <div className="h-1 w-24 bg-amber-500 rounded-full" />
           </div>

           <div className="grid grid-cols-3 gap-3 w-full">
              {PRESETS.map(val => (
                <button 
                  key={val}
                  onClick={() => setAmount(val.toString())}
                  className="bg-[#141414] border border-[#2A2A2A] text-white py-3 rounded-2xl font-mono text-sm active:bg-amber-500 active:text-black transition-colors"
                >
                  {val}
                </button>
              ))}
              <button 
                onClick={() => setAmount('')}
                className="bg-[#141414] border border-[#2A2A2A] text-red-500 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest"
              >
                Limpar
              </button>
           </div>
        </div>

        <button
          disabled={!amount || parseInt(amount) <= 0}
          onClick={handleConfirm}
          className="w-full btn-primary h-[80px] text-2xl bebas tracking-[0.2em] flex items-center justify-center gap-4 disabled:opacity-30 disabled:grayscale"
        >
          SEGUINTE <ArrowRight size={24} />
        </button>
      </div>
    </div>
  );
}
