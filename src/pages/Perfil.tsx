import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, User, Calendar, Clock, Edit2, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useAppointments } from "@/hooks/useAppointments";
import { useProfile } from "@/hooks/useProfile";
import { formatAppointmentDate, getStatusColor, getStatusText } from "@/lib/appointmentUtils";
import { useState, useEffect } from "react";

const Perfil = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getUserAppointments, loading: appointmentsLoading } = useAppointments();
  const { profile, loading: profileLoading } = useProfile();
  const [userAppointments, setUserAppointments] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      const appointments = getUserAppointments();
      setUserAppointments(appointments);
    }
  }, [user, getUserAppointments]);

  // User data from profile and appointments
  const userData = {
    name: profile?.name || user?.user_metadata?.name || "Usuário",
    email: user?.email || "email@exemplo.com",
    phone: profile?.phone || user?.user_metadata?.phone || "(11) 99999-9999",
    lastService: userAppointments.length > 0 ? userAppointments[0]?.service?.name : "Nenhum serviço",
    lastVisit: userAppointments.length > 0 ? new Date(userAppointments[0]?.start_timestamp).toLocaleDateString('pt-BR') : "Nenhuma visita",
  };

  // Utility functions are now imported from appointmentUtils

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-barbershop-dark border-b border-barbershop-border">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost-gold"
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar ao Site
          </Button>
          <h1 className="text-3xl font-heading font-bold text-center text-barbershop-gold">
            Meu Perfil
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Profile Overview */}
          <Card className="bg-gradient-card border-barbershop-gold">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-barbershop-gold">
                <User className="w-6 h-6" />
                Informações Pessoais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {profileLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-barbershop-gold" />
                  <span className="ml-2 text-muted-foreground">Carregando perfil...</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      value={userData.name}
                      className="bg-barbershop-surface border-barbershop-border"
                      readOnly
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      value={userData.email}
                      className="bg-barbershop-surface border-barbershop-border"
                      readOnly
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      value={userData.phone}
                      className="bg-barbershop-surface border-barbershop-border"
                      readOnly
                    />
                  </div>
                  
                  <div className="flex items-end">
                    <Button variant="premium" className="w-full">
                      <Edit2 className="w-4 h-4" />
                      Editar Perfil
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Last Visit Highlight */}
          <Card className="bg-gradient-gold border-barbershop-gold">
            <CardContent className="p-8">
              <div className="text-center">
                <h2 className="text-2xl font-heading font-bold text-barbershop-dark mb-2">
                  Última Visita
                </h2>
                <div className="space-y-1">
                  <p className="text-lg font-semibold text-barbershop-dark">
                    {userData.lastService}
                  </p>
                  <p className="text-barbershop-dark/80">
                    {userData.lastVisit}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Appointment History */}
          <Card className="bg-gradient-card border-barbershop-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-barbershop-gold">
                <Calendar className="w-6 h-6" />
                Histórico de Agendamentos
              </CardTitle>
            </CardHeader>
            <CardContent>
              {appointmentsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-barbershop-gold" />
                  <span className="ml-2 text-muted-foreground">Carregando agendamentos...</span>
                </div>
              ) : userAppointments.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Nenhum agendamento encontrado
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Você ainda não possui agendamentos. Que tal fazer o primeiro?
                  </p>
                  <Button
                    variant="hero"
                    onClick={() => navigate("/agendamento")}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Fazer Agendamento
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {userAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center justify-between p-4 bg-barbershop-surface rounded-lg border border-barbershop-border"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">
                          {appointment.service?.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          com {appointment.barber?.name}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          R$ {appointment.service?.price?.toFixed(2)}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-medium text-foreground">
                            {formatAppointmentDate(appointment.start_timestamp)}
                          </p>
                          <span className={`text-xs px-2 py-1 rounded ${getStatusColor(appointment.status)}`}>
                            {getStatusText(appointment.status)}
                          </span>
                        </div>
                        <Clock className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              variant="hero"
              size="lg"
              onClick={() => navigate("/agendamento")}
              className="w-full"
            >
              <Calendar className="w-5 h-5" />
              Novo Agendamento
            </Button>
            
            <Card className="bg-barbershop-surface border-barbershop-border">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-foreground mb-2">
                  Funcionalidades Completas
                </h3>
                <p className="text-sm text-muted-foreground">
                  Disponíveis após conectar ao Supabase
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perfil;