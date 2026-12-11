import { motion } from 'framer-motion';

export function ToggleSwitch({
  checked,
  onChange,
  label,
  disabled = false,
  accentColor = '#38BDF8',
  size = 'md',
}) {
  const isSmall = size === 'sm';
  const trackW = isSmall ? 'w-10 h-5' : 'w-12 h-6';
  const knobSize = isSmall ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const translateX = isSmall ? (checked ? 20 : 2) : checked ? 26 : 3;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onChange(!checked);
      }}
      className={`relative inline-flex items-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${trackW} ${
        disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
      }`}
      style={{
        backgroundColor: checked ? accentColor : 'rgba(148, 163, 184, 0.24)',
      }}
    >
      <motion.span
        initial={false}
        animate={{ x: translateX }}
        transition={{ type: 'spring', stiffness: 520, damping: 32 }}
        className={`inline-block rounded-full bg-[#F8FAFC] shadow-sm ${knobSize}`}
      />
    </button>
  );
}
