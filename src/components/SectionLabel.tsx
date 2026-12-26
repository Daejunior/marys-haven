export default function SectionLabel({
  children,
  tone = 'dark',
}: {
  children: React.ReactNode;
  tone?: 'dark' | 'light';
}) {
  const color = tone === 'light' ? 'text-gold' : 'text-forest';
  return (
    <div className={`flex items-center gap-4 text-[11px] uppercase tracking-ultra font-medium ${color}`}>
      <span
        className={`inline-block h-px w-8 ${
          tone === 'light' ? 'bg-gold/60' : 'bg-forest/40'
        }`}
      />
      {children}
    </div>
  );
}