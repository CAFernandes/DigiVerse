import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', hover = true, glow = false, onClick }: CardProps) {
  return (
    <div
      className={`glass-card rounded-3xl ${hover ? 'hover:scale-[1.02] cursor-pointer' : ''} ${
        glow ? 'hover:shadow-neon' : ''
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

interface GlassContainerProps {
  children: ReactNode;
  className?: string;
  variant?: 'light' | 'dark';
}

export function GlassContainer({ children, className = '', variant = 'dark' }: GlassContainerProps) {
  const variantClass = variant === 'light' ? 'glass' : 'glass-dark';

  return <div className={`${variantClass} rounded-2xl p-6 ${className}`}>{children}</div>;
}

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Badge({ children, variant = 'primary', size = 'md', className = '' }: BadgeProps) {
  const variantClasses = {
    primary: 'text-primary-300 border-primary-500/30 bg-primary-500/10',
    secondary: 'text-secondary-300 border-secondary-500/30 bg-secondary-500/10',
    success: 'text-green-300 border-green-500/30 bg-green-500/10',
    warning: 'text-yellow-300 border-yellow-500/30 bg-yellow-500/10',
    danger: 'text-red-300 border-red-500/30 bg-red-500/10',
    info: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10'
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2'
  };

  return (
    <span className={`inline-block rounded-full glass border ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
      {children}
    </span>
  );
}

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = ''
}: ButtonProps) {
  const baseClasses = 'font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white hover:shadow-lg hover:shadow-primary-500/50',
    secondary:
      'bg-gradient-to-r from-secondary-500 to-purple-500 hover:from-secondary-600 hover:to-purple-600 text-white hover:shadow-lg hover:shadow-secondary-500/50',
    outline:
      'border-2 border-primary-500/50 text-primary-400 hover:bg-primary-500/10 hover:border-primary-400',
    ghost: 'text-gray-300 hover:bg-white/5 hover:text-white',
    danger: 'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 hover:border-red-400'
  };

  const sizeClasses = {
    sm: 'text-sm px-3 py-2',
    md: 'text-base px-4 py-3',
    lg: 'text-lg px-6 py-4'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {loading ? (
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
          Carregando...
        </div>
      ) : (
        children
      )}
    </button>
  );
}
