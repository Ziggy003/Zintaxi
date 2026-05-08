import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { processPayment, PaymentMethod } from '../lib/payments';
import { parseQRPayload } from '../lib/qr';

export type PaymentStep = 'scan' | 'amount' | 'method' | 'processing' | 'success' | 'error';

export function usePayment() {
  const [step, setStep] = useState<PaymentStep>('scan');
  const [scannedDriver, setScannedDriver] = useState<{ qrCodeId: string; name: string; plate: string } | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [method, setMethod] = useState<PaymentMethod | null>(null);
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [externalRef, setExternalRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleQRScanned(raw: string) {
    const payload = parseQRPayload(raw);
    if (!payload) { setError('QR Code inválido'); return; }

    // Verifica se motorista existe na base de dados
    const { data: driver, error: dbErr } = await supabase
      .from('drivers')
      .select('id, full_name, plate, is_active')
      .eq('qr_code_id', payload.qrCodeId)
      .single();

    if (dbErr || !driver) { setError('Motorista não encontrado'); return; }
    if (!driver.is_active) { setError('Este QR Code está desativado'); return; }

    setScannedDriver({ qrCodeId: payload.qrCodeId, name: driver.full_name, plate: driver.plate });
    setStep('amount');
  }

  async function confirmPayment() {
    if (!scannedDriver || !amount || !method) return;
    setStep('processing');
    setError(null);

    try {
      // 1. Busca o driver_id real
      const { data: driver } = await supabase
        .from('drivers')
        .select('id')
        .eq('qr_code_id', scannedDriver.qrCodeId)
        .single();

      if (!driver) throw new Error('Motorista não encontrado');

      // 2. Cria transação com status 'pending' na base de dados
      const { data: transaction, error: txErr } = await supabase
        .from('transactions')
        .insert({
          driver_id: driver.id,
          amount_kwanza: amount,
          payment_method: method,
          status: 'pending',
        })
        .select()
        .single();

      if (txErr || !transaction) throw new Error('Erro ao criar transação');
      setTransactionId(transaction.id);

      // 3. Processa no gateway bancário
      const result = await processPayment({
        transactionId: transaction.id,
        driverQrCodeId: scannedDriver.qrCodeId,
        amountKwanza: amount,
        paymentMethod: method,
      });

      if (!result.success) throw new Error(result.errorMessage || 'Pagamento recusado');

      // 4. Atualiza transação para 'completed'
      await supabase
        .from('transactions')
        .update({
          status: 'completed',
          external_reference: result.externalReference,
          gateway_response: result.gatewayResponse,
          completed_at: new Date().toISOString(),
        })
        .eq('id', transaction.id);

      // 5. Cria notificação para o motorista
      await supabase
        .from('driver_notifications')
        .insert({
          driver_id: driver.id,
          transaction_id: transaction.id,
          type: 'payment_received',
          message: `Pagamento de ${amount.toLocaleString()} Kz recebido via ${method.replace('_', ' ')}`,
        });

      setExternalRef(result.externalReference || null);
      setStep('success');

    } catch (err) {
      console.error(err);
      // Marca transação como falhada se existir
      if (transactionId) {
        await supabase
          .from('transactions')
          .update({ status: 'failed' })
          .eq('id', transactionId);
      }
      setError(err instanceof Error ? err.message : 'Erro no pagamento');
      setStep('error');
    }
  }

  function reset() {
    setStep('scan');
    setScannedDriver(null);
    setAmount(0);
    setMethod(null);
    setTransactionId(null);
    setExternalRef(null);
    setError(null);
  }

  return { 
    step, 
    setStep,
    scannedDriver, 
    amount, 
    method, 
    transactionId, 
    externalRef, 
    error, 
    setAmount, 
    setMethod, 
    handleQRScanned, 
    confirmPayment, 
    reset 
  };
}
