export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  align = 'left',
  rightSlot = null,
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCentered ? '' : 'max-w-2xl'}>
        {eyebrow && (
          <p className="text-xs font-medium tracking-wider text-[#38BDF8] mb-2">{eyebrow}</p>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.15]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">{subtitle}</p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
