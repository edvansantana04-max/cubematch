'use client';

import { useEffect, useState } from 'react';
import styles from './RiskMeter.module.css';

interface RiskMeterProps {
  score: number; // 0 - 100
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export default function RiskMeter({
  score,
  size = 120,
  strokeWidth = 10,
  label = 'Risk Score',
}: RiskMeterProps) {
  const [offset, setOffset] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  useEffect(() => {
    const progressOffset = circumference - (score / 100) * circumference;
    setOffset(progressOffset);
  }, [score, circumference]);

  // Color mapping based on risk level
  const getColor = () => {
    if (score < 30) return 'var(--success)';
    if (score < 60) return 'var(--warning)';
    return 'var(--danger)';
  };

  const getRiskText = () => {
    if (score < 30) return 'LOW';
    if (score < 60) return 'MEDIUM';
    if (score < 85) return 'HIGH';
    return 'CRITICAL';
  };

  return (
    <div className={styles.container} style={{ width: size, height: size }}>
      <svg className={styles.svg} width={size} height={size}>
        {/* Background Circle */}
        <circle
          className={styles.bgCircle}
          stroke="rgba(148, 163, 184, 0.08)"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Glowing Indicator Circle */}
        <circle
          className={styles.indicatorCircle}
          stroke={getColor()}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{
            transition: 'stroke-dashoffset 1s ease-in-out',
            transform: 'rotate(-90deg)',
            transformOrigin: '50% 50%',
          }}
        />
      </svg>
      <div className={styles.labelWrapper}>
        <span className={styles.score}>{score}</span>
        <span className={styles.riskLabel} style={{ color: getColor() }}>
          {getRiskText()}
        </span>
        <span className={styles.subText}>{label}</span>
      </div>
    </div>
  );
}
