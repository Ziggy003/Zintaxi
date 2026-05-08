-- Motoristas registados
CREATE TABLE drivers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  plate TEXT NOT NULL,
  id_document TEXT,
  wallet_address TEXT,
  qr_code_id TEXT UNIQUE NOT NULL DEFAULT gen_random_uuid()::text,
  is_active BOOLEAN DEFAULT true,
  rating NUMERIC(3,2) DEFAULT 5.0,
  total_trips INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Transações
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  driver_id UUID REFERENCES drivers(id) NOT NULL,
  passenger_phone TEXT,
  amount_kwanza NUMERIC(12,2) NOT NULL,
  payment_method TEXT NOT NULL,
  -- 'multicaixa_express' | 'bai' | 'bfa' | 'atlantico' | 'unitel_money' | 'africell_money'
  status TEXT NOT NULL DEFAULT 'pending',
  -- 'pending' | 'processing' | 'completed' | 'failed' | 'refunded'
  external_reference TEXT,
  -- referência retornada pelo banco/gateway externo
  gateway_response JSONB,
  -- resposta completa da API do banco (para auditoria)
  created_at TIMESTAMPTZ DEFAULT now(),
  completed_at TIMESTAMPTZ,
  metadata JSONB DEFAULT '{}'
);

-- Notificações do motorista
CREATE TABLE driver_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  driver_id UUID REFERENCES drivers(id) NOT NULL,
  transaction_id UUID REFERENCES transactions(id),
  type TEXT NOT NULL,
  -- 'payment_received' | 'payment_failed' | 'system'
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Sessions/tokens de passageiro (sem conta obrigatória)
CREATE TABLE passenger_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone TEXT,
  session_token TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  expires_at TIMESTAMPTZ DEFAULT now() + INTERVAL '24 hours'
);

-- Enable Realtime nas transações e notificações
ALTER PUBLICATION supabase_realtime ADD TABLE transactions;
ALTER PUBLICATION supabase_realtime ADD TABLE driver_notifications;

-- RLS Policies
ALTER TABLE drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE driver_notifications ENABLE ROW LEVEL SECURITY;

-- Motorista vê apenas os seus dados
CREATE POLICY "driver_own_data" ON drivers
  FOR ALL USING (auth.uid()::text = id::text);

CREATE POLICY "driver_own_transactions" ON transactions
  FOR SELECT USING (
    driver_id IN (SELECT id FROM drivers WHERE auth.uid()::text = id::text)
  );

CREATE POLICY "transactions_insert_public" ON transactions
  FOR INSERT WITH CHECK (true);
  -- Passageiros podem criar transações sem autenticação

CREATE POLICY "driver_own_notifications" ON driver_notifications
  FOR ALL USING (
    driver_id IN (SELECT id FROM drivers WHERE auth.uid()::text = id::text)
  );
