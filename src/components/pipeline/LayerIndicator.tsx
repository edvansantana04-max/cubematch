'use client';

import React from 'react';
import styles from './LayerIndicator.module.css';

interface LayerIndicatorProps {
  currentLayer: number;
}

const layers = [
  'Context',
  'Model Select',
  'Orchestration',
  'Memory',
  'Tooling',
  'Evaluation',
  'Governance',
  'Cost Track',
  'Observability',
  'Human-in-Loop'
];

export default function LayerIndicator({ currentLayer }: LayerIndicatorProps) {
  return (
    <div className={styles.container}>
      <h4 className={styles.title}>10-LAYER ARCHITECTURE MONITOR</h4>
      <div className={styles.layersList}>
        {layers.map((layer, idx) => {
          const layerNum = idx + 1;
          const isActive = layerNum === currentLayer;
          const isCompleted = layerNum < currentLayer;
          
          let stateClass = styles.pending;
          if (isActive) stateClass = styles.active;
          else if (isCompleted) stateClass = styles.completed;

          return (
            <div 
              key={layerNum} 
              className={`${styles.layerItem} ${stateClass}`}
              title={`Layer ${layerNum}: ${layer}`}
            >
              <div className={styles.indicatorDot} />
              <span className={styles.layerNum}>L{layerNum}</span>
              <span className={styles.layerName}>{layer}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
