import React from 'react';
import { PaymentMethod } from '../lib/payments';
import { Smartphone, CreditCard, Wallet, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface PaymentMethodCardProps {
  method: PaymentMethod;
  selected: boolean;
  onClick: () => void;
  key?: React.Key;
}

const METHOD_DETAILS: Record<PaymentMethod, { label: string; icon: any; color: string }> = {
  multicaixa_express: { label: 'Multicaixa Express', icon: Smartphone, color: '#0057A0' },
  bai: { label: 'BAI Directo', icon: CreditCard, color: '#F0810F' },
  bfa: { label: 'BFA Mobile', icon: CreditCard, color: '#E40521' },
  atlantico: { label: 'Banco Atlântico', icon: CreditCard, color: '#004A99' },
  unitel_money: { label: 'Unitel Money', icon: Wallet, color: '#F7A700' },
  africell_money: { label: 'Africell Money', icon: Wallet, color: '#743481' },
};

export function PaymentMethodCard({ method, selected, onClick }: PaymentMethodCardProps) {
  const detail = METHOD_DETAILS[method];
  const Icon = detail.icon;

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`relative w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
        selected 
        ? 'bg-amber-500/10 border-amber-500 shadow-[0_0_15px_rgba(245,166,35,0.15)]' 
        : 'bg-[#141414] border-[#2A2A2A] hover:border-neutral-700'
      }`}
    >
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center shadow-inner"
        style={{ backgroundColor: `${detail.color}20`, color: detail.color }}
      >
        <Icon size={24} />
      </div>
      
      <div className="flex-1">
        <h4 className="font-bold text-neutral-100">{detail.label}</h4>
        <p className="text-xs text-neutral-500">Pagamento instantâneo</p>
      </div>

      {selected && (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-amber-500 text-black rounded-full p-1"
        >
          <Check size={16} strokeWidth={3} />
        </motion.div>
      )}
    </motion.button>
  );
}
