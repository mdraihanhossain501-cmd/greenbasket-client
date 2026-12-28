export default function PageHeader({ title, description, action }) {
  return (
    <div className="mb-8 flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="mt-1.5 hidden h-8 w-1.5 rounded-full bg-gradient-to-b from-primary to-emerald-700 sm:block" />
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}
