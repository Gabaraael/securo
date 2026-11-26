// frontend/src/components/page-header.tsx
interface PageHeaderProps {
  section: string
  title: string
  description?: string
  action?: React.ReactNode
}

export function PageHeader({ section, title, description, action }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-0.5 text-xs font-medium text-muted-foreground">
          {section}
        </p>
        <h1
          className="text-2xl font-semibold tracking-tight text-foreground"
          style={{ fontFamily: 'var(--app-display, Fraunces, Georgia, serif)' }}
        >
          {title}
        </h1>
        {description && (
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  )
}
