'use client';

interface StatsCardProps {
  value: number | string;
  label: string;
  variant?: 'default' | 'blue' | 'green' | 'purple';
}

export default function StatsCard({
  value,
  label,
  variant = 'default',
}: StatsCardProps) {
  const variantClasses = {
    default: 'bg-white text-gray-900',
    blue: 'bg-gradient-to-br from-blue-500 to-blue-600 text-white',
    green: 'bg-gradient-to-br from-green-500 to-green-600 text-white',
    purple: 'bg-gradient-to-br from-purple-500 to-purple-600 text-white',
  };

  const labelClasses = {
    default: 'text-gray-600',
    blue: 'text-blue-100',
    green: 'text-green-100',
    purple: 'text-purple-100',
  };

  return (
    <div
      className={`${variantClasses[variant]} rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow`}
    >
      <div className="text-2xl font-bold" suppressHydrationWarning>
        {value}
      </div>
      <div className={`text-sm ${labelClasses[variant]}`}>{label}</div>
    </div>
  );
}
