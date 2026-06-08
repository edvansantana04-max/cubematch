'use client';

import { useState } from 'react';
import Badge from './Badge';
import Card from './Card';
import styles from './Timeline.module.css';
import { AgentStatus, AgentType } from '../../lib/types';

interface TimelineEvent {
  id: string;
  timestamp: string;
  agentType: AgentType;
  layer: number;
  layerName: string;
  action: string;
  detail: string;
  status: AgentStatus;
  tokenUsage?: { input: number; output: number };
  duration?: number;
  confidence?: number;
  toolCall?: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export default function Timeline({ events }: TimelineProps) {
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  const getAgentColor = (type: string) => {
    switch (type) {
      case 'credit': return '#3b82f6';
      case 'fraud': return '#ef4444';
      case 'kyc': return '#8b5cf6';
      case 'underwriter': return '#10b981';
      case 'orchestrator': return '#f59e0b';
      default: return '#64748b';
    }
  };

  const getAgentIcon = (type: string) => {
    switch (type) {
      case 'credit': return '💳';
      case 'fraud': return '🛡️';
      case 'kyc': return '🔍';
      case 'underwriter': return '⚖️';
      case 'orchestrator': return '🎛️';
      default: return '🤖';
    }
  };

  const formatTime = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleTimeString('en-US', { hour12: false });
    } catch {
      return isoString;
    }
  };

  if (!events || events.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>🤖</span>
        <p className={styles.emptyText}>No agent execution logs recorded yet. Run the pipeline to begin monitoring.</p>
      </div>
    );
  }

  return (
    <div className={styles.timeline}>
      {events.map((event, index) => {
        const isExpanded = expandedEvent === event.id;
        const color = getAgentColor(event.agentType);
        
        return (
          <div key={event.id || index} className={styles.item} style={{ '--agent-color': color } as React.CSSProperties}>
            <div className={styles.timeWrapper}>
              <span className={styles.time}>{formatTime(event.timestamp)}</span>
            </div>
            
            <div className={styles.lineWrapper}>
              <div className={styles.dot} style={{ backgroundColor: color }}>
                <span className={styles.icon}>{getAgentIcon(event.agentType)}</span>
              </div>
              {index < events.length - 1 && <div className={styles.line} />}
            </div>

            <div className={styles.contentWrapper}>
              <Card 
                variant="glass" 
                padding="sm" 
                hover 
                onClick={() => setExpandedEvent(isExpanded ? null : event.id)}
                className={`${styles.eventCard} ${isExpanded ? styles.activeCard : ''}`}
              >
                <div className={styles.header}>
                  <div className={styles.titleInfo}>
                    <span className={styles.agentName}>{event.agentType} Agent</span>
                    <span className={styles.actionTitle}>{event.action}</span>
                  </div>
                  <div className={styles.badgeWrapper}>
                    <span className={styles.layerBadge}>Layer {event.layer}</span>
                    <Badge label={event.status} variant={event.status === 'completed' ? 'success' : event.status === 'error' ? 'danger' : 'info'} />
                  </div>
                </div>

                <p className={styles.detailText}>{event.detail}</p>

                {isExpanded && (
                  <div className={styles.expandedContent}>
                    <div className={styles.metadataGrid}>
                      <div className={styles.metaItem}>
                        <span className={styles.metaLabel}>Layer Name</span>
                        <span className={styles.metaVal}>{event.layerName}</span>
                      </div>
                      {event.toolCall && (
                        <div className={styles.metaItem}>
                          <span className={styles.metaLabel}>Tool Executed</span>
                          <span className={`${styles.metaVal} ${styles.mono}`}>{event.toolCall}</span>
                        </div>
                      )}
                      {event.confidence !== undefined && (
                        <div className={styles.metaItem}>
                          <span className={styles.metaLabel}>Confidence Score</span>
                          <span className={styles.metaVal}>{(event.confidence * 100).toFixed(0)}%</span>
                        </div>
                      )}
                      {event.duration !== undefined && (
                        <div className={styles.metaItem}>
                          <span className={styles.metaLabel}>Compute Duration</span>
                          <span className={styles.metaVal}>{event.duration}ms</span>
                        </div>
                      )}
                      {event.tokenUsage && (
                        <div className={styles.metaItem}>
                          <span className={styles.metaLabel}>Token Cost</span>
                          <span className={`${styles.metaVal} ${styles.mono}`}>
                            In: {event.tokenUsage.input} | Out: {event.tokenUsage.output}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                <div className={styles.expandHint}>
                  <span>{isExpanded ? 'Click to collapse' : 'Click to view execution metadata'}</span>
                </div>
              </Card>
            </div>
          </div>
        );
      })}
    </div>
  );
}
