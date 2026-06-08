'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, Badge, RiskMeter, Timeline, Button } from '@/components/ui';
import LayerIndicator from '@/components/pipeline/LayerIndicator';
import { mockKYCInvestigations } from '@/lib/data/kyc-investigations';
import { runKYCPipeline } from '@/lib/agents/pipeline';
import { AgentEvent, KYCInvestigation, UBOEntity } from '@/lib/types';
import styles from './kycdetail.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function KYCDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [caseItem, setCaseItem] = useState<KYCInvestigation | undefined>(undefined);
  const [isRunning, setIsRunning] = useState(false);
  const [currentLayer, setCurrentLayer] = useState(0);
  const [activeEvents, setActiveEvents] = useState<AgentEvent[]>([]);

  useEffect(() => {
    const foundCase = mockKYCInvestigations.find(k => k.id === id);
    if (foundCase) {
      setCaseItem(foundCase);
      if (foundCase.status !== 'pending') {
        setActiveEvents(foundCase.agentTrail);
        setCurrentLayer(10);
      }
    }
  }, [id]);

  const handleStartPipeline = async () => {
    if (!caseItem) return;
    setIsRunning(true);
    setCurrentLayer(1);
    setActiveEvents([]);

    const pipelineGenerator = runKYCPipeline(caseItem.id, caseItem);

    try {
      for await (const event of pipelineGenerator) {
        setActiveEvents(prev => [...prev, event]);
        setCurrentLayer(event.layer);
      }

      // Final status mapping
      let finalStatus: any = 'clear';
      let decision: any = 'clear';

      if (caseItem.customerId === 'CUST-004' || caseItem.riskLevel === 'critical') {
        finalStatus = 'blocked';
        decision = 'block';
      } else if (caseItem.customerId === 'CUST-003' || caseItem.customerId === 'CUST-010' || caseItem.customerId === 'CUST-007' || caseItem.riskLevel === 'high') {
        finalStatus = 'flagged';
        decision = 'refer';
      }

      const updatedCase: KYCInvestigation = {
        ...caseItem,
        status: finalStatus,
        decision,
        agentTrail: activeEvents,
        identityVerification: caseItem.identityVerification || {
          documentType: 'ID Card / Passport',
          documentNumber: 'ID-VERIFIED-XXXX',
          verified: true,
          livenessCheck: 'pass',
          matchScore: 98,
          findings: ['ID scan matches face telemetry', 'Chip certificate verified']
        },
        sanctionsScreening: caseItem.sanctionsScreening || {
          listsChecked: ['OFAC SDN', 'UN Sanctions', 'MAS SG', 'HM Treasury'],
          matchesFound: caseItem.customerId === 'CUST-004' ? [
            {
              listName: 'OFAC SDN',
              matchedName: 'ALEXANDER SMIRNOV',
              matchScore: 98,
              matchType: 'exact',
              details: 'Russian Executive Sector Sanctions'
            }
          ] : [],
          overallResult: caseItem.customerId === 'CUST-004' ? 'confirmed-match' : 'clear'
        },
        uboAnalysis: caseItem.uboAnalysis || {
          entities: [
            {
              name: caseItem.customerName,
              type: caseItem.customerType === 'corporate' ? 'company' : 'individual',
              ownership: 100,
              country: caseItem.country,
              isPEP: false,
              isSanctioned: false
            }
          ],
          maxDepth: 1,
          circularOwnership: false,
          shellCompanyIndicators: false,
          findings: ['Direct ownership verified']
        },
        transactionMonitoring: caseItem.transactionMonitoring || {
          totalTransactions: 0,
          flaggedTransactions: 0,
          typologies: [],
          overallRisk: caseItem.riskLevel
        }
      };

      setCaseItem(updatedCase);
      // Save changes back to our memory state if possible
      const targetIdx = mockKYCInvestigations.findIndex(k => k.id === caseItem.id);
      if (targetIdx !== -1) {
        mockKYCInvestigations[targetIdx] = updatedCase;
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsRunning(false);
    }
  };

  const renderUBOTree = (entity: UBOEntity, depth: number = 0): React.ReactNode => {
    return (
      <div key={entity.name} style={{ marginLeft: `${depth * 20}px`, borderLeft: '1px dashed var(--border-color)', paddingLeft: '12px', marginTop: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 10px', background: 'rgba(23, 32, 54, 0.4)', borderRadius: '6px' }}>
          <span>{entity.type === 'company' ? '🏢' : '👤'}</span>
          <span style={{ fontWeight: '600', fontSize: '13px' }}>{entity.name}</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>({entity.ownership}%)</span>
          <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>[{entity.country}]</span>
          {entity.isPEP && <Badge label="PEP" variant="warning" />}
          {entity.isSanctioned && <Badge label="SANCTIONED" variant="danger" />}
        </div>
        {entity.children && entity.children.map(child => renderUBOTree(child, depth + 1))}
      </div>
    );
  };

  if (!caseItem) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '64px' }}>
        <h2>Loading KYC/AML file...</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link href="/kyc" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>« Back to Register</Link>
            <span style={{ color: 'var(--text-muted)' }}>|</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>{caseItem.id}</span>
          </div>
          <h1 className="page-title" style={{ marginTop: '8px' }}>KYC Investigation: {caseItem.customerName}</h1>
          <p className="page-subtitle">Inspect ultimate beneficial owner mappings, sanctions screening matching reports, and AML compliance</p>
        </div>
        <div>
          <Button 
            variant="primary" 
            onClick={handleStartPipeline} 
            loading={isRunning}
            disabled={isRunning}
          >
            {caseItem.status === 'pending' ? '🚀 Run AI Screening Swarm' : '🔄 Re-Run Screening Pipeline'}
          </Button>
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <LayerIndicator currentLayer={currentLayer} />
      </div>

      <div className="grid-main">
        {/* Left column: Swarm activity details & Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* UBO corporate structure visualization */}
          {caseItem.uboAnalysis && (
            <Card variant="glass">
              <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '4px' }}>UBO Beneficial Ownership Mapping</h3>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Deconstructed corporate shareholding layers resolved from corporate registries.
              </p>
              <div style={{ background: '#070a14', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px' }}>
                {caseItem.uboAnalysis.entities.map(entity => renderUBOTree(entity))}
                {caseItem.uboAnalysis.entities.length === 0 && (
                  <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>No UBO entities mapped.</span>
                )}
              </div>
              <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                <div className={styles.uboTag}>
                  <span>Circular Ownership:</span>
                  <strong style={{ color: caseItem.uboAnalysis.circularOwnership ? 'var(--danger)' : 'var(--success)' }}>
                    {caseItem.uboAnalysis.circularOwnership ? 'DETECTED' : 'NONE'}
                  </strong>
                </div>
                <div className={styles.uboTag}>
                  <span>Shell Company Indicators:</span>
                  <strong style={{ color: caseItem.uboAnalysis.shellCompanyIndicators ? 'var(--danger)' : 'var(--success)' }}>
                    {caseItem.uboAnalysis.shellCompanyIndicators ? 'YES' : 'NO'}
                  </strong>
                </div>
              </div>
            </Card>
          )}

          <Card variant="glass">
            <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '20px' }}>KYC / AML Audit Reasoning Trail</h3>
            <Timeline events={activeEvents} />
          </Card>
        </div>

        {/* Right column: Risk stats & details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Compliance Resolution */}
          <Card variant="gradient" glow={caseItem.status === 'clear'}>
            <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>
              Compliance Decision
            </h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <Badge label={caseItem.status} variant={caseItem.status === 'clear' ? 'success' : caseItem.status === 'blocked' ? 'danger' : 'pending'} />
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              {caseItem.decisionReason || 'Awaiting compliance screening. Click "Run AI Screening Swarm" to perform checks.'}
            </p>
          </Card>

          {/* Screening gauges */}
          <Card variant="glass">
            <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '16px' }}>
              Compliance Scoring
            </h4>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <RiskMeter 
                score={caseItem.status === 'clear' ? 12 : caseItem.status === 'blocked' ? 99 : 55} 
                label="AML Risk Index" 
              />
            </div>
            <div className={styles.metaList}>
              <div className={styles.metaRow}>
                <span>Jurisdiction</span>
                <span>{caseItem.country}</span>
              </div>
              <div className={styles.metaRow}>
                <span>Investigation Trigger</span>
                <span style={{ textTransform: 'capitalize' }}>{caseItem.investigationType.replace('-', ' ')}</span>
              </div>
              <div className={styles.metaRow}>
                <span>Risk Level Rating</span>
                <span style={{ textTransform: 'uppercase', fontWeight: '600' }}>{caseItem.riskLevel}</span>
              </div>
              {caseItem.identityVerification && (
                <div className={styles.metaRow}>
                  <span>Identity Liveness Check</span>
                  <span style={{ color: 'var(--success)', fontWeight: '600' }}>
                    {caseItem.identityVerification.livenessCheck.toUpperCase()} ({caseItem.identityVerification.matchScore}%)
                  </span>
                </div>
              )}
            </div>
          </Card>

          {/* Sanctions matches detailed list */}
          {caseItem.sanctionsScreening && (
            <Card variant="glass">
              <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>
                Sanctions & PEP Hit Log
              </h4>
              {caseItem.sanctionsScreening.matchesFound.length === 0 ? (
                <p style={{ fontSize: '12px', color: 'var(--success)' }}>✓ No positive sanctions or PEP database hits found.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {caseItem.sanctionsScreening.matchesFound.map((match, idx) => (
                    <div key={idx} style={{ padding: '10px', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '6px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <strong style={{ fontSize: '12px', color: 'var(--danger)' }}>{match.listName}</strong>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', background: 'rgba(239, 68, 68, 0.2)', padding: '2px 4px', borderRadius: '4px', color: 'var(--danger)' }}>
                          {match.matchScore}% {match.matchType}
                        </span>
                      </div>
                      <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Matched: {match.matchedName}</p>
                      <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>{match.details}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}

          {/* Transaction typologies flags */}
          {caseItem.transactionMonitoring && caseItem.transactionMonitoring.typologies.length > 0 && (
            <Card variant="glass">
              <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>
                Transaction Monitoring Alerts
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {caseItem.transactionMonitoring.typologies.map((t, idx) => (
                  <div key={idx} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '600' }}>
                      <span style={{ textTransform: 'capitalize', color: 'var(--warning)' }}>{t.type} Typology</span>
                      <span>{(t.confidence * 100).toFixed(0)}% Conf.</span>
                    </div>
                    <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>{t.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
}
