interface DisclaimerBannerProps {
  eyebrow?: string
  text: string
  className?: string
}

export function DisclaimerBanner({
  eyebrow = 'Notice',
  text,
  className = '',
}: DisclaimerBannerProps) {
  return (
    <div
      role="note"
      className={`rounded-[16px] border border-[#3A3A3A] bg-[#070707] px-5 py-4 md:px-6 md:py-5 ${className}`}
    >
      <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-1">{eyebrow}</p>
      <p className="text-[14px] md:text-[15px] leading-relaxed text-[#E5E5E5]">{text}</p>
    </div>
  )
}
