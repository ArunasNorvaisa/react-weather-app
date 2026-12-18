export default function Spinner({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        role="status"
        aria-label="Loading"
        className="size-22 animate-spin rounded-full border-8 border-[rgb(172_57_128/0.25)] border-t-[rgb(172_57_128)]"
      />
    </div>
  );
}
