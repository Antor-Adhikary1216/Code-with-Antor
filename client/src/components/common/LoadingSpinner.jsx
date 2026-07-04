export default function LoadingSpinner({ label = "Loading" }) {
  return (
    <div className="flex min-h-64 items-center justify-center gap-3 bg-ink-950 pt-24 text-white/60">
      <span
        className="h-5 w-5 animate-spin rounded-full border-2 border-white/15 border-t-acid-400"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
