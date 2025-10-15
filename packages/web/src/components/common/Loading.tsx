

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-3',
    xl: 'h-16 w-16 border-4'
  };

  return (
    <div className={`animate-spin rounded-full border-b-primary-500 border-t-transparent ${sizeClasses[size]} ${className}`} />
  );
}

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = 'Carregando...' }: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm bg-slate-900/50">
      <div className="glass-card p-8 rounded-3xl text-center space-y-4 animate-scale-in">
        <LoadingSpinner size="xl" className="mx-auto" />
        <p className="text-gray-300 text-lg">{message}</p>
      </div>
    </div>
  );
}

interface LoadingCardProps {
  className?: string;
}

export function LoadingCard({ className = '' }: LoadingCardProps) {
  return (
    <div className={`glass-card p-8 rounded-3xl flex items-center justify-center ${className}`}>
      <LoadingSpinner size="lg" />
    </div>
  );
}
