/** Stands in for the screenshots of a project that may not be shown publicly. */
export default function PrivateCover({ name }: { name: string }) {
  return (
    <span className="@container absolute inset-0 block bg-ink text-paper">
      <span className="absolute inset-0 flex flex-col justify-between p-[6cqw]">
        <span className="text-[max(0.7rem,2.6cqw)] font-semibold">Tampilannya tidak dipublikasikan</span>
        <span className="font-display text-[15cqw] leading-none">{name}</span>
      </span>
    </span>
  );
}
