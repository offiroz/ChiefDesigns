import Link from 'next/link'
import type { ComponentProps } from 'react'

/*
 * כפתורים לפי מערכת העיצוב של Chief Studios:
 *
 *   primary   — מילוי accent-text + טקסט on-accent      → 6.8:1 (בהיר), 8.4:1 (כהה)
 *   turquoise — מילוי brand-turquoise + טקסט brand-navy → 6.3:1. לפס הנייבי.
 *   inverse   — קו לבן על הפס הנייבי                     → לבן על #273E47, 11.3:1
 *
 * אין מילוי brand-fuchsia: עליו שום טקסט קטן לא עובר AA.
 */

export const buttonVariants = {
  primary: 'bg-accent-text text-on-accent hover:opacity-90',
  turquoise: 'bg-brand-turquoise text-brand-navy hover:opacity-90',
  inverse: 'border border-white/40 text-on-inverse hover:bg-white/10',
} as const

const sizes = {
  md: 'px-5 py-2.5 text-body',
  lg: 'px-6 py-3 text-lede',
} as const

export const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-sm font-display font-semibold ' +
  'transition-[opacity,background-color] duration-200 min-h-[44px]' // 44px — יעד מגע מינימלי

type Props = {
  variant?: keyof typeof buttonVariants
  size?: keyof typeof sizes
} & ComponentProps<typeof Link>

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: Props) {
  return (
    <Link
      className={`${buttonBase} ${buttonVariants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}
