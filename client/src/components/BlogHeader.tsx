import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function BlogHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <h1 className="text-2xl md:text-3xl font-bold text-primary">Mãe sem Filtro</h1>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-primary transition-colors">
            Início
          </Link>
          <Link href="/blog?category=rotina-real" className="text-foreground hover:text-primary transition-colors">
            Rotina Real
          </Link>
          <Link href="/blog?category=organizacao" className="text-foreground hover:text-primary transition-colors">
            Organização
          </Link>
          <Link href="/blog?category=achadinhos" className="text-foreground hover:text-primary transition-colors">
            Achadinhos
          </Link>
          <Link href="/blog?category=brincadeiras" className="text-foreground hover:text-primary transition-colors">
            Brincadeiras
          </Link>
          <Link href="/blog?category=festinhas" className="text-foreground hover:text-primary transition-colors">
            Festinhas
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/sobre">
            <Button variant="ghost">Sobre</Button>
          </Link>
          <Link href="/contato">
            <Button className="bg-primary hover:bg-primary/90">Contato</Button>
          </Link>
        </div>
      </nav>
    </header>
  );
}
