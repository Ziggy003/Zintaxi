import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, RefreshCcw } from 'lucide-react';

interface Props {
  onScanned: (result: string) => void;
  onError?: (err: string) => void;
}

export function QRScanner({ onScanned, onError }: Props) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const divId = 'qr-scanner-container';
  const [isActive, setIsActive] = useState(false);

  const startScanner = async () => {
    try {
      const scanner = new Html5Qrcode(divId);
      scannerRef.current = scanner;
      setIsActive(true);

      await scanner.start(
        { facingMode: 'environment' },
        { 
          fps: 10, 
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
        },
        (decodedText) => {
          scanner.stop().then(() => {
            setIsActive(false);
            onScanned(decodedText);
          });
        },
        () => {}
      );
    } catch (err: any) {
      setIsActive(false);
      onError?.(err?.message || 'Câmara não disponível. Por favor, verifique as permissões.');
    }
  };

  useEffect(() => {
    startScanner();
    return () => {
      if (scannerRef.current && scannerRef.current.isScanning) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="relative w-full max-w-[340px] aspect-square mx-auto">
      <div
        id={divId}
        className="w-full h-full rounded-[32px] overflow-hidden bg-neutral-900 border-2 border-neutral-800"
      />
      
      {!isActive && (
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-950/80 rounded-[32px] z-10">
          <button 
            onClick={startScanner}
            className="flex flex-col items-center gap-2 p-4 bg-amber-500 rounded-full text-black hover:bg-amber-400 transition-colors"
          >
            <RefreshCcw size={32} />
            <span className="text-xs font-bold uppercase tracking-wider">Reiniciar</span>
          </button>
        </div>
      )}

      {/* Decorative scan overlay */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] border-2 border-amber-500/50 rounded-2xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-amber-500/30 animate-scan shadow-[0_0_15px_rgba(245,166,35,0.8)]" />
      </div>

      <div className="absolute -bottom-10 left-0 right-0 flex justify-center text-neutral-500 text-xs gap-2 items-center">
        <Camera size={14} />
        Aponte para o QR Code no carro
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 20%; }
          50% { top: 80%; }
          100% { top: 20%; }
        }
        .animate-scan {
          animation: scan 3s infinite ease-in-out;
          position: absolute;
        }
      `}</style>
    </div>
  );
}
