import { Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import haircutIcon from "@/assets/service-haircut.png";
import beardIcon from "@/assets/service-beard.png";
import washIcon from "@/assets/service-wash.png";

const Services = () => {
  const services = [
    {
      id: 1,
      name: "Corte Tradicional",
      description: "Corte clássico com acabamento perfeito, usando técnicas tradicionais de barbearia.",
      duration: 45,
      icon: haircutIcon,
    },
    {
      id: 2,
      name: "Barba Completa",
      description: "Aparar, modelar e finalizar a barba com produtos premium e técnicas profissionais.",
      duration: 30,
      icon: beardIcon,
    },
    {
      id: 3,
      name: "Corte + Barba",
      description: "Pacote completo com corte de cabelo e cuidados com a barba para o visual perfeito.",
      duration: 60,
      icon: haircutIcon,
    },
    {
      id: 4,
      name: "Lavagem Premium",
      description: "Lavagem relaxante com produtos de alta qualidade e massagem no couro cabeludo.",
      duration: 20,
      icon: washIcon,
    },
    {
      id: 5,
      name: "Tratamento Capilar",
      description: "Tratamentos especializados para diferentes tipos de cabelo e necessidades específicas.",
      duration: 40,
      icon: washIcon,
    },
    {
      id: 6,
      name: "Bigode Clássico",
      description: "Cuidados especiais para bigode, com modelagem e produtos específicos.",
      duration: 25,
      icon: beardIcon,
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-barbershop-surface">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos <span className="text-barbershop-gold">Serviços</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma gama completa de serviços de barbearia com a mais alta qualidade e atenção aos detalhes.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.id}
              className="bg-gradient-card border-barbershop-border hover:border-barbershop-gold/50 transition-all duration-300 hover:shadow-card-custom group"
            >
              <CardContent className="p-8">
                {/* Service Icon */}
                <div className="mb-6 flex justify-center">
                  <div className="w-16 h-16 bg-barbershop-gold/10 rounded-full flex items-center justify-center group-hover:bg-barbershop-gold/20 transition-colors">
                    <img
                      src={service.icon}
                      alt={service.name}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                </div>

                {/* Service Info */}
                <div className="text-center">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                    {service.name}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Duration */}
                  <div className="flex items-center justify-center gap-2 text-barbershop-gold">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">{service.duration} min</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            Todos os serviços incluem consulta personalizada e produtos premium
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-barbershop-gold/10 border border-barbershop-gold/20 rounded-lg">
            <span className="text-barbershop-gold font-medium">
              📞 Entre em contato para mais informações sobre nossos pacotes especiais
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;