import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Calendar, Clock, User, Scissors, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useAppointments } from "@/hooks/useAppointments";
import { useServices } from "@/hooks/useServices";
import { useBarbers } from "@/hooks/useBarbers";
import { SuccessNotification } from "@/components/SuccessNotification";

const Agendamento = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const { createAppointment } = useAppointments();
  const { services, loading: servicesLoading } = useServices();
  const { barbers, loading: barbersLoading } = useBarbers();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdAppointment, setCreatedAppointment] = useState<any>(null);
  const [bookingData, setBookingData] = useState({
    service: null as any,
    barber: null as any,
    date: null as string | null,
    time: null as string | null,
  });

  useEffect(() => {
    if (!user) {
      toast({ title: "Faça login", description: "Entre para agendar seu horário." });
      navigate("/auth");
    }
  }, [user, navigate, toast]);

  const steps = [
    { number: 1, title: "Serviço", icon: Scissors },
    { number: 2, title: "Barbeiro", icon: User },
    { number: 3, title: "Data & Hora", icon: Calendar },
    { number: 4, title: "Confirmação", icon: CheckCircle },
  ];

  // Services and barbers are now loaded from the database via hooks

  const StepperIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 ${
            currentStep >= step.number 
              ? 'bg-barbershop-gold border-barbershop-gold text-barbershop-dark' 
              : 'border-barbershop-border text-muted-foreground'
          } transition-all duration-300`}>
            {currentStep > step.number ? (
              <CheckCircle className="w-6 h-6" />
            ) : (
              <step.icon className="w-6 h-6" />
            )}
          </div>
          {index < steps.length - 1 && (
            <div className={`w-16 h-0.5 mx-2 ${
              currentStep > step.number ? 'bg-barbershop-gold' : 'bg-barbershop-border'
            } transition-all duration-300`} />
          )}
        </div>
      ))}
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-center mb-6">
              Escolha seu Serviço
            </h2>
            {servicesLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-8 h-8 animate-spin text-barbershop-gold" />
                <span className="ml-2 text-muted-foreground">Carregando serviços...</span>
              </div>
            ) : (
              <div className="grid gap-4">
                {services.map((service) => (
                  <Card
                    key={service.id}
                    className={`cursor-pointer transition-all duration-300 ${
                      bookingData.service?.id === service.id
                        ? 'border-barbershop-gold bg-barbershop-gold/5'
                        : 'border-barbershop-border hover:border-barbershop-gold/50'
                    }`}
                    onClick={() => setBookingData({ ...bookingData, service })}
                  >
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg text-foreground mb-2">
                            {service.name}
                          </h3>
                          <p className="text-muted-foreground">{service.description}</p>
                          <p className="text-barbershop-gold font-medium mt-1">
                            R$ {service.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center text-barbershop-gold">
                            <Clock className="w-4 h-4 mr-1" />
                            <span className="font-medium">{service.duration_minutes} min</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-center mb-6">
              Escolha seu Barbeiro
            </h2>
            {barbersLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-8 h-8 animate-spin text-barbershop-gold" />
                <span className="ml-2 text-muted-foreground">Carregando barbeiros...</span>
              </div>
            ) : (
              <div className="grid gap-4">
                {barbers.map((barber) => (
                  <Card
                    key={barber.id}
                    className={`cursor-pointer transition-all duration-300 ${
                      bookingData.barber?.id === barber.id
                        ? 'border-barbershop-gold bg-barbershop-gold/5'
                        : 'border-barbershop-border hover:border-barbershop-gold/50'
                    }`}
                    onClick={() => setBookingData({ ...bookingData, barber })}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-barbershop-gold rounded-full flex items-center justify-center text-barbershop-dark font-bold text-lg">
                          {barber.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-foreground mb-1">
                            {barber.name}
                          </h3>
                          <p className="text-muted-foreground mb-2">{barber.bio}</p>
                          <span className="text-barbershop-gold text-sm font-medium">
                            Profissional ativo
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-heading font-bold text-center mb-6">
              Escolha Data e Horário
            </h2>
            <Card className="border-barbershop-border">
              <CardContent className="p-8">
                {/* Seleção de data */}
                <div className="grid grid-cols-2 md:grid-cols-7 gap-3 mb-6">
                  {Array.from({ length: 7 }, (_, i) => {
                    const d = new Date();
                    d.setDate(d.getDate() + i);
                    const iso = d.toISOString().slice(0, 10);
                    const label = d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
                    const selected = bookingData.date === iso;
                    return (
                      <button
                        key={iso}
                        onClick={() => setBookingData({ ...bookingData, date: iso, time: null })}
                        className={`rounded-lg py-2 px-3 text-sm transition-colors ${selected
                          ? 'bg-barbershop-gold text-barbershop-dark'
                          : 'bg-barbershop-surface text-foreground hover:bg-barbershop-gold/10 border border-barbershop-border'}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {/* Seleção de horário */}
                {bookingData.date && (
                  <>
                    <p className="text-sm text-muted-foreground mb-3">Horários disponíveis</p>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                      {["09:00","10:00","11:00","13:00","15:00","17:00"].map((t) => {
                        const selected = bookingData.time === t;
                        return (
                          <button
                            key={t}
                            onClick={() => setBookingData({ ...bookingData, time: t })}
                            className={`rounded-lg py-2 px-3 text-sm transition-colors ${selected
                              ? 'bg-barbershop-gold text-barbershop-dark'
                              : 'bg-barbershop-surface text-foreground hover:bg-barbershop-gold/10 border border-barbershop-border'}`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-heading font-bold text-center mb-6">
              Confirmar Agendamento
            </h2>
            <Card className="border-barbershop-gold">
              <CardHeader>
                <CardTitle className="text-center text-barbershop-gold">
                  Resumo do Agendamento
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-4">
                {bookingData.service && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Serviço:</span>
                    <span className="font-medium">{bookingData.service.name}</span>
                  </div>
                )}
                {bookingData.barber && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Barbeiro:</span>
                    <span className="font-medium">{bookingData.barber.name}</span>
                  </div>
                )}
                <div className="pt-4 border-t border-barbershop-border">
                  <p className="text-center text-muted-foreground">
                    Verifique os detalhes e clique em Finalizar para concluir seu agendamento.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return bookingData.service;
      case 2: return bookingData.barber;
      case 3: return bookingData.date && bookingData.time;
      case 4: return true;
      default: return false;
    }
  };

  const handleFinalizeAppointment = async () => {
    if (!bookingData.service || !bookingData.barber || !bookingData.date || !bookingData.time) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsSubmitting(true);

      // Criar timestamps
      const startDateTime = new Date(`${bookingData.date}T${bookingData.time}:00`);
      const endDateTime = new Date(startDateTime.getTime() + (bookingData.service.duration_minutes * 60000));

      const appointment = await createAppointment({
        service_id: bookingData.service.id,
        barber_id: bookingData.barber.id,
        start_timestamp: startDateTime.toISOString(),
        end_timestamp: endDateTime.toISOString(),
      });

      // Armazenar dados do agendamento criado
      setCreatedAppointment({
        service: bookingData.service,
        barber: bookingData.barber,
        start_timestamp: startDateTime.toISOString(),
      });

      // Mostrar notificação de sucesso
      setShowSuccess(true);

      // Redirecionar para o perfil após 5 segundos
      setTimeout(() => {
        navigate("/perfil");
      }, 5000);

    } catch (error) {
      console.error('Erro ao criar agendamento:', error);
      toast({
        title: "Erro",
        description: "Não foi possível criar o agendamento. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Success Notification */}
      {showSuccess && createdAppointment && (
        <SuccessNotification appointment={createdAppointment} />
      )}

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
            Agendamento Online
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <StepperIndicator />
          
          <div className="mb-8">
            {renderStepContent()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
            >
              Anterior
            </Button>
            
            {currentStep < 4 ? (
              <Button
                variant="hero"
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={!canProceed()}
              >
                Próximo
              </Button>
            ) : (
              <Button
                variant="hero"
                onClick={handleFinalizeAppointment}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Finalizando...
                  </>
                ) : (
                  "Finalizar Agendamento"
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agendamento;