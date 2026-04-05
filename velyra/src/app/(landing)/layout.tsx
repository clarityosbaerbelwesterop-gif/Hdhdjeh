export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="landing-page bg-white text-neutral-900 antialiased">
      {children}
    </div>
  );
}
