/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from './lib/supabase';
import { usePayment } from './hooks/usePayment';

// Screens
import { HomeScreen } from './screens/HomeScreen';
import { DriverAuthScreen } from './screens/DriverAuthScreen';
import { DriverDashboardScreen } from './screens/DriverDashboardScreen';
import { PassengerScanScreen } from './screens/PassengerScanScreen';
import { PassengerAmountScreen } from './screens/PassengerAmountScreen';
import { PassengerMethodScreen } from './screens/PassengerMethodScreen';
import { SuccessScreen } from './screens/SuccessScreen';

type MainState = 'home' | 'passenger' | 'driver';

export default function App() {
  const [mainState, setMainState] = useState<MainState>('home');
  const [driverAuthed, setDriverAuthed] = useState<boolean>(false);
  const { 
    step, 
    setStep,
    scannedDriver, 
    amount, 
    method, 
    externalRef, 
    error, 
    setAmount, 
    setMethod, 
    handleQRScanned, 
    confirmPayment, 
    reset 
  } = usePayment();

  // Check initial auth state for driver
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setDriverAuthed(!!session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setDriverAuthed(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const renderContent = () => {
    switch (mainState) {
      case 'home':
        return <HomeScreen onSelectRole={(role) => setMainState(role)} />;
      
      case 'driver':
        if (!driverAuthed) {
          return (
            <DriverAuthScreen 
              onBack={() => setMainState('home')} 
              onSuccess={() => setDriverAuthed(true)} 
            />
          );
        }
        return <DriverDashboardScreen onLogout={() => setDriverAuthed(false)} />;

      case 'passenger':
        if (step === 'scan') {
          return (
            <PassengerScanScreen 
              onBack={() => { reset(); setMainState('home'); }} 
              onScanned={handleQRScanned} 
            />
          );
        }
        if (step === 'amount' && scannedDriver) {
          return (
            <PassengerAmountScreen 
              driverName={scannedDriver.name}
              plate={scannedDriver.plate}
              onBack={() => setStep('scan')}
              onConfirm={(amt) => { setAmount(amt); setStep('method'); }}
            />
          );
        }
        if (step === 'method' || step === 'processing') {
          return (
            <PassengerMethodScreen 
              amount={amount}
              onBack={() => setStep('amount')}
              onConfirm={(m) => { setMethod(m); confirmPayment(); }}
              isProcessing={step === 'processing'}
            />
          );
        }
        if (step === 'success' && scannedDriver) {
          return (
            <SuccessScreen 
              driverName={scannedDriver.name}
              plate={scannedDriver.plate}
              amount={amount}
              method={method || ''}
              reference={externalRef}
              onFinish={() => { reset(); setMainState('home'); }}
            />
          );
        }
        if (step === 'error') {
          return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-[#0A0A0A]">
              <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6 border border-red-500/20">
                <span className="text-red-500 text-4xl">!</span>
              </div>
              <h2 className="bebas text-4xl text-white mb-2">ERRO NO PAGAMENTO</h2>
              <p className="text-neutral-500 mb-8">{error || 'Ocorreu um erro inesperado. Por favor, tente novamente.'}</p>
              <button 
                onClick={() => setStep('method')}
                className="w-full btn-primary"
              >
                TENTAR NOVAMENTE
              </button>
              <button 
                onClick={() => { reset(); setMainState('home'); }}
                className="mt-4 text-neutral-400 text-sm"
              >
                Cancelar e Voltar ao Início
              </button>
            </div>
          );
        }
        return <div className="p-8 text-center">A carregar...</div>;

      default:
        return <HomeScreen onSelectRole={(role) => setMainState(role)} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex justify-center items-center">
      <div className="mobile-frame w-full sm:w-[390px] h-screen sm:h-[844px] bg-black">
        <div className="screen-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${mainState}-${step}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <Toaster position="top-center" />
    </div>
  );
}
