'use client';

import React from 'react';

interface Step {
  label: string;
  description?: string;
  status: 'pending' | 'active' | 'completed' | 'error';
}

interface ProgressBarProps {
  steps: Step[];
  currentStepIndex: number;
}

export default function ProgressBar({ steps, currentStepIndex }: ProgressBarProps) {
  return (
    <div style={{ width: '100%', padding: '10px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', marginBottom: '24px' }}>
        {/* Progress Line */}
        <div style={{
          position: 'absolute',
          top: '14px',
          left: '0',
          right: '0',
          height: '2px',
          background: 'rgba(148, 163, 184, 0.08)',
          zIndex: 1
        }} />
        
        {/* Active Fill Line */}
        <div style={{
          position: 'absolute',
          top: '14px',
          left: '0',
          width: `${(currentStepIndex / Math.max(steps.length - 1, 1)) * 100}%`,
          height: '2px',
          background: 'var(--accent-blue)',
          transition: 'width 0.4s ease',
          zIndex: 2
        }} />

        {steps.map((step, idx) => {
          const isCompleted = idx < currentStepIndex || step.status === 'completed';
          const isActive = idx === currentStepIndex || step.status === 'active';
          const isError = step.status === 'error';
          
          let circleBg = 'var(--bg-tertiary)';
          let circleBorder = 'var(--border-color)';
          let circleColor = 'var(--text-muted)';
          
          if (isCompleted) {
            circleBg = 'var(--accent-blue)';
            circleBorder = 'var(--accent-blue)';
            circleColor = '#ffffff';
          } else if (isActive) {
            circleBg = 'var(--bg-primary)';
            circleBorder = 'var(--accent-blue)';
            circleColor = 'var(--accent-blue)';
          } else if (isError) {
            circleBg = 'var(--danger)';
            circleBorder = 'var(--danger)';
            circleColor = '#ffffff';
          }

          return (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10, flex: 1 }}>
              {/* Step Circle */}
              <div style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                background: circleBg,
                border: `2px solid ${circleBorder}`,
                color: circleColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: '700',
                transition: 'all 0.3s ease',
                boxShadow: isActive ? '0 0 15px rgba(59, 130, 246, 0.3)' : 'none'
              }}>
                {isCompleted ? '✓' : idx + 1}
              </div>
              
              {/* Label */}
              <span style={{
                marginTop: '10px',
                fontSize: '12px',
                fontWeight: isActive || isCompleted ? '600' : '500',
                color: isActive ? 'var(--text-primary)' : isCompleted ? 'var(--text-secondary)' : 'var(--text-muted)',
                textAlign: 'center',
                maxWidth: '120px'
              }}>
                {step.label}
              </span>
              
              {/* Description */}
              {step.description && (
                <span style={{
                  fontSize: '10px',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                  marginTop: '2px',
                  maxWidth: '120px'
                }}>
                  {step.description}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
