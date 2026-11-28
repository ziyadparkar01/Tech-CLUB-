import BackgroundLines from './BackgroundLines';

// Solid black fixed backdrop with Aceternity-style animated BackgroundLines across the entire site.
export default function FixedBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[-1] bg-[#000000] overflow-hidden"
      aria-hidden="true"
    >
      <BackgroundLines duration={9} />
    </div>
  );
}
