import { CheckCircle, Calendar, Clock, User, Scissors } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface SuccessNotificationProps {
  appointment: {
    service: {
      name: string;
      price: number;
    };
    barber: {
      name: string;
    };
    start_timestamp: string;
  };
}

export const SuccessNotification = ({ appointment }: SuccessNotificationProps) => {
  const formatDateTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }),
      time: date.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };
  };

  const { date, time } = formatDateTime(appointment.start_timestamp);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="bg-gradient-card border-barbershop-gold max-w-md w-full">
        <CardContent className="p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-heading font-bold text-barbershop-gold mb-2">
              Agendamento Confirmado!
            </h2>
            <p className="text-muted-foreground">
              Seu agendamento foi criado com sucesso
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 p-3 bg-barbershop-surface rounded-lg">
              <Scissors className="w-5 h-5 text-barbershop-gold" />
              <div className="text-left">
                <p className="font-semibold text-foreground">{appointment.service.name}</p>
                <p className="text-sm text-muted-foreground">
                  R$ {appointment.service.price.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-barbershop-surface rounded-lg">
              <User className="w-5 h-5 text-barbershop-gold" />
              <div className="text-left">
                <p className="font-semibold text-foreground">{appointment.barber.name}</p>
                <p className="text-sm text-muted-foreground">Barbeiro</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-barbershop-surface rounded-lg">
              <Calendar className="w-5 h-5 text-barbershop-gold" />
              <div className="text-left">
                <p className="font-semibold text-foreground">{date}</p>
                <p className="text-sm text-muted-foreground">Data do agendamento</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-barbershop-surface rounded-lg">
              <Clock className="w-5 h-5 text-barbershop-gold" />
              <div className="text-left">
                <p className="font-semibold text-foreground">{time}</p>
                <p className="text-sm text-muted-foreground">Horário do agendamento</p>
              </div>
            </div>
          </div>

          <div className="bg-barbershop-gold/10 border border-barbershop-gold/20 rounded-lg p-4">
            <p className="text-sm text-barbershop-gold font-medium">
              📧 Você receberá um e-mail de confirmação em breve
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
