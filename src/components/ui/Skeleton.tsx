import React from 'react';

interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
}

export default function Skeleton({
  width = '100%',
  height = '100%',
  borderRadius = 'var(--radius-sm)',
  className = ''
}: SkeletonProps) {
  const shimmerStyle = `
    @keyframes shimmer {
      100% {
        transform: translateX(100%);
      }
    }
  `;

  return (
    <>
      <style>{shimmerStyle}</style>
      <div 
        className={className}
        style={{
          width,
          height,
          borderRadius,
          background: 'rgba(148, 163, 184, 0.06)',
          position: 'relative',
          overflow: 'hidden',
          display: 'inline-block'
        }}
      >
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          transform: 'translateX(-100%)',
          backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.03) 20%, rgba(255,255,255,0.06) 60%, rgba(255,255,255,0) 100%)',
          animation: 'shimmer 1.5s infinite',
          zIndex: 1
        }} />
      </div>
    </>
  );
}
