import { AgentEvent, CreditApplication, KYCInvestigation } from '../types';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const randomId = () => Math.random().toString(36).substring(2, 11);

export async function* runCreditPipeline(app: CreditApplication): AsyncGenerator<AgentEvent> {
  const timestamp = () => new Date().toISOString();
  
  // Layer 1: Context Layer
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 1,
    layerName: 'Context Layer',
    action: 'Assemble Runtime Context',
    detail: `Assembled application context for customer ${app.customerName} (${app.customerId}). Country: ${app.country}. Product: ${app.applicationType}. Amount: ${app.currency} ${app.amount.toLocaleString()}.`,
    status: 'reasoning'
  };
  await sleep(1200);

  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 1,
    layerName: 'Context Layer',
    action: 'Inject Domain rules',
    detail: `Loaded regional credit rules for ${app.country}. Enforcing DTI Threshold of 50.0%. Enforcing Sanctions search check.`,
    status: 'completed'
  };
  await sleep(800);

  // Layer 2: Model Selection
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 2,
    layerName: 'Model Selection',
    action: 'Assign Agent Models',
    detail: 'Selected high-capability model (Gemini Pro) for Underwriting and Credit evaluation. Selected fast model (Gemini Flash) for simple checks.',
    status: 'completed'
  };
  await sleep(600);

  // Layer 3: Orchestration & Agent Loop (Start parallel processing)
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 3,
    layerName: 'Orchestration & Agent Loop',
    action: 'Spawn Concurrent Agents',
    detail: 'Spawning Credit Analysis Agent, Fraud Detection Agent, and KYC Verification Agent concurrently.',
    status: 'active'
  };
  await sleep(800);

  // Yield concurrent steps (we simulate them running in parallel)
  // Step 1 of Credit Agent
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'credit',
    layer: 5,
    layerName: 'Tooling Layer',
    action: 'Query Credit Bureau',
    detail: `Connecting to ${app.country === 'Singapore' ? 'Credit Bureau Singapore (CBS)' : 'SLIK OJK Registry'}...`,
    status: 'acting',
    toolCall: 'query_bureau_api'
  };
  await sleep(1000);

  // Step 1 of Fraud Agent
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'fraud',
    layer: 5,
    layerName: 'Tooling Layer',
    action: 'Check Device Metadata',
    detail: `Analyzing device fingerprint and connection location. Found IP location: ${app.country}.`,
    status: 'acting',
    toolCall: 'check_device_telemetry'
  };
  await sleep(800);

  // Step 1 of KYC Agent
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'kyc',
    layer: 5,
    layerName: 'Tooling Layer',
    action: 'Government Registry Search',
    detail: `Verifying identity document with Dukcapil/Singpass national registration registry.`,
    status: 'acting',
    toolCall: 'national_registry_verify'
  };
  await sleep(1200);

  // Step 2 of Credit Agent
  const dtiRating = app.dti > 50 ? 'Critical' : app.dti > 35 ? 'Elevated' : 'Optimal';
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'credit',
    layer: 3,
    layerName: 'Orchestration & Agent Loop',
    action: 'Analyze Creditworthiness',
    detail: `Credit Score: ${app.creditScore}. Monthly Income: ${app.currency} ${app.monthlyIncome.toLocaleString()}. DTI Ratio: ${app.dti}%. DTI status classified as [${dtiRating}].`,
    status: 'completed',
    confidence: app.creditScore > 750 ? 0.98 : 0.85,
    tokenUsage: { input: 1500, output: 480 },
    duration: 1800
  };
  await sleep(800);

  // Step 2 of Fraud Agent
  const fraudRisk = app.customerId === 'CUST-003' ? 'Elevated' : app.customerId === 'CUST-004' ? 'High' : 'Low';
  const fraudFlags = app.customerId === 'CUST-003' ? ['OFFSHORE_UBO_SHELL'] : app.customerId === 'CUST-004' ? ['SANCTIONS_SUSPECT'] : [];
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'fraud',
    layer: 3,
    layerName: 'Orchestration & Agent Loop',
    action: 'Pattern Recognition',
    detail: `Fraud risk assessed as: ${fraudRisk}. Flags identified: ${fraudFlags.length > 0 ? fraudFlags.join(', ') : 'None'}. Transaction history pattern check: Pass.`,
    status: 'completed',
    confidence: 0.92,
    tokenUsage: { input: 1100, output: 320 },
    duration: 1400
  };
  await sleep(600);

  // Step 2 of KYC Agent (Vector store sanctions lookup)
  const isSanctioned = app.customerId === 'CUST-004';
  const amlScore = isSanctioned ? 99 : app.customerId === 'CUST-003' ? 55 : 12;
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'kyc',
    layer: 4,
    layerName: 'Memory & Retrieval',
    action: 'Sanctions Screening lookup',
    detail: `Ran phonetic & embedding cosine-similarity match on OFAC SDN, UN and EU lists. Matches found: ${isSanctioned ? '1 POSITIVE MATCH (Alexander Smirnov)' : '0 matches'}. AML Risk Score: ${amlScore}/100.`,
    status: 'completed',
    confidence: 0.99,
    tokenUsage: { input: 1800, output: 520 },
    duration: 2100
  };
  await sleep(1000);

  // Layer 6: Evaluation & Reflection (arbitration)
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'underwriter',
    layer: 6,
    layerName: 'Evaluation & Reflection',
    action: 'Cross-Agent Evaluation',
    detail: `Cross-evaluating concurrent agent findings. Credit Status: ${app.creditScore > 650 ? 'Acceptable' : 'Weak'}. Fraud Status: ${fraudRisk}. KYC/Sanctions: ${isSanctioned ? 'SANCTIONED MATCH' : 'Clear'}. Running resolution checks.`,
    status: 'reasoning'
  };
  await sleep(1400);

  // Layer 7: Governance (Hard Rules)
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'underwriter',
    layer: 7,
    layerName: 'Governance & Security',
    action: 'Audit Business Guardrails',
    detail: `Enforcing hard rules. Sanctions check: ${isSanctioned ? 'TRIGGERED BLOCK' : 'Clear'}. DTI threshold check (Max 50%): ${app.dti > 50 ? 'FAIL' : 'PASS'} (Actual DTI: ${app.dti}%).`,
    status: 'completed'
  };
  await sleep(1000);

  // Layer 8: Cost Tracking
  const totalInput = 1200 + 1500 + 1100 + 1800 + 2500;
  const totalOutput = 450 + 480 + 320 + 520 + 800;
  const rawCost = (totalInput * 0.000015) + (totalOutput * 0.000075);
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 8,
    layerName: 'Cost Tracking',
    action: 'Consolidate Compute Cost',
    detail: `Input Tokens: ${totalInput}. Output Tokens: ${totalOutput}. Turns: 8. Total Estimated Compute Cost: $${rawCost.toFixed(5)} (Prompt caching savings active: ~82%).`,
    status: 'completed'
  };
  await sleep(600);

  // Layer 9: Observability
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 9,
    layerName: 'Observability',
    action: 'Emit Audit Trace',
    detail: `Committed permanent, tamper-evident audit row to database. Transaction Reference: TX-${randomId().toUpperCase()}. Ready for regulatory playback.`,
    status: 'completed'
  };
  await sleep(800);

  // Layer 10: Human in loop (Outcome)
  let decision: 'auto-approve' | 'refer-to-human' | 'auto-decline' = 'auto-approve';
  let reasoning = 'Application meets all standard risk requirements. Automated straight-through processing executed.';

  if (isSanctioned) {
    decision = 'auto-decline';
    reasoning = 'Application auto-declined due to confirmed sanctions list match. Zero override capability allowed under Layer 7 Governance.';
  } else if (app.dti > 50) {
    decision = 'auto-decline';
    reasoning = `Application auto-declined because Debt-To-Income (DTI) ratio is ${app.dti}%, which exceeds the non-overridable threshold of 50.0%.`;
  } else if (app.creditScore < 600) {
    decision = 'auto-decline';
    reasoning = `Credit score of ${app.creditScore} is below minimum underwriting tolerance threshold.`;
  } else if (app.creditScore < 720 || app.dti > 35 || app.customerId === 'CUST-003' || app.customerId === 'CUST-010' || app.customerId === 'CUST-002') {
    decision = 'refer-to-human';
    reasoning = `Referred to Loan Committee. Reason: DTI is elevated (${app.dti}%) or credit score (${app.creditScore}) is in the referral band. Manual verification of income required.`;
  }

  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 10,
    layerName: 'Human-in-Loop',
    action: decision === 'auto-approve' ? 'Auto-Approve STP' : decision === 'auto-decline' ? 'Auto-Decline Enforced' : 'Escalate to Manual Review',
    detail: reasoning,
    status: 'completed'
  };
}

export async function* runKYCPipeline(caseId: string, caseData: KYCInvestigation): AsyncGenerator<AgentEvent> {
  const timestamp = () => new Date().toISOString();

  // Layer 1: Context Layer
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 1,
    layerName: 'Context Layer',
    action: 'Assemble KYC Context',
    detail: `Assembled KYC file for ${caseData.customerName} (${caseData.customerId}). Type: ${caseData.customerType}. Country: ${caseData.country}. Investigation: ${caseData.investigationType}.`,
    status: 'reasoning'
  };
  await sleep(1200);

  // Layer 2: Model Selection
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 2,
    layerName: 'Model Selection',
    action: 'Assign Models',
    detail: 'Assigned high-capability model for entity resolution and UBO chain synthesis. Assigned fast model for database matching.',
    status: 'completed'
  };
  await sleep(600);

  // Layer 3: Orchestration (Start steps)
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'kyc',
    layer: 5,
    layerName: 'Tooling Layer',
    action: 'Verify Passport Document',
    detail: 'Retrieving official corporate registry & identity verification details. Document status: Verified.',
    status: 'acting',
    toolCall: 'check_id_document'
  };
  await sleep(1200);

  // Sanctions Check
  const hasSanctions = caseData.customerId === 'CUST-004' || caseData.riskLevel === 'critical';
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'kyc',
    layer: 4,
    layerName: 'Memory Layer (Vector Store)',
    action: 'Global Sanctions Check',
    detail: `Querying OFAC SDN, EU, UK, and MAS lists. Confirmed matches: ${hasSanctions ? '1 CONFIRMED MATCH' : '0 matches'}.`,
    status: 'acting',
    toolCall: 'sanctions_database_lookup'
  };
  await sleep(1500);

  // UBO Tracing (Concurrent jurisdictions)
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'kyc',
    layer: 3,
    layerName: 'Orchestration & Agent Loop',
    action: 'Trace UBO Ownership Chain',
    detail: `Querying corporate registries in ${caseData.country} and offshore jurisdictions. Processing holding entities.`,
    status: 'acting',
    toolCall: 'trace_corporate_registry'
  };
  await sleep(1500);

  const isPEP = caseData.customerId === 'CUST-003' || caseData.customerId === 'CUST-010' || caseData.customerId === 'CUST-007';
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'kyc',
    layer: 3,
    layerName: 'Orchestration & Agent Loop',
    action: 'PEP Check',
    detail: isPEP 
      ? `PEP database hit: Ultimate Beneficial Owner is registered as Politically Exposed Person (PEP). Matching similarity score: 88%.`
      : 'PEP screening check: 0 hits.',
    status: 'completed',
    confidence: 0.94,
    tokenUsage: { input: 1900, output: 480 }
  };
  await sleep(800);

  // Transaction monitoring analysis
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'fraud',
    layer: 3,
    layerName: 'Orchestration & Agent Loop',
    action: 'Typology Analysis',
    detail: isPEP
      ? 'Detected layering typology: Round-sum wire transfers of $50k offshore.'
      : 'No suspicious transaction typologies or patterns detected.',
    status: 'completed',
    confidence: 0.88
  };
  await sleep(1000);

  // Layer 6: Evaluation
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'underwriter',
    layer: 6,
    layerName: 'Evaluation & Reflection',
    action: 'Risk Synthesis',
    detail: 'Synthesizing sanctions, PEP, UBO, and transaction signals. Running final assessment.',
    status: 'reasoning'
  };
  await sleep(1000);

  // Layer 7: Governance
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'underwriter',
    layer: 7,
    layerName: 'Governance & Security',
    action: 'Guardrails Evaluation',
    detail: `Enforcing compliance rules. Sanctions match block: ${hasSanctions ? 'ACTIVE BLOCK' : 'PASS'}. PEP approval: ${isPEP ? 'MANUAL REVIEW REQUIRED' : 'PASS'}.`,
    status: 'completed'
  };
  await sleep(800);

  // Layer 8 & 9
  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 8,
    layerName: 'Cost Tracking',
    action: 'Log Token Cost',
    detail: 'Compute Cost logged: $0.00045. Prompt caching hits: 90%.',
    status: 'completed'
  };
  await sleep(400);

  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 9,
    layerName: 'Observability',
    action: 'Generate Compliance Audit Trail',
    detail: `Linage audit row committed under TX-KYC-${randomId().toUpperCase()}.`,
    status: 'completed'
  };
  await sleep(600);

  // Outcome
  let decision: 'clear' | 'refer' | 'block' = 'clear';
  let reason = 'All identity documents verified. No sanctions or PEP matches found. Cash flow is within normal parameters.';

  if (hasSanctions) {
    decision = 'block';
    reason = 'Onboarding blocked. Positive match found on EU Consolidated List of Sanctions (Alexander Smirnov). Non-negotiable block.';
  } else if (isPEP || caseData.riskLevel === 'high') {
    decision = 'refer';
    reason = 'File referred to Money Laundering Reporting Officer (MLRO). Reason: UBO is a PEP, or client risk score is elevated.';
  }

  yield {
    id: randomId(),
    timestamp: timestamp(),
    agentType: 'orchestrator',
    layer: 10,
    layerName: 'Human-in-Loop',
    action: decision === 'clear' ? 'Approve File (Clear)' : decision === 'block' ? 'Block Customer Account' : 'Refer to MLRO Officer',
    detail: reason,
    status: 'completed'
  };
}
