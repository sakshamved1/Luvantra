export default function Badge({ children, variant = 'pill', className = '' }) {
  const styles =
    variant === 'pill'
      ? 'bg-white/95 text-ink shadow-sm border border-gray-100'
      : 'bg-primary-light text-primary';

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
