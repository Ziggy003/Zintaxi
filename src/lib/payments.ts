// Esta é a camada de abstração que conecta a UI com qualquer gateway bancário.
// Por agora retorna estrutura real mas sem chamada externa (pronto para integração).

export type PaymentMethod =
  | 'multicaixa_express'
  | 'bai'
  | 'bfa'
  | 'atlantico'
  | 'unitel_money'
  | 'africell_money';

export interface PaymentRequest {
  transactionId: string;
  driverQrCodeId: string;
  amountKwanza: number;
  paymentMethod: PaymentMethod;
  passengerPhone?: string;
}

export interface PaymentResult {
  success: boolean;
  externalReference?: string;
  gatewayResponse?: Record<string, unknown>;
  errorCode?: string;
  errorMessage?: string;
}

// Mapa de gateways — cada método terá a sua implementação real aqui
const GATEWAY_HANDLERS: Record<PaymentMethod, (req: PaymentRequest) => Promise<PaymentResult>> = {

  multicaixa_express: async (req) => {
    console.log('[Gateway] Multicaixa Express — pronto para integração', req);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 1500));
    return {
      success: true,
      externalReference: `MCX-${Date.now()}`,
      gatewayResponse: { status: 'INTEGRATION_PENDING', method: 'multicaixa_express' }
    };
  },

  bai: async (req) => {
    console.log('[Gateway] BAI Directo — pronto para integração', req);
    await new Promise(r => setTimeout(r, 1500));
    return {
      success: true,
      externalReference: `BAI-${Date.now()}`,
      gatewayResponse: { status: 'INTEGRATION_PENDING', method: 'bai' }
    };
  },

  bfa: async (req) => {
    console.log('[Gateway] BFA Mobile — pronto para integração', req);
    await new Promise(r => setTimeout(r, 1500));
    return {
      success: true,
      externalReference: `BFA-${Date.now()}`,
      gatewayResponse: { status: 'INTEGRATION_PENDING', method: 'bfa' }
    };
  },

  atlantico: async (req) => {
    console.log('[Gateway] Banco Atlântico — pronto para integração', req);
    await new Promise(r => setTimeout(r, 1500));
    return {
      success: true,
      externalReference: `ATL-${Date.now()}`,
      gatewayResponse: { status: 'INTEGRATION_PENDING', method: 'atlantico' }
    };
  },

  unitel_money: async (req) => {
    console.log('[Gateway] Unitel Money — pronto para integração', req);
    await new Promise(r => setTimeout(r, 1500));
    return {
      success: true,
      externalReference: `UNT-${Date.now()}`,
      gatewayResponse: { status: 'INTEGRATION_PENDING', method: 'unitel_money' }
    };
  },

  africell_money: async (req) => {
    console.log('[Gateway] Africell Money — pronto para integração', req);
    await new Promise(r => setTimeout(r, 1500));
    return {
      success: true,
      externalReference: `AFC-${Date.now()}`,
      gatewayResponse: { status: 'INTEGRATION_PENDING', method: 'africell_money' }
    };
  },
};

export async function processPayment(req: PaymentRequest): Promise<PaymentResult> {
  const handler = GATEWAY_HANDLERS[req.paymentMethod];
  if (!handler) {
    return { success: false, errorCode: 'UNKNOWN_METHOD', errorMessage: 'Método de pagamento não suportado' };
  }
  try {
    return await handler(req);
  } catch (err) {
    return {
      success: false,
      errorCode: 'GATEWAY_ERROR',
      errorMessage: err instanceof Error ? err.message : 'Erro desconhecido',
    };
  }
}
