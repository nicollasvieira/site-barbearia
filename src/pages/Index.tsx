import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <Header />
      <main>
        <Hero />
        <section id="sobre" className="py-20 bg-barbershop-surface">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-8">
              Sobre a <span className="text-barbershop-gold">Elite Barber</span>
            </h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                Com mais de 10 anos de tradição, a Elite Barber combina técnicas clássicas 
                de barbearia com o que há de mais moderno em cuidados masculinos. Nossa equipe 
                de profissionais experientes está comprometida em oferecer a melhor experiência 
                em cortes, barbas e tratamentos capilares.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Localizada no coração de São Paulo, nossa barbearia premium oferece um ambiente 
                sofisticado e acolhedor, onde cada detalhe é pensado para garantir sua satisfação 
                e bem-estar.
              </p>
            </div>
          </div>
        </section>
        <Services />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
