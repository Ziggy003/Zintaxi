import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Lock, ChevronRight, Loader2, ArrowLeft } from 'lucide-react';
import { notify } from '../lib/notifications';

interface Props {
  onBack: () => void;
  onSuccess: () => void;
}

export function DriverAuthScreen({ onBack, onSuccess }: Props) {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);

  const formatPhone = (val: string) => {
    const digits = val.replace(/\D/g, '');
    if (digits.length <= 9) return digits;
    return digits.slice(0, 9);
  };

  const handleSendOTP = async () => {
    if (phone.length < 9) {
      notify.error('Número de telefone inválido');
      return;
    }
    
    setLoading(true);
    try {
      const fullPhone = `+244${phone}`;
      const { error } = await supabase.auth.signInWithOtp({ phone: fullPhone });
      if (error) throw error;
      
      setStep('otp');
      notify.success('Código enviado via SMS');
    } catch (err: any) {
      notify.error(err.message || 'Erro ao enviar código');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length < 6) return;
    
    setLoading(true);
    try {
      const fullPhone = `+244${phone}`;
      const { error } = await supabase.auth.verifyOtp({
        phone: fullPhone,
        token: otp,
        type: 'sms',
      });
      if (error) throw error;
      
      onSuccess();
    } catch (err: any) {
      notify.error(err.message || 'Código inválido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0A0A0A]">
      <header className="p-6 flex items-center justify-between">
        <button onClick={onBack} className="p-2 -ml-2 text-neutral-400 hover:text-white transition-colors">
          <ArrowLeft size={24} />
        </button>
        <span className="bebas text-2xl tracking-widest text-amber-500">ZINTAXI</span>
        <div className="w-10 h-10" />
      </header>

      <div className="flex-1 p-8 pt-4">
        <h2 className="bebas text-5xl text-white mb-2 leading-none">CANDONGUEIRO<br />DASHBOARD</h2>
        <p className="text-neutral-500 text-sm mb-12">Faz login para gerir os teus ganhos e ver o teu QR Code.</p>

        <AnimatePresence mode="wait">
          {step === 'phone' ? (
            <motion.div
              key="phone-step"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-6"
            >
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-amber-500 font-bold">
                  +244
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(formatPhone(e.target.value))}
                  placeholder="923 000 000"
                  className="w-full bg-[#141414] border-2 border-[#2A2A2A] rounded-2xl p-4 pl-16 text-white font-mono text-xl focus:border-amber-500 focus:outline-none transition-colors"
                />
              </div>

              <button
                disabled={loading || phone.length < 9}
                onClick={handleSendOTP}
                className="w-full btn-primary flex items-center justify-center gap-2 h-[64px] disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <>ENVIAR CÓDIGO <ChevronRight size={20} /></>}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="otp-step"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-col gap-2">
                <label className="text-neutral-500 text-xs uppercase tracking-widest font-bold px-1">CÓDIGO SMS</label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="w-full bg-[#141414] border-2 border-[#2A2A2A] rounded-2xl p-4 text-center tracking-[0.5em] text-white font-mono text-3xl focus:border-amber-500 focus:outline-none transition-colors"
                />
              </div>

              <button
                disabled={loading || otp.length < 6}
                onClick={handleVerifyOTP}
                className="w-full btn-primary flex items-center justify-center gap-2 h-[64px] disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : "ENTRAR AGORA"}
              </button>

              <button 
                onClick={() => setStep('phone')}
                className="w-full text-neutral-500 text-center text-sm underline underline-offset-4"
              >
                Alterar número de telefone
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-8 text-neutral-600 text-[10px] text-center uppercase tracking-[0.2em]">
        Ao entrar aceitas os termos de condutor ZinTaxi
      </div>
    </div>
  );
}
