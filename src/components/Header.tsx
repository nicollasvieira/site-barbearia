import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, User, Calendar, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  
  const isLoggedIn = !!user;
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsMenuOpen(false);
  };

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        title: "Erro",
        description: "Erro ao sair da conta",
        variant: "destructive"
      });
    } else {
      toast({
        title: "Sucesso",
        description: "Você foi desconectado"
      });
      navigate('/');
    }
  };

  const navigationItems = [
    { name: "Início", href: "#hero" },
    { name: "Sobre", href: "#sobre" },
    { name: "Serviços", href: "#servicos" },
    { name: "Avaliações", href: "#avaliacoes" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <header className="fixed top-0 w-full bg-barbershop-dark/95 backdrop-blur-md border-b border-barbershop-border z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-heading font-bold text-barbershop-gold">
              Elite Barber
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href.substring(1))}
                className="text-foreground hover:text-barbershop-gold transition-colors duration-200"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <Button
                  variant="hero"
                  size="lg"
                  onClick={() => navigate("/agendamento")}
                >
                  <Calendar className="w-4 h-4" />
                  Agendar Agora
                </Button>
                <Button
                  variant="ghost-gold"
                  size="lg"
                  onClick={() => navigate("/perfil")}
                >
                  <User className="w-4 h-4" />
                  Perfil
                </Button>
                <Button
                  variant="ghost-gold"
                  size="lg"
                  onClick={handleSignOut}
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost-gold"
                  onClick={() => navigate("/auth")}
                >
                  Entrar
                </Button>
                <Button
                  variant="hero"
                  onClick={() => navigate("/auth")}
                >
                  Criar Conta
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isMenuOpen ? "max-h-96 pb-4" : "max-h-0"
          )}
        >
          <nav className="flex flex-col space-y-2 pt-2">
            {navigationItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href.substring(1))}
                className="text-left px-4 py-2 text-foreground hover:text-barbershop-gold hover:bg-barbershop-surface rounded transition-colors"
              >
                {item.name}
              </button>
            ))}
            <div className="border-t border-barbershop-border pt-2 mt-2">
              {isLoggedIn ? (
                <div className="flex flex-col space-y-2 px-4">
                  <Button
                    variant="hero"
                    size="lg"
                    onClick={() => navigate("/agendamento")}
                    className="w-full justify-center"
                  >
                    <Calendar className="w-4 h-4" />
                    Agendar Agora
                  </Button>
                  <Button
                    variant="ghost-gold"
                    onClick={() => navigate("/perfil")}
                    className="w-full justify-center"
                  >
                    <User className="w-4 h-4" />
                    Perfil
                  </Button>
                  <Button
                    variant="ghost-gold"
                    onClick={handleSignOut}
                    className="w-full justify-center"
                  >
                    <LogOut className="w-4 h-4" />
                    Sair
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col space-y-2 px-4">
                  <Button
                    variant="ghost-gold"
                    onClick={() => navigate("/auth")}
                    className="w-full"
                  >
                    Entrar
                  </Button>
                  <Button
                    variant="hero"
                    onClick={() => navigate("/auth")}
                    className="w-full"
                  >
                    Criar Conta
                  </Button>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;