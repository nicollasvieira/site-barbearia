import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Carlos Silva",
      rating: 5,
      comment: "Excelente profissional! Sempre saio satisfeito com o corte. Ambiente muito agradável e atendimento top.",
      date: "Há 2 semanas",
      avatar: "CS",
    },
    {
      id: 2,
      name: "Roberto Santos",
      rating: 5,
      comment: "A melhor barbearia da região! Profissionais qualificados e produtos de primeira qualidade. Recomendo!",
      date: "Há 1 mês",
      avatar: "RS",
    },
    {
      id: 3,
      name: "André Costa",
      rating: 5,
      comment: "Atendimento excepcional desde a recepção até o corte final. Sempre marco com antecedência porque vale a pena.",
      date: "Há 3 semanas",
      avatar: "AC",
    },
    {
      id: 4,
      name: "Fernando Lima",
      rating: 5,
      comment: "Local impecável, barbeiros experientes e resultado sempre perfeito. Virei cliente fiel!",
      date: "Há 1 semana",
      avatar: "FL",
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating
            ? "fill-barbershop-gold text-barbershop-gold"
            : "text-muted-foreground"
        }`}
      />
    ));
  };

  return (
    <section id="avaliacoes" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            O Que Nossos <span className="text-barbershop-gold">Clientes Dizem</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A satisfação dos nossos clientes é nossa maior recompensa. Confira alguns depoimentos.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {reviews.map((review) => (
            <Card
              key={review.id}
              className="bg-gradient-card border-barbershop-border hover:border-barbershop-gold/50 transition-all duration-300 hover:shadow-card-custom"
            >
              <CardContent className="p-8">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-barbershop-gold rounded-full flex items-center justify-center font-semibold text-barbershop-dark">
                    {review.avatar}
                  </div>
                  
                  {/* Name and Date */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg">
                      {review.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {review.date}
                    </p>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>

                {/* Comment */}
                <blockquote className="text-muted-foreground leading-relaxed italic">
                  "{review.comment}"
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-barbershop-gold mb-2">4.9</div>
            <div className="flex justify-center gap-1 mb-2">
              {renderStars(5)}
            </div>
            <p className="text-muted-foreground">Avaliação Média</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-barbershop-gold mb-2">500+</div>
            <p className="text-muted-foreground">Avaliações Positivas</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-barbershop-gold mb-2">98%</div>
            <p className="text-muted-foreground">Clientes Satisfeitos</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;