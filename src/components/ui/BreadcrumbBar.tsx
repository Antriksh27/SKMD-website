import Link from 'next/link';

interface BreadcrumbBarProps {
  items: { label: string; href?: string }[];
  className?: string;
}

const BreadcrumbBar = ({ items, className = '' }: BreadcrumbBarProps) => {
  return (
    <nav className={`flex text-[10px] tracking-[0.2em] uppercase font-bold text-background/50 ${className}`}>
      <ol className="flex items-center space-x-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          
          return (
            <li key={index} className="flex items-center">
              {item.href ? (
                <Link href={item.href} className="hover:text-accent transition-colors duration-300">
                  {item.label}
                </Link>
              ) : (
                <span className="text-accent">{item.label}</span>
              )}
              
              {!isLast && (
                <span className="mx-2 text-background/30">/</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default BreadcrumbBar;
