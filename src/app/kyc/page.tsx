'use client';

import React from 'react';
import Link from 'next/link';
import { Card, Badge, DataTable } from '@/components/ui';
import { mockKYCInvestigations } from '@/lib/data/kyc-investigations';

export default function KYCPage() {
  const total = mockKYCInvestigations.length;
  const clear = mockKYCInvestigations.filter(k => k.status === 'clear').length;
  const flagged = mockKYCInvestigations.filter(k => k.status === 'flagged' || k.status === 'pending').length;
  const blocked = mockKYCInvestigations.filter(k => k.status === 'blocked').length;

  const columns: any[] = [
    {
      header: 'Case ID',
      accessor: (row: any) => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: '600' }}>{row.id}</span>,
      sortable: true
    },
    {
      header: 'Entity / Customer',
      accessor: 'customerName',
      sortable: true
    },
    {
      header: 'Type',
      accessor: (row: any) => <span style={{ textTransform: 'capitalize' }}>{row.customerType}</span>
    },
    {
      header: 'Country',
      accessor: 'country',
      sortable: true
    },
    {
      header: 'Investigation Type',
      accessor: (row: any) => <span style={{ textTransform: 'capitalize' }}>{row.investigationType.replace('-', ' ')}</span>
    },
    {
      header: 'Risk Rating',
      accessor: (row: any) => (
        <span style={{
          color: row.riskLevel === 'low' ? 'var(--success)' : row.riskLevel === 'medium' ? 'var(--warning)' : 'var(--danger)',
          fontWeight: '700',
          fontSize: '11px',
          textTransform: 'uppercase'
        }}>
          {row.riskLevel}
        </span>
      )
    },
    {
      header: 'Compliance Status',
      accessor: (row: any) => <Badge label={row.status} variant={row.status === 'clear' ? 'success' : row.status === 'blocked' ? 'danger' : 'pending'} />
    },
    {
      header: 'Action',
      accessor: (row: any) => (
        <Link href={`/kyc/${row.id}`} className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '11px' }}>
          Inspect
        </Link>
      )
    }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">KYC / AML Investigation & Screening</h1>
          <p className="page-subtitle">Track PEP matches, trace beneficial ownership (UBO) corporate webs, and run AML alert triage</p>
        </div>
        <Link href="/kyc/new" className="btn btn-primary">➕ New KYC File</Link>
      </div>

      <div className="grid-cols-4" style={{ marginBottom: '24px' }}>
        <Card variant="glass" padding="md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>TOTAL CASES</span>
            <span style={{ fontSize: '20px' }}>📁</span>
          </div>
          <h3 style={{ fontSize: '26px', fontWeight: '800', marginTop: '10px' }}>{total}</h3>
        </Card>
        <Card variant="glass" padding="md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>CLEARED (PASS)</span>
            <span style={{ fontSize: '20px' }}>💚</span>
          </div>
          <h3 style={{ fontSize: '26px', fontWeight: '800', marginTop: '10px', color: 'var(--success)' }}>{clear}</h3>
        </Card>
        <Card variant="glass" padding="md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>FLAGGED / EDD</span>
            <span style={{ fontSize: '20px' }}>⚠️</span>
          </div>
          <h3 style={{ fontSize: '26px', fontWeight: '800', marginTop: '10px', color: 'var(--warning)' }}>{flagged}</h3>
        </Card>
        <Card variant="glass" padding="md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>BLOCKED</span>
            <span style={{ fontSize: '20px' }}>🛑</span>
          </div>
          <h3 style={{ fontSize: '26px', fontWeight: '800', marginTop: '10px', color: 'var(--danger)' }}>{blocked}</h3>
        </Card>
      </div>

      <Card variant="glass">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700' }}>KYC Investigation Register</h3>
        </div>

        <DataTable
          columns={columns}
          data={mockKYCInvestigations}
          searchField="customerName"
          searchPlaceholder="Search by customer entity name..."
        />
      </Card>
    </div>
  );
}
