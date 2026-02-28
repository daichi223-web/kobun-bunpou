/**
 * Renders text with **emphasis** markers highlighted in color.
 * Usage: <RichText text="This is **important** text" />
 */
export function RichText({
  text,
  emphasisClass,
}: {
  text: string;
  emphasisClass?: string;
}) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  if (parts.length === 1) return <>{text}</>;
  const cls = emphasisClass ?? "bg-kin/20 text-sumi font-bold px-0.5 rounded-sm";
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className={cls}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
