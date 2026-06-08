'use client';

import { useEffect, useState } from 'react';
import Card from './Card';
import styles from './MetricCard.module.css';

interface MetricCardProps {
  label: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  icon: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  duration?: number;
}

export default function MetricCard({
  label,
  value,
  prefix = '',
  suffix = '',
  icon,
  trend,
  duration = 1000,
}: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState<number | string>(
    typeof value === 'number' ? 0 : value
  );

  useEffect(() => {
    if (typeof value !== 'number') {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / 30), 15);
    const steps = totalMiliseconds / incrementTime;
    const increment = (end - start) / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setDisplayValue(end);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  const formattedValue =
    typeof displayValue === 'number'
      ? displayValue.toLocaleString(undefined, { maximumFractionDigits: 0 })
      : displayValue;

  return (
    <Card variant="glass" padding="md" hover className={styles.container}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <div className={styles.iconWrapper}>{icon}</div>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.value}>
          {prefix}
          {formattedValue}
          {suffix}
        </h3>
        {trend && (
          <div className={`${styles.trend} ${styles[trend.direction]}`}>
            <span className={styles.trendArrow}>
              {trend.direction === 'up' ? '▲' : '▼'}
            </span>
            <span className={styles.trendVal}>{trend.value}%</span>
            <span className={styles.trendLabel}>vs last week</span>
          </div>
        )}
      </div>
    </Card>
  );
}
