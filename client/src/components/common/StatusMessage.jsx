const styles = {
  error: "border-red-200 bg-red-50 text-red-700",
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  info: "border-violet-200 bg-violet-50 text-violet-800",
};

export default function StatusMessage({ type = "info", children }) {
  if (!children) {
    return null;
  }

  return (
    <p
      className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${styles[type]}`}
    >
      {children}
    </p>
  );
}
