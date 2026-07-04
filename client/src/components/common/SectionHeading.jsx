export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="eyebrow text-coral-600">{eyebrow}</p>
      <h2 className="display-text mt-5 text-4xl leading-none text-ink-950 sm:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-8 text-ink-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
