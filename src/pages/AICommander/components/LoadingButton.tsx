import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface LoadingButtonProps {
  onClick: () => void;
  isLoading: boolean;
  isDisabled?: boolean;
  icon: React.ReactNode;
  label: string;
  loadingLabel: string;
  variant?: 'secondary' | 'primary' | 'alert' | 'dark';
  className?: string;
}

export const LoadingButton: React.FC<LoadingButtonProps> = ({
  onClick,
  isLoading,
  isDisabled = false,
  icon,
  label,
  loadingLabel,
  variant = 'secondary',
  className = '',
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md border border-emerald-500/20';
      case 'alert':
        return 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white shadow-md border border-amber-500/20';
      case 'dark':
        return 'bg-[#111827] hover:bg-[#1E293B] text-white shadow-xs border border-[#374151]';
      default:
        return 'bg-[#F6F7FB] hover:bg-[#E5E7EB]/80 border border-[#E5E7EB] text-[#111827] shadow-2xs';
    }
  };

  return (
    <motion.button
      whileHover={isDisabled || isLoading ? {} : { scale: 1.015 }}
      whileTap={isDisabled || isLoading ? {} : { scale: 0.97 }}
      onClick={onClick}
      disabled={isDisabled || isLoading}
      className={`px-3.5 sm:px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed select-none ${getVariantClasses()} ${className}`}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-emerald-500 shrink-0" />
          <span className="font-mono">{loadingLabel}</span>
        </>
      ) : (
        <>
          {icon}
          <span>{label}</span>
        </>
      )}
    </motion.button>
  );
};
