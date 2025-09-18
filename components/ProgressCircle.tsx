'use client';

import { motion } from 'framer-motion';

interface ProgressCircleProps {
  progress: number;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  showPercentage?: boolean;
}

export function ProgressCircle({ 
  progress, 
  size = 'md', 
  color = 'from-blue-400 to-blue-600',
  showPercentage = false 
}: ProgressCircleProps) {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };
  
  const strokeWidths = {
    sm: 3,
    md: 4,
    lg: 6,
  };
  
  const radius = {
    sm: 18,
    md: 24,
    lg: 36,
  };
  
  const circumference = 2 * Math.PI * radius[size];
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`relative ${sizeClasses[size]}`}>
      <svg
        className="transform -rotate-90 w-full h-full"
        viewBox={`0 0 ${radius[size] * 2 + strokeWidths[size] * 2} ${radius[size] * 2 + strokeWidths[size] * 2}`}
      >
        {/* Background Circle */}
        <circle
          cx={radius[size] + strokeWidths[size]}
          cy={radius[size] + strokeWidths[size]}
          r={radius[size]}
          stroke="currentColor"
          strokeWidth={strokeWidths[size]}
          fill="transparent"
          className="text-gray-200"
        />
        
        {/* Progress Circle */}
        <motion.circle
          cx={radius[size] + strokeWidths[size]}
          cy={radius[size] + strokeWidths[size]}
          r={radius[size]}
          stroke="url(#gradient)"
          strokeWidth={strokeWidths[size]}
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        
        {/* Gradient Definition */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" className="text-blue-400" stopColor="currentColor" />
            <stop offset="100%" className="text-blue-600" stopColor="currentColor" />
          </linearGradient>
        </defs>
      </svg>
      
      {showPercentage && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold text-gray-700">
            {Math.round(progress)}%
          </span>
        </div>
      )}
    </div>
  );
}
