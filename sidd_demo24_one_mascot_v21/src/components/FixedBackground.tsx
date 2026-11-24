// Solid black fixed backdrop for the entire site.
export default function FixedBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[-1] bg-[#000000]"
      aria-hidden="true"
    />
  );
}
