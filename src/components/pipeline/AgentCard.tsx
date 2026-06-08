'use client';

import React from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import styles from './AgentCard.module.css';

interface AgentCardProps {
  type: 'credit' | 'fraud' | 'kyc' | 'underwriter' | 'orchestrator';
  status: 'idle' | 'reasoning' | 'acting' | 'observing' | 'completed' | 'error';
  action: string;
  detail: string;
  confidence?: number;
  tokensUsed?: number;
  cost?: number;
}

export default function AgentCard({
  type,
  status,
  action,
  detail,
  confidence,
  tokensUsed = 0,
  cost = 0,
}: AgentCardProps) {
  const getAgentColor = () => {
    switch (type) {
      case 'credit': return 'var(--accent-blue)';
      case 'fraud': return 'var(--danger)';
      case 'kyc': return 'var(--accent-purple)';
      case 'underwriter': return 'var(--success)';
      case 'orchestrator': return 'var(--warning)';
      default: return 'var(--text-muted)';
    }
  };

  const getAgentIcon = () => {
    switch (type) {
      case 'credit': return '💳';
      case 'fraud': return '🛡️';
      case 'kyc': return '🔍';
      case 'underwriter': return '⚖️';
      case 'orchestrator': return '🎛️';
      default: return '🤖';
    }
  };

  const isActive = status !== 'idle' && status !== 'completed' && status !== 'error';

  return (
    <Card 
      variant="glass" 
      padding="sm" 
      className={`${styles.agentCard} ${isActive ? styles.active : ''}`}
      style={{ '--agent-theme': getAgentColor() } as React.CSSProperties}
    >
      <div className={styles.header}>
        <div className={styles.agentMeta}>
          <div className={styles.iconBox} style={{ backgroundColor: getAgentColor() }}>
            <span className={styles.icon}>{getAgentIcon()}</span>
          </div>
          <div>
            <h4 className={styles.agentTitle}>{type.toUpperCase()} AGENT</h4>
            <span className={styles.actionText}>{action || 'Awaiting Task...'}</span>
          </div>
        </div>
        <Badge label={status} variant={status === 'completed' ? 'success' : status === 'error' ? 'danger' : 'info'} />
      </div>

      <div className={styles.body}>
        <p className={styles.detailText}>{detail || 'Standby mode. Awaiting instructions from Orchestration Layer.'}</p>
        
        {isActive && (
          <div className={styles.thinkingBar}>
            <div className={styles.thinkingFill} />
          </div>
        )}
      </div>

      <div className={styles.footer}>
        {confidence !== undefined && (
          <div className={styles.stat}>
            <span className={styles.statLabel}>Confidence</span>
            <div className={styles.progressContainer}>
              <div 
                className={styles.progressFill} 
                style={{ width: `${confidence * 100}%`, backgroundColor: getAgentColor() }} 
              />
              <span className={styles.statVal}>{(confidence * 100).toFixed(0)}%</span>
            </div>
          </div>
        )}

        <div className={styles.metaStats}>
          <div className={styles.statItem}>
            <span className={styles.metaLabel}>Tokens</span>
            <span className={styles.metaVal}>{tokensUsed.toLocaleString()}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.metaLabel}>Est. Cost</span>
            <span className={styles.metaVal}>${cost.toFixed(5)}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
