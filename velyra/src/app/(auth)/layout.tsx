export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-[#c8a97e]/5 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#c8a97e]/3 blur-[100px]" />
      </div>

      {/* Logo */}
      <div className="relative z-10 mb-8">
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#c8a97e] to-[#a68b5b]">
            <span className="text-lg font-bold text-black">V</span>
          </div>
          <span className="font-display text-2xl font-bold tracking-tight text-gradient-gold">
            VELYRA
          </span>
        </a>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-4">
        {children}
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-8 text-center text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} VELYRA. Alle Rechte vorbehalten.</p>
      </div>
    </div>
  );
}
