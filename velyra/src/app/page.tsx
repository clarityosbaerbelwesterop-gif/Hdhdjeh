export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-6xl font-bold tracking-tight">
          <span className="text-gradient-gold">VELYRA</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Next-Generation AI-Native Enterprise Resource Planning
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="h-2 w-2 rounded-full bg-[#c8a97e] animate-pulse" />
          <span className="text-sm text-muted-foreground">
            System wird initialisiert...
          </span>
        </div>
      </div>
    </div>
  );
}
