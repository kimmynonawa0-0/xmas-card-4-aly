import type { ButtonHTMLAttributes, ReactNode } from 'react';

type SketchButtonProps = {
  children: ReactNode;
  variant?: 'solid' | 'ghost';
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

export function SketchButton({
  children,
  variant = 'solid',
  className = '',
  ...props
}: SketchButtonProps) {
  const variantClass = variant === 'ghost' ? 'sketch-button--ghost' : 'sketch-button--solid';

  return (
    <button
      type={props.type ?? 'button'}
      className={`sketch-button ${variantClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
