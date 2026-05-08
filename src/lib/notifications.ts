import toast from 'react-hot-toast';

export const notify = {
  success: (message: string) => toast.success(message, {
    style: {
      background: '#1C1C1C',
      color: '#F5F0E8',
      border: '1px solid #2A2A2A',
    },
    iconTheme: {
      primary: '#22C55E',
      secondary: '#1C1C1C',
    },
  }),
  error: (message: string) => toast.error(message, {
    style: {
      background: '#1C1C1C',
      color: '#F5F0E8',
      border: '1px solid #2A2A2A',
    },
    iconTheme: {
      primary: '#EF4444',
      secondary: '#1C1C1C',
    },
  }),
  payment: (amount: number) => toast.success(`Pagamento de ${amount.toLocaleString()} Kz recebido!`, {
    duration: 5000,
    style: {
      background: '#F5A623',
      color: '#000',
      fontWeight: 'bold',
      border: '1px solid #C4841A',
    },
  })
};
