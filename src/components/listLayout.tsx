const MAX_WIDTH = {
  sm: "max-w-4xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
} as const;

interface ListLayoutProps {
  title: string;
  total: number;
  singularLabel?: string;
  pluralLabel?: string;
  action?: React.ReactNode;
  filters?: React.ReactNode;
  pagination?: React.ReactNode;
  empty?: React.ReactNode;
  bordered?: boolean;
  children: React.ReactNode;
  maxWidth?: keyof typeof MAX_WIDTH;
}

export function ListLayout({
  title,
  total,
  singularLabel,
  pluralLabel,
  action,
  filters,
  pagination,
  empty = "Nothing here yet.",
  bordered = true,
  children,
  maxWidth = "md",
}: ListLayoutProps) {
  const plural =
    pluralLabel ?? (singularLabel ? `${singularLabel}s` : undefined);
  const countText = singularLabel
    ? `${total} ${total === 1 ? singularLabel : plural}`
    : String(total);

  return (
    <div
      className={`${MAX_WIDTH[maxWidth]} mx-auto w-full px-4 py-10 flex flex-col gap-6`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          <p className="text-xs text-muted-foreground">{countText}</p>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      {filters && <div className="flex flex-col gap-3">{filters}</div>}

      {total === 0 ? (
        <div className="text-sm text-muted-foreground">{empty}</div>
      ) : bordered ? (
        <div className="flex flex-col divide-y divide-border rounded-lg border border-border overflow-hidden">
          {children}
        </div>
      ) : (
        children
      )}

      {pagination}
    </div>
  );
}

export function ListRow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 px-3 py-2.5 bg-card ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
