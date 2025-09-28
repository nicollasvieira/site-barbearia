// Utility functions for appointment management

export const formatAppointmentDate = (timestamp: string) => {
  return new Date(timestamp).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const formatAppointmentTime = (timestamp: string) => {
  return new Date(timestamp).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-500/20 text-green-400';
    case 'confirmed':
      return 'bg-blue-500/20 text-blue-400';
    case 'pending':
      return 'bg-yellow-500/20 text-yellow-400';
    case 'cancelled':
      return 'bg-red-500/20 text-red-400';
    default:
      return 'bg-gray-500/20 text-gray-400';
  }
};

export const getStatusText = (status: string) => {
  switch (status) {
    case 'completed':
      return 'Concluído';
    case 'confirmed':
      return 'Confirmado';
    case 'pending':
      return 'Pendente';
    case 'cancelled':
      return 'Cancelado';
    default:
      return status;
  }
};

export const calculateAppointmentEndTime = (startTime: string, durationMinutes: number) => {
  const start = new Date(startTime);
  const end = new Date(start.getTime() + (durationMinutes * 60000));
  return end.toISOString();
};

export const isAppointmentToday = (timestamp: string) => {
  const appointmentDate = new Date(timestamp);
  const today = new Date();
  return appointmentDate.toDateString() === today.toDateString();
};

export const isAppointmentThisMonth = (timestamp: string) => {
  const appointmentDate = new Date(timestamp);
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  return appointmentDate.getMonth() === currentMonth && 
         appointmentDate.getFullYear() === currentYear;
};
