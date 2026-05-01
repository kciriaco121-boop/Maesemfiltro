import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

interface PostCardProps {
  title: string;
  excerpt: string;
  category: string;
  slug: string;
  imageUrl?: string;
  date: string;
}

export default function PostCard({ title, excerpt, category, slug, imageUrl, date }: PostCardProps) {
  return (
    <Link href={`/post/${slug}`}>
      <article className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg cursor-pointer h-full flex flex-col">
        {imageUrl && (
          <div className="w-full h-48 md:h-56 overflow-hidden bg-muted">
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs md:text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              {category}
            </span>
            <span className="text-xs text-muted-foreground">{date}</span>
          </div>
          
          <h3 className="text-lg md:text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          <p className="text-sm md:text-base text-foreground/70 mb-4 line-clamp-3 flex-1">
            {excerpt}
          </p>
          
          <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
            Leia mais
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </article>
    </Link>
  );
}
