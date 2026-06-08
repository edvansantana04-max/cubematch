import { KYCInvestigation } from '../types';

export const mockKYCInvestigations: KYCInvestigation[] = [
  {
    id: 'KYC-2026-001',
    customerId: 'CUST-001',
    customerName: 'Alvin Lim',
    customerType: 'individual',
    country: 'Singapore',
    investigationType: 'onboarding',
    status: 'clear',
    riskLevel: 'low',
    createdAt: '2026-06-01T09:00:00Z',
    updatedAt: '2026-06-01T09:03:00Z',
    decision: 'clear',
    decisionReason: 'Singpass verification successful. All sanctions and PEP lists queried. Zero matches found. Financial profile is consistent with occupation.',
    identityVerification: {
      documentType: 'NRIC',
      documentNumber: 'SXXXX123A',
      verified: true,
      livenessCheck: 'pass',
      matchScore: 100,
      findings: ['Singpass API returned verified identity token', 'Biometric liveness matches database photo']
    },
    sanctionsScreening: {
      listsChecked: ['OFAC SDN', 'UN Sanctions', 'MAS Sanctions List', 'EU Restrictive Measures'],
      matchesFound: [],
      overallResult: 'clear'
    },
    uboAnalysis: {
      entities: [
        {
          name: 'Alvin Lim',
          type: 'individual',
          ownership: 100,
          country: 'Singapore',
          isPEP: false,
          isSanctioned: false
        }
      ],
      maxDepth: 1,
      circularOwnership: false,
      shellCompanyIndicators: false,
      findings: ['Simple direct ownership. Sole owner.']
    },
    transactionMonitoring: {
      totalTransactions: 0,
      flaggedTransactions: 0,
      typologies: [],
      overallRisk: 'low'
    },
    agentTrail: [
      {
        id: 'evt-k101',
        timestamp: '2026-06-01T09:00:10Z',
        agentType: 'orchestrator',
        layer: 1,
        layerName: 'Context Layer',
        action: 'Load KYC Schemas',
        detail: 'Context assembled. SG MAS onboarding ruleset initialized.',
        status: 'completed'
      },
      {
        id: 'evt-k102',
        timestamp: '2026-06-01T09:01:00Z',
        agentType: 'kyc',
        layer: 5,
        layerName: 'Tooling Layer',
        action: 'Identity Verification',
        detail: 'Queried Singpass database. NRIC verified. Liveness: Pass. Photo Match Score: 98%.',
        status: 'completed',
        confidence: 0.99
      },
      {
        id: 'evt-k103',
        timestamp: '2026-06-01T09:02:00Z',
        agentType: 'kyc',
        layer: 4,
        layerName: 'Memory & Retrieval',
        action: 'Vector Store Sanctions Screening',
        detail: 'Performed phonetic and semantic search across global sanctions registries. 0 hits.',
        status: 'completed',
        confidence: 0.99
      },
      {
        id: 'evt-k104',
        timestamp: '2026-06-01T09:03:00Z',
        agentType: 'underwriter',
        layer: 10,
        layerName: 'Human-in-Loop',
        action: 'Approve KYC',
        detail: 'KYC status set to CLEAR. STP approved.',
        status: 'completed'
      }
    ]
  },
  {
    id: 'KYC-2026-002',
    customerId: 'CUST-003',
    customerName: 'David V. Koch',
    customerType: 'individual',
    country: 'Germany',
    investigationType: 'periodic-review',
    status: 'flagged',
    riskLevel: 'high',
    createdAt: '2026-06-03T08:15:00Z',
    updatedAt: '2026-06-03T08:19:00Z',
    decision: 'refer',
    decisionReason: 'Potential PEP connection found. Client is the brother of a local German municipal politician. Vector store matches 85% similarity. Off-shore shell structure holding 20% in Cayman. Refer to Compliance Officer.',
    identityVerification: {
      documentType: 'Passport',
      documentNumber: 'C12345678',
      verified: true,
      livenessCheck: 'pass',
      matchScore: 95,
      findings: ['German Passport chip signed and valid', 'Liveness match score 95%']
    },
    sanctionsScreening: {
      listsChecked: ['OFAC SDN', 'EU Consolidated List', 'UK Consolidated List'],
      matchesFound: [
        {
          listName: 'PEP Database - Western Europe',
          matchedName: 'Daniel Koch (brother)',
          matchScore: 85,
          matchType: 'fuzzy',
          details: 'Daniel Koch currently serving as Deputy Mayor in local municipal council'
        }
      ],
      overallResult: 'potential-match'
    },
    uboAnalysis: {
      entities: [
        {
          name: 'David V. Koch',
          type: 'individual',
          ownership: 80,
          country: 'Germany',
          isPEP: false,
          isSanctioned: false,
          children: []
        },
        {
          name: 'Pacific Trade Winds Corp',
          type: 'company',
          ownership: 20,
          country: 'Cayman Islands',
          isPEP: false,
          isSanctioned: false,
          children: [
            {
              name: 'Daniel Koch',
              type: 'individual',
              ownership: 100, // indirect 20%
              country: 'Germany',
              isPEP: true, // Politically Exposed
              isSanctioned: false
            }
          ]
        }
      ],
      maxDepth: 3,
      circularOwnership: false,
      shellCompanyIndicators: true,
      findings: ['Cayman shell holds 20% equity', 'UBO of Cayman shell is PEP (Daniel Koch)']
    },
    transactionMonitoring: {
      totalTransactions: 45,
      flaggedTransactions: 3,
      typologies: [
        {
          type: 'layering',
          confidence: 0.75,
          transactionCount: 3,
          totalAmount: 150000,
          description: 'Three consecutive round-sum transfers of EUR 50,000 from Germany account to Cayman holding'
        }
      ],
      overallRisk: 'high'
    },
    agentTrail: [
      {
        id: 'evt-k201',
        timestamp: '2026-06-03T08:15:15Z',
        agentType: 'orchestrator',
        layer: 1,
        layerName: 'Context Layer',
        action: 'Load Rules',
        detail: 'Periodic review for EU customer triggered. Context loaded.',
        status: 'completed'
      },
      {
        id: 'evt-k202',
        timestamp: '2026-06-03T08:16:30Z',
        agentType: 'kyc',
        layer: 5,
        layerName: 'Tooling Layer',
        action: 'Verify Passport',
        detail: 'German passport verified. Dukcapil equivalent API returned pass.',
        status: 'completed',
        confidence: 0.95
      },
      {
        id: 'evt-k203',
        timestamp: '2026-06-03T08:17:45Z',
        agentType: 'kyc',
        layer: 4,
        layerName: 'Memory Layer (Vector Store)',
        action: 'PEP Screening',
        detail: 'Fuzzy match hit: Daniel Koch (Brother, PEP). Similarity score: 85%. Tracing ownership chain.',
        status: 'completed',
        confidence: 0.85
      },
      {
        id: 'evt-k204',
        timestamp: '2026-06-03T08:18:30Z',
        agentType: 'kyc',
        layer: 3,
        layerName: 'Orchestration Layer',
        action: 'Trace UBO Chain',
        detail: 'Identified 20% holding in Pacific Trade Winds Corp (Cayman). UBO is Daniel Koch (PEP). Off-shore shell indicator: TRUE.',
        status: 'completed',
        confidence: 0.93
      },
      {
        id: 'evt-k205',
        timestamp: '2026-06-03T08:19:00Z',
        agentType: 'orchestrator',
        layer: 10,
        layerName: 'Human-in-Loop',
        action: 'Refer to Human',
        detail: 'Referral triggered. Transferred file to compliance queue for Enhanced Due Diligence (EDD) sign-off.',
        status: 'completed'
      }
    ]
  },
  {
    id: 'KYC-2026-003',
    customerId: 'CUST-004',
    customerName: 'Alexander V. Smirnov',
    customerType: 'individual',
    country: 'Russia',
    investigationType: 'onboarding',
    status: 'blocked',
    riskLevel: 'critical',
    createdAt: '2026-06-04T14:20:00Z',
    updatedAt: '2026-06-04T14:22:00Z',
    decision: 'block',
    decisionReason: 'Confirmed match on EU Consolidated List of Sanctions and OFAC SDN List. Match score 98%. System auto-block enforced, zero bypass allowed.',
    identityVerification: {
      documentType: 'Passport',
      documentNumber: 'RU87654321',
      verified: true,
      livenessCheck: 'pass',
      matchScore: 98,
      findings: ['Russian passport verified', 'Facial match matches passport metadata']
    },
    sanctionsScreening: {
      listsChecked: ['OFAC SDN', 'EU Consolidated', 'SECO Switzerland', 'MAS list'],
      matchesFound: [
        {
          listName: 'OFAC SDN',
          matchedName: 'ALEXANDER SMIRNOV',
          matchScore: 98,
          matchType: 'exact',
          details: 'Associated with Russian military industry conglomerate. Executive Officer.'
        }
      ],
      overallResult: 'confirmed-match'
    },
    uboAnalysis: {
      entities: [
        {
          name: 'Alexander V. Smirnov',
          type: 'individual',
          ownership: 100,
          country: 'Russia',
          isPEP: false,
          isSanctioned: true
        }
      ],
      maxDepth: 1,
      circularOwnership: false,
      shellCompanyIndicators: false,
      findings: ['Direct owner is a sanctioned individual']
    },
    transactionMonitoring: {
      totalTransactions: 0,
      flaggedTransactions: 0,
      typologies: [],
      overallRisk: 'critical'
    },
    agentTrail: [
      {
        id: 'evt-k301',
        timestamp: '2026-06-04T14:20:10Z',
        agentType: 'orchestrator',
        layer: 1,
        layerName: 'Context Layer',
        action: 'Load Schemas',
        detail: 'Onboarding checks for high-risk jurisdiction. Sanctions check mandatory.',
        status: 'completed'
      },
      {
        id: 'evt-k302',
        timestamp: '2026-06-04T14:21:00Z',
        agentType: 'kyc',
        layer: 4,
        layerName: 'Memory (Vector Store)',
        action: 'Sanctions Check',
        detail: 'SDN search returned EXACT match: Alexander Smirnov. Active sanctions status: TRUE.',
        status: 'completed',
        confidence: 0.98
      },
      {
        id: 'evt-k303',
        timestamp: '2026-06-04T14:21:40Z',
        agentType: 'underwriter',
        layer: 7,
        layerName: 'Governance & Security',
        action: 'Enforce Business Guardrails',
        detail: 'Sanction block rule active. Non-compliance alert sent. Decision: Auto-Block.',
        status: 'completed',
        confidence: 1.0
      },
      {
        id: 'evt-k304',
        timestamp: '2026-06-04T14:22:00Z',
        agentType: 'orchestrator',
        layer: 10,
        layerName: 'Human-in-Loop',
        action: 'Block Account',
        detail: 'Customer blacklisted. Legal compliance filing generated.',
        status: 'completed'
      }
    ]
  },
  // Active / Pending cases to be run in the UI
  {
    id: 'KYC-2026-004',
    customerId: 'CUST-007',
    customerName: 'Richard Branson Corp Ltd',
    customerType: 'corporate',
    country: 'United Kingdom',
    investigationType: 'periodic-review',
    status: 'pending',
    riskLevel: 'medium',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    agentTrail: []
  },
  {
    id: 'KYC-2026-005',
    customerId: 'CUST-010',
    customerName: 'Pacific Trade Winds Corp',
    customerType: 'corporate',
    country: 'Cayman Islands',
    investigationType: 'trigger-event',
    status: 'pending',
    riskLevel: 'high',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    agentTrail: []
  }
];
