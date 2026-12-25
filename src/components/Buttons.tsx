import type { ReactNode, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

interface BaseProps {
  children: ReactNode
  className?: string
  size?: 'sm' | 'md'
}

interface LinkProps extends BaseProps {
  to: string
  href?: never
  onClick?: () => void
}

interface AnchorProps extends BaseProps {
  href: string
  to?: never
  onClick?: () => void
}

interface NativeButtonProps extends BaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  to?: never
  href?: never
}

type ButtonProps = LinkProps | AnchorProps | NativeButtonProps

const sizeClasses = {
  sm: 'px-4 py-2 text-[13px]',
  md: 'px-6 py-3 text-[14px]',
}

export function PrimaryButton(props: ButtonProps) {
  const { children, className = '', size = 'md' } = props
  const classes = `inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)] font-medium tracking-[-0.01em] btn-primary-glow cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none ${sizeClasses[size]} ${className}`

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    )
  }
  if ('href' in props && props.href) {
    return (
      <a href={props.href} onClick={props.onClick} className={classes}>
        {children}
      </a>
    )
  }
  const { size: _s, className: _c, children: _ch, ...rest } = props as NativeButtonProps
  return (
    <button type={rest.type ?? 'button'} {...rest} className={classes}>
      {children}
    </button>
  )
}

export function SecondaryButton(props: ButtonProps) {
  const { children, className = '', size = 'md' } = props
  const classes = `inline-flex items-center justify-center gap-2 rounded-full bg-transparent text-[#F5F5F5] font-medium tracking-[-0.01em] btn-secondary-arc cursor-pointer whitespace-nowrap disabled:opacity-45 disabled:pointer-events-none ${sizeClasses[size]} ${className}`

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </Link>
    )
  }
  if ('href' in props && props.href) {
    return (
      <a href={props.href} onClick={props.onClick} className={classes}>
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </a>
    )
  }
  const { size: _s, className: _c, children: _ch, ...rest } = props as NativeButtonProps
  return (
    <button type={rest.type ?? 'button'} {...rest} className={classes}>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  )
}
