import { Heart } from "lucide-react";

interface AffiliateBlockProps {
  title: string;
  description?: string;
  position?: number;
}

export default function AffiliateBlock({ title, description, position }: AffiliateBlockProps) {
  return (
    <div className="bg-secondary/30 border-2 border-dashed border-primary/30 rounded-lg p-6 md:p-8 my-8">
      <div className="flex items-start gap-4">
        <Heart className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
        <div className="flex-1">
          <h4 className="text-lg md:text-xl font-bold text-primary mb-2">{title}</h4>
          {description && (
            <p className="text-foreground/80 text-sm md:text-base mb-4">{description}</p>
          )}
          <div className="bg-background border border-border rounded p-4 text-center text-muted-foreground text-sm">
            <p className="font-medium">🔗 Espaço reservado para link de afiliado</p>
            <p className="text-xs mt-1">Clique aqui para acessar o produto recomendado</p>
          </div>
        </div>
      </div>
    </div>
  );
}
