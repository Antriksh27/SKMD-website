import Link from 'next/link';

interface BreadcrumbBarProps {
  items: { label: string; href?: string }[];
  className?: string;
}

const BreadcrumbBar = ({ items, className = '' }: BreadcrumbBarProps) => {
  return (
    <nav aria-label="Breadcrumb" className={`flex text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase font-bold text-foreground/60 ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <li key={index} className="flex items-center">
              {item.href ? (
                <Link href={item.href} className="py-0.5 hover:text-accent transition-colors duration-300">
                  {item.label}
                </Link>
              ) : (
                <span className="text-accent">{item.label}</span>
              )}
              
              {!isLast && (
                <span className="ml-2 text-foreground/30" aria-hidden="true">/</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default BreadcrumbBar;
