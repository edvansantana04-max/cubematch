'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, Badge, RiskMeter, Timeline, Button } from '@/components/ui';
import PipelineVisualizer from '@/components/pipeline/PipelineVisualizer';
import AgentCard from '@/components/pipeline/AgentCard';
import LayerIndicator from '@/components/pipeline/LayerIndicator';
import { mockCreditApplications } from '@/lib/data/credit-applications';
import { runCreditPipeline } from '@/lib/agents/pipeline';
import { AgentEvent, CreditApplication } from '@/lib/types';
import styles from './detail.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CreditDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [app, setApp] = useState<CreditApplication | undefined>(undefined);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStage, setCurrentStage] = useState<'idle' | 'intake' | 'analysis' | 'underwriting' | 'output'>('idle');
  const [activeAgents, setActiveAgents] = useState<('credit' | 'fraud' | 'kyc' | 'underwriter')[]>([]);
  const [currentLayer, setCurrentLayer] = useState(0);
  const [activeEvents, setActiveEvents] = useState<AgentEvent[]>([]);
  const [agentStates, setAgentStates] = useState<Record<string, { status: any; action: string; detail: string; confidence?: number; tokens: number; cost: number }>>({
    credit: { status: 'idle', action: 'Standby', detail: 'Awaiting pipeline trigger', tokens: 0, cost: 0 },
    fraud: { status: 'idle', action: 'Standby', detail: 'Awaiting pipeline trigger', tokens: 0, cost: 0 },
    kyc: { status: 'idle', action: 'Standby', detail: 'Awaiting pipeline trigger', tokens: 0, cost: 0 },
    underwriter: { status: 'idle', action: 'Standby', detail: 'Awaiting pipeline trigger', tokens: 0, cost: 0 }
  });

  useEffect(() => {
    const foundApp = mockCreditApplications.find(a => a.id === id);
    if (foundApp) {
      setApp(foundApp);
      if (foundApp.status !== 'pending') {
        setActiveEvents(foundApp.agentTrail);
        setCurrentStage('output');
        setCurrentLayer(10);
      }
    }
  }, [id]);

  const handleStartPipeline = async () => {
    if (!app) return;
    setIsRunning(true);
    setCurrentStage('intake');
    setCurrentLayer(1);
    setActiveEvents([]);
    
    // Reset agent displays
    setAgentStates({
      credit: { status: 'idle', action: 'Standby', detail: 'Awaiting context initialization...', tokens: 0, cost: 0 },
      fraud: { status: 'idle', action: 'Standby', detail: 'Awaiting context initialization...', tokens: 0, cost: 0 },
      kyc: { status: 'idle', action: 'Standby', detail: 'Awaiting context initialization...', tokens: 0, cost: 0 },
      underwriter: { status: 'idle', action: 'Standby', detail: 'Awaiting context initialization...', tokens: 0, cost: 0 }
    });

    const pipelineGenerator = runCreditPipeline(app);
    
    try {
      for await (const event of pipelineGenerator) {
        // Add event to timeline
        setActiveEvents(prev => [...prev, event]);
        setCurrentLayer(event.layer);

        // Map events to stage
        if (event.layer <= 2) {
          setCurrentStage('intake');
        } else if (event.layer <= 5) {
          setCurrentStage('analysis');
          // Add agent to active list
          if (['credit', 'fraud', 'kyc'].includes(event.agentType)) {
            setActiveAgents(prev => {
              if (prev.includes(event.agentType as any)) return prev;
              return [...prev, event.agentType as any];
            });
          }
        } else if (event.layer <= 9) {
          setCurrentStage('underwriting');
          setActiveAgents(['underwriter']);
        } else {
          setCurrentStage('output');
          setActiveAgents([]);
        }

        // Update specific agent status display
        const atype = event.agentType;
        if (atype !== 'orchestrator') {
          setAgentStates(prev => {
            const inputT = event.tokenUsage?.input || 0;
            const outputT = event.tokenUsage?.output || 0;
            const eventCost = (inputT * 0.000015) + (outputT * 0.000075);
            return {
              ...prev,
              [atype]: {
                status: event.status,
                action: event.action,
                detail: event.detail,
                confidence: event.confidence,
                tokens: prev[atype].tokens + inputT + outputT,
                cost: prev[atype].cost + eventCost
              }
            };
          });
        }
      }

      // Conclude pipeline runs
      // Update app object with completed status
      let finalStatus: any = 'approved';
      let decision: any = 'auto-approve';
      
      if (app.customerId === 'CUST-004') {
        finalStatus = 'declined';
        decision = 'auto-decline';
      } else if (app.dti > 50) {
        finalStatus = 'declined';
        decision = 'auto-decline';
      } else if (app.creditScore < 600) {
        finalStatus = 'declined';
        decision = 'auto-decline';
      } else if (app.creditScore < 720 || app.dti > 35 || app.customerId === 'CUST-003' || app.customerId === 'CUST-010' || app.customerId === 'CUST-002') {
        finalStatus = 'referred';
        decision = 'refer-to-human';
      }

      const updatedApp: CreditApplication = {
        ...app,
        status: finalStatus,
        decision,
        agentTrail: activeEvents,
        creditAnalysis: app.creditAnalysis || {
          creditScore: app.creditScore,
          scoreCategory: app.creditScore > 750 ? 'Excellent' : 'Good',
          dtiRatio: app.dti,
          stressTestResult: app.dti > 45 ? 'marginal' : 'pass',
          delinquencyHistory: 'None',
          riskRating: app.riskLevel,
          confidence: 0.95,
          findings: ['Validated credit history profile', 'Asset values double checked']
        },
        fraudAnalysis: app.fraudAnalysis || {
          riskScore: app.customerId === 'CUST-003' ? 35 : 5,
          flags: app.customerId === 'CUST-003' ? ['OFFSHORE_UBO_SHELL'] : [],
          velocityCheck: 'pass',
          deviceFingerprint: 'SG_DEVICE_FINGERPRINT_VERIFIED',
          patternMatch: ['Standard profile check passed'],
          confidence: 0.90,
          recommendation: 'Clear'
        },
        kycResult: app.kycResult || {
          identityVerified: true,
          sanctionsMatch: app.customerId === 'CUST-004',
          pepMatch: app.customerId === 'CUST-003',
          documentVerification: 'verified',
          amlRiskScore: app.customerId === 'CUST-004' ? 99 : 12,
          confidence: 0.98,
          findings: ['Database searches complete']
        }
      };

      setApp(updatedApp);
      // Save changes back to our memory state if possible
      const targetIdx = mockCreditApplications.findIndex(a => a.id === app.id);
      if (targetIdx !== -1) {
        mockCreditApplications[targetIdx] = updatedApp;
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsRunning(false);
      setActiveAgents([]);
    }
  };

  if (!app) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '64px' }}>
        <h2>Loading credit assessment file...</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link href="/credit" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>« Back to Ledger</Link>
            <span style={{ color: 'var(--text-muted)' }}>|</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>{app.id}</span>
          </div>
          <h1 className="page-title" style={{ marginTop: '8px' }}>Credit Assessment: {app.customerName}</h1>
          <p className="page-subtitle">Inspect model logs, enforce risk guardrails, and run autonomous underwriting pipeline</p>
        </div>
        <div>
          <Button 
            variant="primary" 
            onClick={handleStartPipeline} 
            loading={isRunning}
            disabled={isRunning}
          >
            {app.status === 'pending' ? '🚀 Run AI Agent Pipeline' : '🔄 Re-Run Decision Pipeline'}
          </Button>
        </div>
      </div>

      {/* Layer Indicator across top */}
      <div style={{ marginBottom: '24px' }}>
        <LayerIndicator currentLayer={currentLayer} />
      </div>

      <div className="grid-main">
        {/* Left Side: Pipeline Visualizer + Agent Swarm Activity + TimeLine */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <PipelineVisualizer currentStage={currentStage} activeAgents={activeAgents} />

          {/* Active Agents Swarm cards */}
          <div className={styles.agentsGrid}>
            <AgentCard
              type="credit"
              status={agentStates.credit.status}
              action={agentStates.credit.action}
              detail={agentStates.credit.detail}
              confidence={agentStates.credit.confidence}
              tokensUsed={agentStates.credit.tokens}
              cost={agentStates.credit.cost}
            />
            <AgentCard
              type="fraud"
              status={agentStates.fraud.status}
              action={agentStates.fraud.action}
              detail={agentStates.fraud.detail}
              confidence={agentStates.fraud.confidence}
              tokensUsed={agentStates.fraud.tokens}
              cost={agentStates.fraud.cost}
            />
            <AgentCard
              type="kyc"
              status={agentStates.kyc.status}
              action={agentStates.kyc.action}
              detail={agentStates.kyc.detail}
              confidence={agentStates.kyc.confidence}
              tokensUsed={agentStates.kyc.tokens}
              cost={agentStates.kyc.cost}
            />
          </div>

          <Card variant="glass">
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px' }}>10-Layer Audit Reasoning Trail</h3>
            <Timeline events={activeEvents} />
          </Card>
        </div>

        {/* Right Side: Quick info, Risk meters, decision metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Decision Outcome Card */}
          <Card variant="gradient" glow={app.status === 'approved'}>
            <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>
              Final Pipeline Decision
            </h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <Badge label={app.status} variant={app.status === 'approved' ? 'success' : app.status === 'declined' ? 'danger' : 'pending'} />
              {app.decision && (
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  ({app.decision})
                </span>
              )}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              {app.decisionReason || 'Awaiting pipeline assessment. Click "Run AI Agent Pipeline" to trigger calculations.'}
            </p>
          </Card>

          {/* Risk assessment details */}
          <Card variant="glass">
            <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '16px' }}>
              Risk Metrics & Bureau pre-scores
            </h4>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginBottom: '20px' }}>
              <RiskMeter score={Math.round((app.creditScore / 900) * 100)} label="Credit Rating" />
              <RiskMeter score={app.dti} label="Debt-to-Income" />
            </div>
            <div className={styles.metricsList}>
              <div className={styles.metricRow}>
                <span>Monthly Income</span>
                <span className={styles.metricVal}>{app.currency} {app.monthlyIncome.toLocaleString()}</span>
              </div>
              <div className={styles.metricRow}>
                <span>Existing Obligations</span>
                <span className={styles.metricVal}>{app.currency} {app.existingDebt.toLocaleString()}</span>
              </div>
              <div className={styles.metricRow}>
                <span>Loan Requested</span>
                <span className={styles.metricVal}>{app.currency} {app.amount.toLocaleString()}</span>
              </div>
              <div className={styles.metricRow}>
                <span>Bureau Rating</span>
                <span className={styles.metricVal} style={{ color: 'var(--accent-cyan)' }}>{app.creditScore}</span>
              </div>
              <div className={styles.metricRow}>
                <span>Tenor / Period</span>
                <span className={styles.metricVal}>{app.tenor} months</span>
              </div>
            </div>
          </Card>

          {/* Analysis Findings */}
          {app.creditAnalysis && (
            <Card variant="glass">
              <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>
                Credit Finding Logs
              </h4>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                {app.creditAnalysis.findings.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
                <li>Stress Test: <strong style={{ color: app.creditAnalysis.stressTestResult === 'pass' ? 'var(--success)' : 'var(--warning)' }}>{app.creditAnalysis.stressTestResult.toUpperCase()}</strong></li>
              </ul>
            </Card>
          )}

          {app.kycResult && (
            <Card variant="glass">
              <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>
                KYC Screen Findings
              </h4>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <li>Identity Verification: <strong style={{ color: 'var(--success)' }}>VERIFIED (100%)</strong></li>
                <li>Sanctions Registry: <strong style={{ color: app.kycResult.sanctionsMatch ? 'var(--danger)' : 'var(--success)' }}>
                  {app.kycResult.sanctionsMatch ? 'POSITIVE MATCH' : 'CLEARED'}
                </strong></li>
                <li>PEP Screen: <strong style={{ color: app.kycResult.pepMatch ? 'var(--warning)' : 'var(--success)' }}>
                  {app.kycResult.pepMatch ? 'DETECTED' : 'CLEARED'}
                </strong></li>
              </ul>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
}
