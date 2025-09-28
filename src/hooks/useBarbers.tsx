import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from './use-toast';
import type { Tables } from '@/integrations/supabase/types';

type Barber = Tables<'barbers'>;

export const useBarbers = () => {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchBarbers = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('barbers')
        .select('*')
        .eq('active', true)
        .order('name');

      if (fetchError) {
        throw fetchError;
      }

      setBarbers(data || []);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao carregar barbeiros';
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

  const createBarber = async (barberData: {
    name: string;
    bio?: string;
    photo_url?: string;
  }) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: insertError } = await supabase
        .from('barbers')
        .insert(barberData)
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      setBarbers(prev => [...prev, data]);
      toast({
        title: "Sucesso!",
        description: "Barbeiro adicionado com sucesso!",
      });

      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao adicionar barbeiro';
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

  const updateBarber = async (barberId: string, updates: Partial<Barber>) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: updateError } = await supabase
        .from('barbers')
        .update(updates)
        .eq('id', barberId)
        .select()
        .single();

      if (updateError) {
        throw updateError;
      }

      setBarbers(prev => 
        prev.map(barber => barber.id === barberId ? data : barber)
      );

      toast({
        title: "Sucesso!",
        description: "Barbeiro atualizado com sucesso!",
      });

      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao atualizar barbeiro';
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

  const deleteBarber = async (barberId: string) => {
    try {
      setLoading(true);
      setError(null);

      const { error: deleteError } = await supabase
        .from('barbers')
        .update({ active: false })
        .eq('id', barberId);

      if (deleteError) {
        throw deleteError;
      }

      setBarbers(prev => prev.filter(barber => barber.id !== barberId));
      toast({
        title: "Sucesso!",
        description: "Barbeiro removido com sucesso!",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao remover barbeiro';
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

  useEffect(() => {
    fetchBarbers();
  }, []);

  return {
    barbers,
    loading,
    error,
    fetchBarbers,
    createBarber,
    updateBarber,
    deleteBarber,
  };
};
