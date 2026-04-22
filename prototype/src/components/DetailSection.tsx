interface DetailSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function DetailSection({ title, children }: DetailSectionProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#707070' }}>
        {title}
      </p>
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#202020' }}>
        {children}
      </div>
    </div>
  );
}
