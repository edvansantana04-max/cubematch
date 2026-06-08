'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui';
import { mockLayers } from '@/lib/data/layers';
import styles from './architecture.module.css';

export default function ArchitecturePage() {
  const [selectedLayerId, setSelectedLayerId] = useState(1);
  const selectedLayer = mockLayers.find(l => l.id === selectedLayerId) || mockLayers[0];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">10-Layer AI Agent Framework Specification</h1>
          <p className="page-subtitle">Interactive blueprint detailing the structural layers designed for regulated financial institutions</p>
        </div>
      </div>

      <div className="grid-main">
        {/* Left Side: Layer Selector List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Card variant="glass" padding="sm">
            <h3 style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '12px', paddingLeft: '8px' }}>
              Select Layer Blueprint
            </h3>
            
            <div className={styles.layerList}>
              {mockLayers.map((layer) => {
                const isSelected = layer.id === selectedLayerId;
                return (
                  <button
                    key={layer.id}
                    className={`${styles.layerBtn} ${isSelected ? styles.activeLayerBtn : ''}`}
                    onClick={() => setSelectedLayerId(layer.id)}
                  >
                    <span className={styles.layerNum}>L{layer.id}</span>
                    <span className={styles.layerName}>{layer.name}</span>
                    <span className={styles.statusDot} />
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right Side: Layer Detailed View */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Card variant="gradient" glow padding="lg">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span className={styles.layerDetailNum}>LAYER {selectedLayer.id} SPEC</span>
                <h2 className={styles.layerDetailName}>{selectedLayer.name}</h2>
              </div>
              <Badge label="operational" variant="success" />
            </div>

            <p className={styles.layerDesc}>{selectedLayer.description}</p>

            <div style={{ marginTop: '24px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--accent-cyan)', marginBottom: '12px' }}>
                💡 Banking Applicability & Case Studies
              </h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                {selectedLayer.bankingApplicability}
              </p>
            </div>

            <div style={{ marginTop: '24px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--accent-purple)', marginBottom: '12px' }}>
                ⚡ Architectural Best Practices
              </h4>
              <ul className={styles.bestPracticesList}>
                {selectedLayer.bestPractices.map((practice, index) => (
                  <li key={index} className={styles.practiceItem}>
                    {practice}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Simple inline Badge component if import is not working
function Badge({ label, variant }: { label: string; variant: string }) {
  return (
    <span className={`status-badge ${variant}`}>
      {label}
    </span>
  );
}
