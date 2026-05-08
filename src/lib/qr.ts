import QRCodeLib from 'qrcode';

export interface ZinTaxiQRPayload {
  version: string;
  driverId: string;
  qrCodeId: string;
  driverName: string;
  plate: string;
}

// Gera a string que vai dentro do QR
export function buildQRPayload(driver: ZinTaxiQRPayload): string {
  return `zintaxi://pay?v=${driver.version}&qr=${driver.qrCodeId}&d=${encodeURIComponent(driver.driverName)}&p=${driver.plate}`;
}

// Gera imagem PNG em base64 para mostrar no ecrã ou imprimir
export async function generateQRImage(payload: string, size = 300): Promise<string> {
  return await QRCodeLib.toDataURL(payload, {
    width: size,
    margin: 2,
    color: { dark: '#0A0A0A', light: '#F5F0E8' },
    errorCorrectionLevel: 'H', // alto — suporta logo sobreposto
  });
}

// Gera SVG para impressão em alta qualidade
export async function generateQRSVG(payload: string): Promise<string> {
  return await QRCodeLib.toString(payload, {
    type: 'svg',
    margin: 2,
    color: { dark: '#0A0A0A', light: '#F5F0E8' },
    errorCorrectionLevel: 'H',
  });
}

// Lê QR Code da câmara
export function parseQRPayload(rawString: string): ZinTaxiQRPayload | null {
  try {
    const url = new URL(rawString);
    if (url.protocol !== 'zintaxi:') return null;
    return {
      version: url.searchParams.get('v') || '1',
      driverId: '',
      qrCodeId: url.searchParams.get('qr') || '',
      driverName: decodeURIComponent(url.searchParams.get('d') || ''),
      plate: url.searchParams.get('p') || '',
    };
  } catch {
    // If not a full URL, try parsing as a search string for robustness
    try {
      const searchParams = new URLSearchParams(rawString.includes('?') ? rawString.split('?')[1] : rawString);
      if (searchParams.has('qr')) {
         return {
            version: searchParams.get('v') || '1',
            driverId: '',
            qrCodeId: searchParams.get('qr') || '',
            driverName: decodeURIComponent(searchParams.get('d') || ''),
            plate: searchParams.get('p') || '',
          };
      }
    } catch {}
    return null;
  }
}
