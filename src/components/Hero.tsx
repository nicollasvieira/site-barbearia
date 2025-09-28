import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-barbershop.jpg";
import { useAuth } from "@/hooks/useAuth";

const Hero = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isLoggedIn = !!user;

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Elite Barber Shop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <p className="text-barbershop-gold font-medium text-lg md:text-xl mb-2 tracking-wide">
            REALIZE SEU ESTILO DOS SONHOS
          </p>
        </div>
        
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          SUA BARBEARIA
          <br />
          <span className="text-barbershop-gold">PREMIUM EM SP</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Experiência única em cortes masculinos com o que há de melhor em técnicas tradicionais e modernas.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {isLoggedIn ? (
            <Button
              variant="hero"
              size="xl"
              onClick={() => navigate("/agendamento")}
              className="min-w-[200px]"
            >
              <Calendar className="w-5 h-5" />
              Agendar Agora
            </Button>
          ) : (
            <Button
              variant="hero"
              size="xl"
              onClick={() => navigate("/auth")}
              className="min-w-[200px]"
            >
              Criar Conta
            </Button>
          )}
          
          <Button
            variant="premium"
            size="xl"
            onClick={scrollToContact}
            className="min-w-[200px]"
          >
            Ver Localização
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-barbershop-gold rounded-full" />
            <span>10+ Anos de Experiência</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-barbershop-gold rounded-full" />
            <span>1000+ Clientes Satisfeitos</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-barbershop-gold rounded-full" />
            <span>Localização Premium</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-12 bg-gradient-to-b from-barbershop-gold to-transparent rounded-full" />
      </div>
    </section>
  );
};

export default Hero;