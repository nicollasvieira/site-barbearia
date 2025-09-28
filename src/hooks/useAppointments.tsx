import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';
import type { Tables } from '@/integrations/supabase/types';

type Appointment = Tables<'appointments'> & {
  service: Tables<'services'>;
  barber: Tables<'barbers'>;
  user: Tables<'profiles'>;
};

type AppointmentWithDetails = Appointment & {
  service: Tables<'services'>;
  barber: Tables<'barbers'>;
  user: Tables<'profiles'>;
};

export const useAppointments = () => {
  const [appointments, setAppointments] = useState<AppointmentWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchAppointments = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('appointments')
        .select(`
          *,
          service:services(*),
          barber:barbers(*),
          user:profiles!appointments_user_id_fkey(*)
        `)
        .order('start_timestamp', { ascending: true });

      if (fetchError) {
        throw fetchError;
      }

      setAppointments(data as AppointmentWithDetails[]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao carregar agendamentos';
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const createAppointment = async (appointmentData: {
    service_id: string;
    barber_id: string;
    start_timestamp: string;
    end_timestamp: string;
    notes?: string;
  }) => {
    if (!user) {
      throw new Error('Usuário não autenticado');
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: insertError } = await supabase
        .from('appointments')
        .insert({
          ...appointmentData,
          user_id: user.id,
          status: 'pending',
          payment_status: 'unpaid'
        })
        .select(`
          *,
          service:services(*),
          barber:barbers(*),
          user:profiles!appointments_user_id_fkey(*)
        `)
        .single();

      if (insertError) {
        throw insertError;
      }

      // Atualizar lista local
      setAppointments(prev => [data as AppointmentWithDetails, ...prev]);

      toast({
        title: "Sucesso!",
        description: "Agendamento criado com sucesso!",
      });

      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao criar agendamento';
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive"
      });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (appointmentId: string, status: 'pending' | 'confirmed' | 'cancelled' | 'completed') => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: updateError } = await supabase
        .from('appointments')
        .update({ status })
        .eq('id', appointmentId)
        .select(`
          *,
          service:services(*),
          barber:barbers(*),
          user:profiles!appointments_user_id_fkey(*)
        `)
        .single();

      if (updateError) {
        throw updateError;
      }

      // Atualizar lista local
      setAppointments(prev => 
        prev.map(apt => apt.id === appointmentId ? data as AppointmentWithDetails : apt)
      );

      toast({
        title: "Sucesso!",
        description: `Agendamento ${status === 'completed' ? 'concluído' : 'atualizado'} com sucesso!`,
      });

      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao atualizar agendamento';
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive"
      });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getUserAppointments = () => {
    if (!user) return [];
    return appointments.filter(apt => apt.user_id === user.id);
  };

  const getBarberAppointments = (barberId: string) => {
    return appointments.filter(apt => apt.barber_id === barberId);
  };

  const getTodayAppointments = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(apt => 
      apt.start_timestamp.startsWith(today)
    );
  };

  const getPendingAppointments = () => {
    return appointments.filter(apt => apt.status === 'pending');
  };

  const getCompletedAppointments = () => {
    return appointments.filter(apt => apt.status === 'completed');
  };

  useEffect(() => {
    fetchAppointments();
  }, [user]);

  return {
    appointments,
    loading,
    error,
    fetchAppointments,
    createAppointment,
    updateAppointmentStatus,
    getUserAppointments,
    getBarberAppointments,
    getTodayAppointments,
    getPendingAppointments,
    getCompletedAppointments,
  };
};
