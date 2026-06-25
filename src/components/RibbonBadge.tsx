export default function RibbonBadge({ text = "BANGER" }: { text?: string }) {
  const segment = `${text} ★ `;
  const repeated = segment.repeat(6);

  return (
    <div className="pointer-events-none absolute left-0 top-0 z-10 h-28 w-28 overflow-hidden">
      <div
        className="absolute left-[-34px] top-[30px] w-[150px] overflow-hidden bg-brand py-1.5 shadow-md"
        style={{ transform: "rotate(-45deg)" }}
      >
        <div className="animate-ribbon flex w-max whitespace-nowrap text-[10px] font-extrabold tracking-wide text-white">
          <span>{repeated}</span>
          <span>{repeated}</span>
        </div>
      </div>
    </div>
  );
}
