import { useEffect, useState } from 'react';
import { generateQRImage } from '../lib/qr';
import { Download, Share2 } from 'lucide-react';

interface Props {
  payload: string;
  driverName: string;
}

export function QRDisplay({ payload, driverName }: Props) {
  const [qrUrl, setQrUrl] = useState<string>('');

  useEffect(() => {
    generateQRImage(payload, 600).then(setQrUrl);
  }, [payload]);

  return (
    <div className="flex flex-col items-center">
      <div className="bg-[#F5F0E8] p-6 rounded-3xl shadow-xl relative overflow-hidden group">
        {qrUrl ? (
          <img 
            src={qrUrl} 
            alt="Driver QR Code" 
            className="w-full h-auto rounded-lg"
          />
        ) : (
          <div className="w-[260px] h-[260px] bg-neutral-200 animate-pulse rounded-lg" />
        )}
        
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-amber-500 rounded-tl-lg pointer-events-none" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-amber-500 rounded-tr-lg pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-amber-500 rounded-bl-lg pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-amber-500 rounded-br-lg pointer-events-none" />
      </div>

      <p className="mt-4 text-center text-sm text-neutral-400 max-w-[200px]">
        Mostra este código ao passageiro para receber o pagamento.
      </p>

      <div className="flex gap-4 mt-8">
        <button 
          className="flex items-center gap-2 px-4 py-2 bg-neutral-800 rounded-full text-xs font-medium hover:bg-neutral-700 transition-colors"
          onClick={() => {
            const link = document.createElement('a');
            link.href = qrUrl;
            link.download = `QR_ZinTaxi_${driverName.replace(/\s+/g, '_')}.png`;
            link.click();
          }}
        >
          <Download size={14} />
          Imprimir / Baixar
        </button>
        <button 
          className="flex items-center gap-2 px-4 py-2 bg-neutral-800 rounded-full text-xs font-medium hover:bg-neutral-700 transition-colors"
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'ZinTaxi QR Code',
                text: `Pague o ZinTaxi de ${driverName}`,
                url: window.location.href
              });
            }
          }}
        >
          <Share2 size={14} />
          Partilhar
        </button>
      </div>
    </div>
  );
}
