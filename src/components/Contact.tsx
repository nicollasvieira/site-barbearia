import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";

const Contact = () => {
  const contactInfo = {
    address: "Rua Augusta, 1234 - Consolação",
    city: "São Paulo - SP",
    cep: "01305-100",
    phone: "(11) 99999-9999",
    whatsapp: "5511999999999",
  };

  const workingHours = [
    { day: "Segunda à Sexta", hours: "09:00 - 20:00" },
    { day: "Sábado", hours: "08:00 - 18:00" },
    { day: "Domingo", hours: "10:00 - 16:00" },
  ];

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Olá! Gostaria de agendar um horário na Elite Barber.");
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=${message}`, '_blank');
  };

  const handleDirections = () => {
    const address = encodeURIComponent(`${contactInfo.address}, ${contactInfo.city}, ${contactInfo.cep}`);
    window.open(`https://maps.google.com/?q=${address}`, '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-barbershop-surface">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Visite Nossa <span className="text-barbershop-gold">Barbearia</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Estamos localizados no coração de São Paulo, em um ambiente acolhedor e moderno.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Address Card */}
            <Card className="bg-gradient-card border-barbershop-border">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-barbershop-gold/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-barbershop-gold" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg mb-2">
                      Localização
                    </h3>
                    <p className="text-muted-foreground mb-1">
                      {contactInfo.address}
                    </p>
                    <p className="text-muted-foreground mb-4">
                      {contactInfo.city} - {contactInfo.cep}
                    </p>
                    <Button
                      variant="premium"
                      onClick={handleDirections}
                      className="w-full sm:w-auto"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Ver Rota no Mapa
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Phone Card */}
            <Card className="bg-gradient-card border-barbershop-border">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-barbershop-gold/10 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-barbershop-gold" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg mb-2">
                      Contato Direto
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {contactInfo.phone}
                    </p>
                    <Button
                      variant="hero"
                      onClick={handleWhatsApp}
                      className="w-full sm:w-auto"
                    >
                      💬 WhatsApp
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Working Hours Card */}
            <Card className="bg-gradient-card border-barbershop-border">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-barbershop-gold/10 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-barbershop-gold" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg mb-4">
                      Horário de Funcionamento
                    </h3>
                    <div className="space-y-3">
                      {workingHours.map((schedule, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center"
                        >
                          <span className="text-muted-foreground">
                            {schedule.day}
                          </span>
                          <span className="text-barbershop-gold font-medium">
                            {schedule.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map Placeholder */}
          <div className="lg:sticky lg:top-24 h-fit">
            <Card className="bg-gradient-card border-barbershop-border overflow-hidden">
              <CardContent className="p-0">
                {/* Map Placeholder - Replace with actual map embed */}
                <div className="aspect-square bg-barbershop-dark flex items-center justify-center relative">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-barbershop-gold mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Elite Barber
                    </h3>
                    <p className="text-muted-foreground">
                      Rua Augusta, 1234 - Consolação
                    </p>
                    <Button
                      variant="hero"
                      size="lg"
                      onClick={handleDirections}
                      className="mt-6"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Abrir no Google Maps
                    </Button>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-2 border-barbershop-gold/20 rounded-full" />
                  <div className="absolute bottom-4 right-4 w-12 h-12 border-2 border-barbershop-gold/10 rounded-full" />
                  <div className="absolute top-1/3 right-8 w-6 h-6 border-2 border-barbershop-gold/15 rounded-full" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-barbershop-gold/10 border border-barbershop-gold/20 rounded-lg">
            <span className="text-barbershop-gold font-medium">
              🅿️ Estacionamento disponível • 🚇 Próximo ao metrô Consolação
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;