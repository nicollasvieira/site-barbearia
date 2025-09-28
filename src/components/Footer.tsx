import { Link } from "react-router-dom";
import { Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/elitebarber",
    },
    {
      name: "Facebook", 
      icon: Facebook,
      url: "https://facebook.com/elitebarber",
    },
  ];

  const quickLinks = [
    { name: "Início", href: "#hero" },
    { name: "Serviços", href: "#servicos" },
    { name: "Avaliações", href: "#avaliacoes" },
    { name: "Contato", href: "#contato" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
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
    <footer className="bg-barbershop-dark border-t border-barbershop-border">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="text-2xl font-heading font-bold text-barbershop-gold">
                Elite Barber
              </div>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Sua barbearia premium em São Paulo. Oferecemos os melhores serviços 
              com profissionais qualificados e produtos de primeira linha.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-barbershop-surface border border-barbershop-border rounded-full flex items-center justify-center text-muted-foreground hover:text-barbershop-gold hover:border-barbershop-gold/50 transition-all duration-300"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href.substring(1))}
                    className="text-muted-foreground hover:text-barbershop-gold transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-barbershop-gold mt-0.5 flex-shrink-0" />
                <div className="text-muted-foreground">
                  <p>Rua Augusta, 1234</p>
                  <p>Consolação - São Paulo - SP</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-barbershop-gold flex-shrink-0" />
                <span className="text-muted-foreground">(11) 99999-9999</span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="font-semibold text-foreground mb-6">Funcionamento</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-barbershop-gold mt-0.5 flex-shrink-0" />
                <div className="text-muted-foreground text-sm">
                  <p className="mb-1">Seg - Sex: 09:00 - 20:00</p>
                  <p className="mb-1">Sábado: 08:00 - 18:00</p>
                  <p>Domingo: 10:00 - 16:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-barbershop-border py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-muted-foreground text-sm">
              © 2024 Elite Barber. Todos os direitos reservados.
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <Link
                to="/privacidade"
                className="text-muted-foreground hover:text-barbershop-gold transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link
                to="/termos"
                className="text-muted-foreground hover:text-barbershop-gold transition-colors"
              >
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;