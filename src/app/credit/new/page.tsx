'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, Button } from '@/components/ui';
import { mockCreditApplications } from '@/lib/data/credit-applications';
import { CreditApplication } from '@/lib/types';

export default function NewCreditPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    applicationType: 'personal-loan',
    amount: 10000,
    tenor: 12,
    monthlyIncome: 3000,
    existingDebt: 500,
    creditScore: 720,
    country: 'Singapore',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['amount', 'tenor', 'monthlyIncome', 'existingDebt', 'creditScore'].includes(name)
        ? Number(value)
        : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const dti = Math.round((formData.existingDebt / formData.monthlyIncome) * 100);
    const newId = `APP-2026-0${mockCreditApplications.length + 1}`;

    const newApp: CreditApplication = {
      id: newId,
      customerId: `CUST-0${mockCreditApplications.length + 11}`,
      customerName: formData.customerName,
      applicationType: formData.applicationType as any,
      amount: formData.amount,
      currency: formData.country === 'Singapore' ? 'SGD' : formData.country === 'Indonesia' ? 'IDR' : 'USD',
      tenor: formData.tenor,
      interestRate: formData.applicationType === 'mortgage' ? 3.5 : 7.2,
      status: 'pending',
      riskLevel: formData.creditScore > 750 ? 'low' : formData.creditScore > 650 ? 'medium' : 'high',
      creditScore: formData.creditScore,
      dti,
      monthlyIncome: formData.monthlyIncome,
      existingDebt: formData.existingDebt,
      country: formData.country,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      agentTrail: []
    };

    // Add to in-memory store
    mockCreditApplications.push(newApp);

    // Redirect to detail page
    setTimeout(() => {
      setLoading(false);
      router.push(`/credit/${newId}`);
    }, 800);
  };

  return (
    <div className="page-container" style={{ maxWidth: '800px' }}>
      <div className="page-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link href="/credit" style={{ textDecoration: 'none', color: 'var(--text-secondary)' }}>« Back to Ledger</Link>
          </div>
          <h1 className="page-title" style={{ marginTop: '8px' }}>Trigger New Loan Risk Assessment</h1>
          <p className="page-subtitle">Input loan data parameters to submit to the 10-layer AI agent orchestration swarm</p>
        </div>
      </div>

      <Card variant="glass" padding="lg">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="form-group">
            <label className="form-label">Borrower Full Name</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="e.g. Rachel Tan"
              className="form-input"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Jurisdiction Country</label>
              <select name="country" value={formData.country} onChange={handleChange} className="form-select">
                <option value="Singapore">Singapore</option>
                <option value="Indonesia">Indonesia</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Loan Product Type</label>
              <select name="applicationType" value={formData.applicationType} onChange={handleChange} className="form-select">
                <option value="personal-loan">Personal Loan</option>
                <option value="mortgage">Mortgage / Housing Loan</option>
                <option value="business-loan">Commercial Business Loan</option>
                <option value="credit-card">Retail Credit Card</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Principal Amount Requested</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                className="form-input"
                min={1}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tenor / Period (Months)</label>
              <input
                type="number"
                name="tenor"
                value={formData.tenor}
                onChange={handleChange}
                className="form-input"
                min={1}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Monthly Certified Income</label>
              <input
                type="number"
                name="monthlyIncome"
                value={formData.monthlyIncome}
                onChange={handleChange}
                className="form-input"
                min={1}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Monthly Existing Debt Obligations</label>
              <input
                type="number"
                name="existingDebt"
                value={formData.existingDebt}
                onChange={handleChange}
                className="form-input"
                min={0}
                required
              />
            </div>
          </div>

          <div className="form-group" style={{ maxWidth: '50%' }}>
            <label className="form-label">Bureau Credit Score Rating</label>
            <input
              type="number"
              name="creditScore"
              value={formData.creditScore}
              onChange={handleChange}
              className="form-input"
              min={300}
              max={900}
              required
            />
            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Typical range: 300 (worst) - 900 (best)</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <Link href="/credit" className="btn btn-secondary">Cancel</Link>
            <Button type="submit" variant="primary" loading={loading}>
              Initialize Assessment Swarm »
            </Button>
          </div>

        </form>
      </Card>
    </div>
  );
}
