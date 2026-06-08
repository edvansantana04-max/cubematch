'use client';

import React from 'react';
import Card from '../ui/Card';
import styles from './PipelineVisualizer.module.css';

interface PipelineVisualizerProps {
  currentStage: 'idle' | 'intake' | 'analysis' | 'underwriting' | 'output';
  activeAgents: ('credit' | 'fraud' | 'kyc' | 'underwriter')[];
}

export default function PipelineVisualizer({
  currentStage,
  activeAgents = [],
}: PipelineVisualizerProps) {
  const getStageStatus = (stage: string) => {
    const stages = ['idle', 'intake', 'analysis', 'underwriting', 'output'];
    const currentIdx = stages.indexOf(currentStage);
    const stageIdx = stages.indexOf(stage);

    if (currentStage === 'idle') return styles.pending;
    if (currentIdx === stageIdx) return styles.active;
    if (stageIdx < currentIdx) return styles.completed;
    return styles.pending;
  };

  return (
    <Card variant="glass" padding="md" className={styles.visualizerCard}>
      <h3 className={styles.title}>Agent Orchestration Pipeline</h3>
      <p className={styles.subtitle}>Real-time visualization of concurrent agent streams</p>

      <div className={styles.pipelineFlow}>
        {/* Stage 1: Document Intake */}
        <div className={`${styles.node} ${getStageStatus('intake')}`}>
          <div className={styles.nodeIcon}>📥</div>
          <span className={styles.nodeLabel}>Intake</span>
          <span className={styles.nodeSub}>Layer 1 Context</span>
        </div>

        {/* Connection 1 */}
        <div className={`${styles.connector} ${getStageStatus('intake') === styles.completed ? styles.activeConnector : ''}`}>
          <div className={styles.arrow} />
        </div>

        {/* Stage 2: Concurrent Analysis */}
        <div className={`${styles.analysisContainer} ${getStageStatus('analysis')}`}>
          <div className={styles.analysisHeader}>
            <span className={styles.nodeLabel}>Concurrent Analysis</span>
            <span className={styles.nodeSub}>Layer 3 Orchestrator Swarm</span>
          </div>

          <div className={styles.subNodes}>
            <div className={`${styles.subNode} ${activeAgents.includes('credit') ? styles.activeSubNode : ''} ${currentStage === 'underwriting' || currentStage === 'output' ? styles.completedSubNode : ''}`}>
              <span className={styles.subNodeIcon}>💳</span>
              <span className={styles.subNodeText}>Credit Risk</span>
            </div>
            <div className={`${styles.subNode} ${activeAgents.includes('fraud') ? styles.activeSubNode : ''} ${currentStage === 'underwriting' || currentStage === 'output' ? styles.completedSubNode : ''}`}>
              <span className={styles.subNodeIcon}>🛡️</span>
              <span className={styles.subNodeText}>Fraud Sentinel</span>
            </div>
            <div className={`${styles.subNode} ${activeAgents.includes('kyc') ? styles.activeSubNode : ''} ${currentStage === 'underwriting' || currentStage === 'output' ? styles.completedSubNode : ''}`}>
              <span className={styles.subNodeIcon}>🔍</span>
              <span className={styles.subNodeText}>KYC / AML Officer</span>
            </div>
          </div>
        </div>

        {/* Connection 2 */}
        <div className={`${styles.connector} ${getStageStatus('analysis') === styles.completed ? styles.activeConnector : ''}`}>
          <div className={styles.arrow} />
        </div>

        {/* Stage 3: Underwriting */}
        <div className={`${styles.node} ${getStageStatus('underwriting')}`}>
          <div className={styles.nodeIcon}>⚖️</div>
          <span className={styles.nodeLabel}>Underwriting</span>
          <span className={styles.nodeSub}>Layer 6 Eval & Layer 7 Gov</span>
        </div>

        {/* Connection 3 */}
        <div className={`${styles.connector} ${getStageStatus('underwriting') === styles.completed ? styles.activeConnector : ''}`}>
          <div className={styles.arrow} />
        </div>

        {/* Stage 4: Decision Output */}
        <div className={`${styles.node} ${getStageStatus('output')}`}>
          <div className={styles.nodeIcon}>🏁</div>
          <span className={styles.nodeLabel}>Output</span>
          <span className={styles.nodeSub}>Layer 10 Human-in-Loop</span>
        </div>
      </div>
    </Card>
  );
}
