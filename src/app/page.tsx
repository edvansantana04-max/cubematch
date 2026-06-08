'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, MetricCard, Badge } from '@/components/ui';
import { mockCreditApplications } from '@/lib/data/credit-applications';
import { mockKYCInvestigations } from '@/lib/data/kyc-investigations';
import styles from './page.module.css';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'credit' | 'kyc'>('credit');
  const [liveLog, setLiveLog] = useState<string[]>([]);

  // Simulated live event logger on dashboard
  useEffect(() => {
    const actions = [
      'Orchestrator checking Credit limits...',
      'Fraud Agent verifying IP geolocation...',
      'KYC Agent running OFAC database scan...',
      'Credit Agent calculating debt-to-income ratio...',
      'Underwriter Agent checking risk weight parameters...',
      'Orchestrator broadcasting WebSocket telemetry...',
      'Memory Layer committing immutable transaction ledger...'
    ];

    const interval = setInterval(() => {
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const time = new Date().toLocaleTimeString('en-US', { hour12: false });
      setLiveLog(prev => [`[${time}] ${randomAction}`, ...prev.slice(0, 5)]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const totalCredit = mockCreditApplications.length;
  const approvedCredit = mockCreditApplications.filter(a => a.status === 'approved').length;
  const referredCredit = mockCreditApplications.filter(a => a.status === 'referred' || a.status === 'pending').length;
  const declinedCredit = mockCreditApplications.filter(a => a.status === 'declined').length;
  const approvalRate = Math.round((approvedCredit / (totalCredit - referredCredit)) * 100) || 82;

  const totalKyc = mockKYCInvestigations.length;
  const clearKyc = mockKYCInvestigations.filter(k => k.status === 'clear').length;
  const pendingKyc = mockKYCInvestigations.filter(k => k.status === 'pending' || k.status === 'flagged').length;
  const blockedKyc = mockKYCInvestigations.filter(k => k.status === 'blocked').length;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Executive Decision Dashboard</h1>
          <p className="page-subtitle">10-Layer Autonomous AI Agent Swarm for Banking Compliance & Underwriting</p>
        </div>
        <div className={styles.headerActions}>
          <Link href="/credit/new" className="btn btn-primary">➕ New Loan Assessment</Link>
          <Link href="/kyc/new" className="btn btn-secondary">🔍 New KYC Onboarding</Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid-cols-4" style={{ marginBottom: '24px' }}>
        <MetricCard
          label="Total Applications"
          value={totalCredit + totalKyc}
          icon="📁"
          trend={{ value: 12, direction: 'up' }}
        />
        <MetricCard
          label="Credit Approval Rate"
          value={approvalRate}
          suffix="%"
          icon="📈"
          trend={{ value: 4, direction: 'up' }}
        />
        <MetricCard
          label="KYC Screened Clear"
          value={clearKyc}
          icon="🛡️"
          trend={{ value: 18, direction: 'up' }}
        />
        <MetricCard
          label="Avg Compute Cost / Run"
          value={0.00042}
          prefix="$"
          icon="💵"
          trend={{ value: 82, direction: 'down' }} // representing cost savings
        />
      </div>

      <div className="grid-main">
        {/* Left column: Active Pipelines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card variant="glass">
            <div className={styles.sectionHeader}>
              <div className={styles.tabs}>
                <button
                  className={`${styles.tabBtn} ${activeTab === 'credit' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('credit')}
                >
                  💳 Credit Risk Assessments ({totalCredit})
                </button>
                <button
                  className={`${styles.tabBtn} ${activeTab === 'kyc' ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab('kyc')}
                >
                  🔍 KYC / AML Investigations ({totalKyc})
                </button>
              </div>
            </div>

            <div className={styles.tabContent}>
              {activeTab === 'credit' ? (
                <div className="table-container">
                  <table className="premium-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Borrower</th>
                        <th>Amount</th>
                        <th>Risk Level</th>
                        <th>DTI Ratio</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockCreditApplications.map((app) => (
                        <tr key={app.id}>
                          <td style={{ fontFamily: 'var(--font-mono)' }}>{app.id}</td>
                          <td style={{ fontWeight: '600' }}>{app.customerName}</td>
                          <td>{app.currency} {app.amount.toLocaleString()}</td>
                          <td>
                            <span style={{
                              color: app.riskLevel === 'low' ? 'var(--success)' : app.riskLevel === 'medium' ? 'var(--warning)' : 'var(--danger)',
                              fontSize: '11px',
                              fontWeight: '700',
                              textTransform: 'uppercase'
                            }}>
                              {app.riskLevel}
                            </span>
                          </td>
                          <td style={{ fontFamily: 'var(--font-mono)' }}>{app.dti}%</td>
                          <td>
                            <Badge label={app.status} variant={app.status === 'approved' ? 'success' : app.status === 'declined' ? 'danger' : 'pending'} />
                          </td>
                          <td>
                            <Link href={`/credit/${app.id}`} className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '11px' }}>
                              Inspect
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="table-container">
                  <table className="premium-table">
                    <thead>
                      <tr>
                        <th>Case ID</th>
                        <th>Entity Name</th>
                        <th>Type</th>
                        <th>Country</th>
                        <th>Risk Level</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockKYCInvestigations.map((caseItem) => (
                        <tr key={caseItem.id}>
                          <td style={{ fontFamily: 'var(--font-mono)' }}>{caseItem.id}</td>
                          <td style={{ fontWeight: '600' }}>{caseItem.customerName}</td>
                          <td style={{ textTransform: 'capitalize' }}>{caseItem.customerType}</td>
                          <td>{caseItem.country}</td>
                          <td>
                            <span style={{
                              color: caseItem.riskLevel === 'low' ? 'var(--success)' : caseItem.riskLevel === 'medium' ? 'var(--warning)' : 'var(--danger)',
                              fontSize: '11px',
                              fontWeight: '700',
                              textTransform: 'uppercase'
                            }}>
                              {caseItem.riskLevel}
                            </span>
                          </td>
                          <td>
                            <Badge label={caseItem.status} variant={caseItem.status === 'clear' ? 'success' : caseItem.status === 'blocked' ? 'danger' : 'pending'} />
                          </td>
                          <td>
                            <Link href={`/kyc/${caseItem.id}`} className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '11px' }}>
                              Inspect
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Right column: Swarm Status & 10-Layers Indicator */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Live Agent Console */}
          <Card variant="glass">
            <h4 style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '14px', color: 'var(--text-secondary)' }}>
              📟 Live Agent Activity Console
            </h4>
            <div className={styles.terminal}>
              {liveLog.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Awaiting events...</div>
              ) : (
                liveLog.map((log, i) => (
                  <div key={i} className={styles.terminalLine} style={{ opacity: 1 - i * 0.15 }}>
                    {log}
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* 10 Layer Overview */}
          <Card variant="glass">
            <h4 style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '16px', color: 'var(--text-secondary)' }}>
              🏗️ 10-Layer Architecture Health
            </h4>
            <div className={styles.layersHealthGrid}>
              {[
                { name: '1. Context Layer', status: 'HEALTHY' },
                { name: '2. Model Selection', status: 'HEALTHY' },
                { name: '3. Orchestration', status: 'HEALTHY' },
                { name: '4. Memory & Store', status: 'HEALTHY' },
                { name: '5. Tooling API', status: 'HEALTHY' },
                { name: '6. Eval & Reflection', status: 'HEALTHY' },
                { name: '7. Governance Rail', status: 'HEALTHY' },
                { name: '8. Cost Tracking', status: 'HEALTHY' },
                { name: '9. Observability', status: 'HEALTHY' },
                { name: '10. Human-in-Loop', status: 'STANDBY' }
              ].map((layer, idx) => (
                <div key={idx} className={styles.layerHealthRow}>
                  <span className={styles.layerHealthName}>{layer.name}</span>
                  <span className={`${styles.layerHealthStatus} ${layer.status === 'HEALTHY' ? styles.healthGreen : styles.healthBlue}`}>
                    {layer.status}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '16px', textAlign: 'center' }}>
              <Link href="/architecture" className="btn btn-secondary" style={{ width: '100%', fontSize: '12px' }}>
                View Architectural Specs
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
