export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <section className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-b from-primary/10 to-background px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {children}
        {footer && <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>}
      </div>
    </section>
  );
}
