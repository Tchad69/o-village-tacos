const styles: Record<string, string> = {
  Végé: "bg-green-600",
  Spicy: "bg-red-600",
};

export default function TagBubble({ label }: { label: string }) {
  return (
    <span
      className={`absolute bottom-1 right-1 z-10 rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow ${
        styles[label] ?? "bg-ink/80"
      }`}
    >
      {label === "Spicy" ? "🌶️ Spicy" : label === "Végé" ? "🌱 Végé" : label}
    </span>
  );
}
