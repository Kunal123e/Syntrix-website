interface SampleDataTagProps {
  label?: string
  className?: string
}

export function SampleDataTag({ label = 'Sample data', className = '' }: SampleDataTagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#666666] bg-[#070707] px-3 py-1 font-mono-label text-[10px] text-[#E5E5E5] ${className}`}
    >
      <span className="h-1 w-1 rounded-full bg-[#E5E5E5]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}
