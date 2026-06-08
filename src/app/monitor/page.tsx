'use client';

import React, { useEffect, useState } from 'react';
import { Card, Badge, MetricCard } from '@/components/ui';
import styles from './monitor.module.css';

interface AgentLiveStat {
  name: string;
  role: string;
  status: 'idle' | 'processing' | 'completed' | 'error';
  action: string;
  tokens: number;
  cost: number;
}

export default function AgentMonitorPage() {
  const [agents, setAgents] = useState<AgentLiveStat[]>([
    { name: 'Credit Analyst', role: 'DTI Stress Tester & SLIK/CBS query', status: 'idle', action: 'Listening...', tokens: 25400, cost: 0.456 },
    { name: 'Fraud Sentinel', role: 'Velocity Check & Device Matching', status: 'idle', action: 'Listening...', tokens: 18900, cost: 0.320 },
    { name: 'KYC Investigator', role: 'Sanctions cosine match & PEP Screen', status: 'idle', action: 'Listening...', tokens: 34200, cost: 0.584 },
    { name: 'Underwriter Arbiter', role: 'Conflict resolver & Guardrail enforcer', status: 'idle', action: 'Listening...', tokens: 12400, cost: 0.248 },
  ]);

  const [totalTokens, setTotalTokens] = useState(90900);
  const [totalCost, setTotalCost] = useState(1.608);

  useEffect(() => {
    const actions = [
      { idx: 0, action: 'Querying CBS database for credit score...', status: 'processing' as const },
      { idx: 1, action: 'Analyzing device fingerprint geolocation mismatch...', status: 'processing' as const },
      { idx: 2, action: 'Scanning OFAC sanctions list vector embeddings...', status: 'processing' as const },
      { idx: 3, action: 'Resolving conflict credit vs fraud score...', status: 'processing' as const },
      { idx: 0, action: 'Stress testing cash flows (adverse scenario)...', status: 'processing' as const },
      { idx: 2, action: 'Resolving corporate beneficial owner registry chain...', status: 'processing' as const }
    ];

    const interval = setInterval(() => {
      // Pick a random agent and trigger activity
      const change = actions[Math.floor(Math.random() * actions.length)];
      setAgents(prev => {
        const next = [...prev];
        next[change.idx] = {
          ...next[change.idx],
          status: change.status,
          action: change.action,
          tokens: next[change.idx].tokens + Math.floor(Math.random() * 800 + 200)
        };
        return next;
      });

      // Update counters
      setTotalTokens(t => t + Math.floor(Math.random() * 600 + 100));
      setTotalCost(c => c + 0.00015);

      // Return agent back to idle after 2.5s
      setTimeout(() => {
        setAgents(prev => {
          const next = [...prev];
          next[change.idx] = {
            ...next[change.idx],
            status: 'idle',
            action: 'Listening...'
          };
          return next;
        });
      }, 2500);

    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Live Swarm Telemetry Monitor</h1>
          <p className="page-subtitle">Inspect model parameters, live loop iterations, token consumption, and compute costs</p>
        </div>
      </div>

      <div className="grid-cols-3" style={{ marginBottom: '24px' }}>
        <MetricCard
          label="Total System Compute Turns"
          value={1248}
          icon="🔄"
        />
        <MetricCard
          label="Cumulative Tokens Ingested"
          value={totalTokens}
          icon="🎟️"
        />
        <MetricCard
          label="Estimated Infrastructure Spend"
          value={totalCost}
          prefix="$"
          icon="💸"
        />
      </div>

      <div className="grid-main">
        {/* Active agents grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Card variant="glass">
            <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '20px' }}>Active System Agent Profiles</h3>
            
            <div className={styles.agentsGrid}>
              {agents.map((agent) => {
                const isActive = agent.status === 'processing';
                return (
                  <div key={agent.name} className={`${styles.agentCard} ${isActive ? styles.activeCard : ''}`}>
                    <div className={styles.cardHeader}>
                      <div>
                        <h4 className={styles.agentName}>{agent.name}</h4>
                        <span className={styles.agentRole}>{agent.role}</span>
                      </div>
                      <Badge label={agent.status} variant={isActive ? 'info' : 'success'} />
                    </div>
                    
                    <div className={styles.cardBody}>
                      <div className={styles.statusRow}>
                        <span className={styles.statusLabel}>Current Action:</span>
                        <span className={styles.statusVal}>{agent.action}</span>
                      </div>
                      {isActive && (
                        <div className={styles.progressBar}>
                          <div className={styles.progressFill} />
                        </div>
                      )}
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.footerStat}>
                        <span>Tokens Ingested:</span>
                        <strong>{agent.tokens.toLocaleString()}</strong>
                      </div>
                      <div className={styles.footerStat}>
                        <span>Allocated Cost:</span>
                        <strong>${agent.cost.toFixed(4)}</strong>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right column: Swarm control and settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <Card variant="glass">
            <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '14px' }}>
              System Circuit Breakers
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <span>Runaway Loop Protector (Turn Cap: 25)</span>
                <span style={{ color: 'var(--success)', fontWeight: '700' }}>ONLINE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <span>Tool Execution Circuit Breaker</span>
                <span style={{ color: 'var(--success)', fontWeight: '700' }}>ONLINE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <span>Token Ceiling Guardrail</span>
                <span style={{ color: 'var(--success)', fontWeight: '700' }}>ONLINE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <span>Prompt Caching Middleware</span>
                <span style={{ color: 'var(--success)', fontWeight: '700' }}>82.4% HIT RATE</span>
              </div>
            </div>
          </Card>

          <Card variant="glass">
            <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>
              System Model Latency (ms)
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>High-Capability (Underwriting)</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>1,450 ms</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Fast Classifier (OCR/Extract)</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>380 ms</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Vector Embeddings Lookup</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>120 ms</span>
              </div>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
}
