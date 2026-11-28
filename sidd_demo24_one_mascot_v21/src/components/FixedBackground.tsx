import ApeRippleBackground from './ApeRippleBackground';

interface FixedBackgroundProps {
  accentColor?: string;
}

// Full-viewport ApeChain concentric topographic ripple shader backdrop.
export default function FixedBackground({ accentColor = '#0054FA' }: FixedBackgroundProps) {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[-1] bg-[#000000] overflow-hidden"
      aria-hidden="true"
    >
      <ApeRippleBackground accentColor={accentColor} />
    </div>
  );
}
