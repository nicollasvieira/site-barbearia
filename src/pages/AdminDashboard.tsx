import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BarChart3, 
  Calendar, 
  Users, 
  DollarSign, 
  Settings,
  Scissors,
  Clock,
  UserCheck,
  Menu,
  X,
  Loader2,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useAppointments } from "@/hooks/useAppointments";
import { useServices } from "@/hooks/useServices";
import { useBarbers } from "@/hooks/useBarbers";
import { useToast } from "@/hooks/use-toast";
import { formatAppointmentTime, getStatusColor, getStatusText } from "@/lib/appointmentUtils";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();
  const { 
    appointments, 
    loading: appointmentsLoading, 
    updateAppointmentStatus,
    getTodayAppointments,
    getPendingAppointments,
    getCompletedAppointments
  } = useAppointments();
  const { services, loading: servicesLoading } = useServices();
  const { barbers, loading: barbersLoading } = useBarbers();

  const sidebarItems = [
    { id: "dashboard", name: "Dashboard", icon: BarChart3 },
    { id: "agendamentos", name: "Agendamentos", icon: Calendar },
    { id: "servicos", name: "Serviços", icon: Scissors },
    { id: "barbeiros", name: "Barbeiros", icon: UserCheck },
    { id: "horarios", name: "Horários", icon: Clock },
    { id: "clientes", name: "Clientes", icon: Users },
    { id: "configuracoes", name: "Configurações", icon: Settings },
  ];

  // Calcular KPIs baseados em dados reais
  const todayAppointments = getTodayAppointments();
  const pendingAppointments = getPendingAppointments();
  const completedAppointments = getCompletedAppointments();
  
  const todayRevenue = todayAppointments.reduce((sum, apt) => sum + (apt.service?.price || 0), 0);
  const monthlyRevenue = appointments.reduce((sum, apt) => {
    const appointmentDate = new Date(apt.start_timestamp);
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    if (appointmentDate.getMonth() === currentMonth && appointmentDate.getFullYear() === currentYear) {
      return sum + (apt.service?.price || 0);
    }
    return sum;
  }, 0);

  const kpiData = [
    {
      title: "Faturamento Hoje",
      value: `R$ ${todayRevenue.toFixed(2)}`,
      change: "+12%",
      icon: DollarSign,
      color: "text-green-500",
    },
    {
      title: "Agendamentos Hoje",
      value: todayAppointments.length.toString(),
      change: "+8%",
      icon: Calendar,
      color: "text-blue-500",
    },
    {
      title: "Pendentes",
      value: pendingAppointments.length.toString(),
      change: "+5%",
      icon: AlertCircle,
      color: "text-yellow-500",
    },
    {
      title: "Faturamento Mensal",
      value: `R$ ${monthlyRevenue.toFixed(2)}`,
      change: "+18%",
      icon: BarChart3,
      color: "text-barbershop-gold",
    },
  ];

  const handleStatusUpdate = async (appointmentId: string, newStatus: 'pending' | 'confirmed' | 'cancelled' | 'completed') => {
    try {
      await updateAppointmentStatus(appointmentId, newStatus);
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
    }
  };

  // Utility functions are now imported from appointmentUtils

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="bg-gradient-card border-barbershop-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{kpi.title}</p>
                  <h3 className="text-2xl font-bold text-foreground">{kpi.value}</h3>
                  <p className={`text-sm ${kpi.color}`}>{kpi.change}</p>
                </div>
                <kpi.icon className={`w-8 h-8 ${kpi.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gradient-card border-barbershop-border">
          <CardHeader>
            <CardTitle className="text-barbershop-gold">Receita dos Últimos 7 Dias</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="h-64 bg-barbershop-surface rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="w-16 h-16 text-barbershop-gold mx-auto mb-4" />
                <p className="text-muted-foreground">Gráfico de receita</p>
                <p className="text-sm text-muted-foreground">Disponível com Supabase</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card border-barbershop-border">
          <CardHeader>
            <CardTitle className="text-barbershop-gold">Serviços Mais Populares</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="h-64 bg-barbershop-surface rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Scissors className="w-16 h-16 text-barbershop-gold mx-auto mb-4" />
                <p className="text-muted-foreground">Gráfico de serviços</p>
                <p className="text-sm text-muted-foreground">Disponível com Supabase</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Appointments */}
      <Card className="bg-gradient-card border-barbershop-border">
        <CardHeader>
          <CardTitle className="text-barbershop-gold">Próximos Agendamentos</CardTitle>
        </CardHeader>
        <CardContent>
          {appointmentsLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-barbershop-gold" />
              <span className="ml-2 text-muted-foreground">Carregando agendamentos...</span>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.slice(0, 5).map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 bg-barbershop-surface rounded-lg border border-barbershop-border"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{appointment.user?.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {appointment.service?.name} • {appointment.barber?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      R$ {appointment.service?.price?.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-barbershop-gold font-medium">
                      {formatAppointmentTime(appointment.start_timestamp)}
                    </span>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {getStatusText(appointment.status)}
                      </span>
                      {appointment.status === 'pending' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusUpdate(appointment.id, 'confirmed')}
                          className="text-xs"
                        >
                          Confirmar
                        </Button>
                      )}
                      {appointment.status === 'confirmed' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusUpdate(appointment.id, 'completed')}
                          className="text-xs"
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Concluir
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderPlaceholderSection = (title: string, description: string) => (
    <Card className="bg-gradient-card border-barbershop-border">
      <CardContent className="p-12 text-center">
        <h2 className="text-2xl font-heading font-bold text-barbershop-gold mb-4">
          {title}
        </h2>
        <p className="text-muted-foreground mb-6">
          {description}
        </p>
        <div className="bg-barbershop-surface p-6 rounded-lg">
          <p className="text-barbershop-gold font-medium">
            💡 Esta funcionalidade estará disponível após configurar o Supabase
          </p>
        </div>
      </CardContent>
    </Card>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return renderDashboard();
      case "agendamentos":
        return (
          <div className="space-y-6">
            <Card className="bg-gradient-card border-barbershop-border">
              <CardHeader>
                <CardTitle className="text-barbershop-gold">Todos os Agendamentos</CardTitle>
              </CardHeader>
              <CardContent>
                {appointmentsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-barbershop-gold" />
                    <span className="ml-2 text-muted-foreground">Carregando agendamentos...</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {appointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex items-center justify-between p-4 bg-barbershop-surface rounded-lg border border-barbershop-border"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{appointment.user?.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {appointment.service?.name} • {appointment.barber?.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(appointment.start_timestamp).toLocaleDateString('pt-BR')} às {formatAppointmentTime(appointment.start_timestamp)}
                          </p>
                          <p className="text-xs text-barbershop-gold">
                            R$ {appointment.service?.price?.toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(appointment.status)}`}>
                            {getStatusText(appointment.status)}
                          </span>
                          <div className="flex gap-2">
                            {appointment.status === 'pending' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleStatusUpdate(appointment.id, 'confirmed')}
                                className="text-xs"
                              >
                                Confirmar
                              </Button>
                            )}
                            {appointment.status === 'confirmed' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleStatusUpdate(appointment.id, 'completed')}
                                className="text-xs"
                              >
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Concluir
                              </Button>
                            )}
                            {appointment.status !== 'cancelled' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleStatusUpdate(appointment.id, 'cancelled')}
                                className="text-xs text-red-500"
                              >
                                Cancelar
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
      case "servicos":
        return (
          <div className="space-y-6">
            <Card className="bg-gradient-card border-barbershop-border">
              <CardHeader>
                <CardTitle className="text-barbershop-gold">Serviços Disponíveis</CardTitle>
              </CardHeader>
              <CardContent>
                {servicesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-barbershop-gold" />
                    <span className="ml-2 text-muted-foreground">Carregando serviços...</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        className="flex items-center justify-between p-4 bg-barbershop-surface rounded-lg border border-barbershop-border"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{service.name}</h3>
                          <p className="text-sm text-muted-foreground">{service.description}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-barbershop-gold font-medium">
                              R$ {service.price.toFixed(2)}
                            </span>
                            <span className="text-muted-foreground text-sm">
                              {service.duration_minutes} min
                            </span>
                            <span className={`px-2 py-1 rounded text-xs ${
                              service.active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                            }`}>
                              {service.active ? 'Ativo' : 'Inativo'}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
      case "barbeiros":
        return (
          <div className="space-y-6">
            <Card className="bg-gradient-card border-barbershop-border">
              <CardHeader>
                <CardTitle className="text-barbershop-gold">Equipe de Barbeiros</CardTitle>
              </CardHeader>
              <CardContent>
                {barbersLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-barbershop-gold" />
                    <span className="ml-2 text-muted-foreground">Carregando barbeiros...</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {barbers.map((barber) => (
                      <div
                        key={barber.id}
                        className="flex items-center justify-between p-4 bg-barbershop-surface rounded-lg border border-barbershop-border"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-barbershop-gold rounded-full flex items-center justify-center text-barbershop-dark font-bold text-lg">
                            {barber.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{barber.name}</h3>
                            <p className="text-sm text-muted-foreground">{barber.bio}</p>
                            <span className={`px-2 py-1 rounded text-xs mt-2 inline-block ${
                              barber.active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                            }`}>
                              {barber.active ? 'Ativo' : 'Inativo'}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
      case "horarios":
        return renderPlaceholderSection(
          "Configurar Horários",
          "Defina horários de funcionamento, exceções e disponibilidade."
        );
      case "clientes":
        return renderPlaceholderSection(
          "Gerenciar Clientes",
          "Visualize informações dos clientes e histórico de agendamentos."
        );
      case "configuracoes":
        return renderPlaceholderSection(
          "Configurações",
          "Configure dados da barbearia, integrações e preferências do sistema."
        );
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-barbershop-dark border-r border-barbershop-border transform transition-transform lg:transform-none",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="p-6 border-b border-barbershop-border">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-heading font-bold text-barbershop-gold">
              Elite Barber Admin
            </h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-muted-foreground"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                activeSection === item.id
                  ? "bg-barbershop-gold text-barbershop-dark"
                  : "text-muted-foreground hover:text-barbershop-gold hover:bg-barbershop-surface"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <Button variant="outline" className="w-full">
            Sair
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Bar */}
        <div className="bg-barbershop-surface border-b border-barbershop-border p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-muted-foreground"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-semibold text-foreground capitalize">
              {activeSection}
            </h2>
            <div className="text-sm text-muted-foreground">
              Admin Dashboard
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;