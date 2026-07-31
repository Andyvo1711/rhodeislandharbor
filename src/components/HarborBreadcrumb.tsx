import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface HarborBreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function HarborBreadcrumb({ items }: HarborBreadcrumbProps) {
  const full = [{ label: "Harbor", href: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1 label-caps text-[11px] text-ink-soft">
        {full.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1">
            {index > 0 && <span className="text-brick">&bull;</span>}
            {item.href && index < full.length - 1 ? (
              <Link href={item.href} className="hover:text-brick">
                {item.label}
              </Link>
            ) : (
              <span className={index === full.length - 1 ? "text-ink" : ""}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
