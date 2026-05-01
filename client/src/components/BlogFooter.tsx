import { Link } from "wouter";
import { Heart } from "lucide-react";

export default function BlogFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-primary mb-4">Mãe sem Filtro</h3>
            <p className="text-sm text-foreground/70">
              A maternidade como ela realmente é — com caos, amor e soluções que funcionam.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-foreground/70 hover:text-primary transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-foreground/70 hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-foreground/70 hover:text-primary transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-foreground/70 hover:text-primary transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Categorias</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog?category=rotina-real" className="text-foreground/70 hover:text-primary transition-colors">
                  Rotina Real
                </Link>
              </li>
              <li>
                <Link href="/blog?category=organizacao" className="text-foreground/70 hover:text-primary transition-colors">
                  Organização
                </Link>
              </li>
              <li>
                <Link href="/blog?category=achadinhos" className="text-foreground/70 hover:text-primary transition-colors">
                  Achadinhos
                </Link>
              </li>
              <li>
                <Link href="/blog?category=brincadeiras" className="text-foreground/70 hover:text-primary transition-colors">
                  Brincadeiras
                </Link>
              </li>
              <li>
                <Link href="/blog?category=festinhas" className="text-foreground/70 hover:text-primary transition-colors">
                  Festinhas
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Conecte-se</h4>
            <p className="text-sm text-foreground/70 mb-4">
              Quer conversar sobre maternidade real? Envie uma mensagem!
            </p>
            <Link href="/contato" className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors">
              Enviar Mensagem
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-foreground/60 flex items-center gap-2">
              Feito com <Heart className="w-4 h-4 text-primary fill-primary" /> para mães reais
            </p>
            <p className="text-sm text-foreground/60">
              © {currentYear} Mãe sem Filtro. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
