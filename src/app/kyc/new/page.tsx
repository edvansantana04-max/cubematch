'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, Button } from '@/components/ui';
import { mockKYCInvestigations } from '@/lib/data/kyc-investigations';
import { KYCInvestigation } from '@/lib/types';

export default function NewKYCPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerType: 'individual',
    country: 'Singapore',
    investigationType: 'onboarding',
    riskLevel: 'low',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newId = `KYC-2026-0${mockKYCInvestigations.length + 1}`;

    const newCase: KYCInvestigation = {
      id: newId,
      customerId: `CUST-0${mockKYCInvestigations.length + 11}`,
      customerName: formData.customerName,
      customerType: formData.customerType as any,
      country: formData.country,
      investigationType: formData.investigationType as any,
      status: 'pending',
      riskLevel: formData.riskLevel as any,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      agentTrail: []
    };

    // Save in-memory
    mockKYCInvestigations.push(newCase);

    setTimeout(() => {
      setLoading(false);
      router.push(`/kyc/${newId}`);
    }, 800);
  };

  return (
    <div className="page-container" style={{ maxWidth: '800px' }}>
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link href="/kyc" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>« Back to Register</Link>
          </div>
          <h1 className="page-title" style={{ marginTop: '8px' }}>Create New KYC File Onboarding</h1>
          <p className="page-subtitle">Submit personal or corporate entity data to the KYC / AML automated screening agents</p>
        </div>
      </div>

      <Card variant="glass" padding="lg">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="form-group">
            <label className="form-label">Customer Legal Entity Name</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="e.g. Acme Corp Ltd or Jane Doe"
              className="form-input"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Entity Structure Type</label>
              <select name="customerType" value={formData.customerType} onChange={handleChange} className="form-select">
                <option value="individual">Natural Person (Individual)</option>
                <option value="corporate">Corporate Legal Entity (Company)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Incorporation / Residence Country</label>
              <select name="country" value={formData.country} onChange={handleChange} className="form-select">
                <option value="Singapore">Singapore</option>
                <option value="Indonesia">Indonesia</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany</option>
                <option value="Cayman Islands">Cayman Islands (High Risk)</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Onboarding Trigger Type</label>
              <select name="investigationType" value={formData.investigationType} onChange={handleChange} className="form-select">
                <option value="onboarding">Initial Customer Onboarding</option>
                <option value="periodic-review">Periodic Review CDD Refresh</option>
                <option value="trigger-event">Trigger Event Investigation</option>
                <option value="enhanced-due-diligence">Enhanced Due Diligence (EDD)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Initial Compliance Risk Rating</label>
              <select name="riskLevel" value={formData.riskLevel} onChange={handleChange} className="form-select">
                <option value="low">Low Risk Profile</option>
                <option value="medium">Medium Risk Profile</option>
                <option value="high">High Risk Profile</option>
                <option value="critical">Critical Compliance Profile</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <Link href="/kyc" className="btn btn-secondary">Cancel</Link>
            <Button type="submit" variant="primary" loading={loading}>
              Initialize Screening Swarm »
            </Button>
          </div>

        </form>
      </Card>
    </div>
  );
}
