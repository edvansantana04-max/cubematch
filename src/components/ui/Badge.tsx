import React from 'react';

interface BadgeProps {
  label: string;
  variant?: 'approved' | 'declined' | 'pending' | 'referred' | 'investigating' | 'processing' | 'clear' | 'flagged' | 'blocked' | 'success' | 'danger' | 'warning' | 'info';
  className?: string;
}

export default function Badge({ label, variant = 'pending', className = '' }: BadgeProps) {
  const labelText = label.replace('-', ' ');
  return (
    <span className={`status-badge ${variant} ${className}`}>
      {variant === 'investigating' || variant === 'processing' ? (
        <span className="pulse-dot" style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: 'currentColor',
          display: 'inline-block',
          marginRight: '6px',
          animation: 'pulse 1.5s infinite'
        }} />
      ) : null}
      {labelText}
    </span>
  );
}
