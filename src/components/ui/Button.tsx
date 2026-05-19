import type { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function Button({ variant = 'secondary', className = '', ...props }: ButtonProps) {
  const variants = {
    primary: 'bg-primary text-primary-foreground shadow-sm hover:-translate-y-px',
    secondary: 'bg-surface-2 border border-border text-foreground shadow-sm hover:-translate-y-px',
    ghost: 'text-muted-foreground hover:bg-surface-1 hover:text-foreground',
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-[9px] px-3.5 py-2 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
