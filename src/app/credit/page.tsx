'use client';

import React from 'react';
import Link from 'next/link';
import { Card, Badge, DataTable } from '@/components/ui';
import { mockCreditApplications } from '@/lib/data/credit-applications';

export default function CreditDashboardPage() {
  const total = mockCreditApplications.length;
  const approved = mockCreditApplications.filter(a => a.status === 'approved').length;
  const referred = mockCreditApplications.filter(a => a.status === 'referred' || a.status === 'pending').length;
  const declined = mockCreditApplications.filter(a => a.status === 'declined').length;

  const columns: any[] = [
    {
      header: 'Application ID',
      accessor: (row: any) => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: '600' }}>{row.id}</span>,
      sortable: true
    },
    {
      header: 'Borrower Name',
      accessor: 'customerName',
      sortable: true
    },
    {
      header: 'Product',
      accessor: (row: any) => <span style={{ textTransform: 'capitalize' }}>{row.applicationType.replace('-', ' ')}</span>
    },
    {
      header: 'Amount',
      accessor: (row: any) => `${row.currency} ${row.amount.toLocaleString()}`,
      sortable: true
    },
    {
      header: 'DTI Ratio',
      accessor: (row: any) => <span style={{ fontFamily: 'var(--font-mono)' }}>{row.dti}%</span>,
      sortable: true
    },
    {
      header: 'Risk Level',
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
      header: 'Status',
      accessor: (row: any) => <Badge label={row.status} variant={row.status === 'approved' ? 'success' : row.status === 'declined' ? 'danger' : 'pending'} />
    },
    {
      header: 'Action',
      accessor: (row: any) => (
        <Link href={`/credit/${row.id}`} className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '11px' }}>
          Inspect
        </Link>
      )
    }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Credit Monitoring & Risk Pipeline</h1>
          <p className="page-subtitle">Track loan applications, risk assessment matrices, and underwriting trails</p>
        </div>
        <Link href="/credit/new" className="btn btn-primary">➕ New Assessment</Link>
      </div>

      {/* Credit specific quick stats */}
      <div className="grid-cols-4" style={{ marginBottom: '24px' }}>
        <Card variant="glass" padding="md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>TOTAL ASSESSMENTS</span>
            <span style={{ fontSize: '20px' }}>📊</span>
          </div>
          <h3 style={{ fontSize: '26px', fontWeight: '800', marginTop: '10px' }}>{total}</h3>
        </Card>
        <Card variant="glass" padding="md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>AUTO-APPROVED</span>
            <span style={{ fontSize: '20px' }}>✅</span>
          </div>
          <h3 style={{ fontSize: '26px', fontWeight: '800', marginTop: '10px', color: 'var(--success)' }}>{approved}</h3>
        </Card>
        <Card variant="glass" padding="md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>REFERRED / PENDING</span>
            <span style={{ fontSize: '20px' }}>👤</span>
          </div>
          <h3 style={{ fontSize: '26px', fontWeight: '800', marginTop: '10px', color: 'var(--warning)' }}>{referred}</h3>
        </Card>
        <Card variant="glass" padding="md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '600' }}>AUTO-DECLINED</span>
            <span style={{ fontSize: '20px' }}>🚫</span>
          </div>
          <h3 style={{ fontSize: '26px', fontWeight: '800', marginTop: '10px', color: 'var(--danger)' }}>{declined}</h3>
        </Card>
      </div>

      <Card variant="glass">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Active Credit Application Ledger</h3>
        </div>

        <DataTable
          columns={columns}
          data={mockCreditApplications}
          searchField="customerName"
          searchPlaceholder="Search by borrower name..."
        />
      </Card>
    </div>
  );
}
