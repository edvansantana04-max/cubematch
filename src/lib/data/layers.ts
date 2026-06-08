import { LayerInfo } from '../types';

export const mockLayers: LayerInfo[] = [
  {
    id: 1,
    name: 'Context Layer',
    description: 'Assemble all information an AI agent is given before it begins reasoning at runtime from Domain Expertise, Live Task Context, and Jurisdiction Rules.',
    status: 'active',
    bestPractices: [
      'Maintain a versioned persona library per product and jurisdiction.',
      'Enrich runtime context with real-time market data feeds and bureau pre-scores.',
      'Apply four-eyes approval to config changes with automated diff alerts to compliance teams.'
    ],
    bankingApplicability: 'Applicable in loading custom NRIC/passport schemas, region-specific DTI threshold config, and credit policies dynamically.'
  },
  {
    id: 2,
    name: 'Model Selection',
    description: 'Choose the right AI model for each specific task, balancing reasoning depth, cost, and speed.',
    status: 'active',
    bestPractices: [
      'Use high-capability reasoning models for pipeline sequencing, final credit underwriting, and fraud investigations.',
      'Use fast and cost-efficient models for document classification, form validation, and simple string matching.',
      'Implement A/B evaluation harnesses to validate model accuracy before promotion.'
    ],
    bankingApplicability: 'Underwriting runs on advanced models for auditability, whereas OCR validation runs on fast models to save cost.'
  },
  {
    id: 3,
    name: 'Orchestration & Agent Loop',
    description: 'Coordinate the execution loop (Reason → Act → Observe) and run concurrent agent streams (e.g. Credit, Fraud, KYC running in parallel).',
    status: 'active',
    bestPractices: [
      'Hard turn cap to prevent runaway loops.',
      'Circuit breaker halts after 3 consecutive tool failures.',
      'Asynchronous execution for non-blocking operations.',
      'Crash-recovery resumes mid-pipeline from state databases.'
    ],
    bankingApplicability: 'Running KYC, Credit Risk, and AML verification concurrently to reduce processing time.'
  },
  {
    id: 4,
    name: 'Memory & Retrieval',
    description: 'Persist structured agent state in relational databases and retrieve semantic similarity concepts using a Vector Store.',
    status: 'active',
    bestPractices: [
      'Enforce immutable audit rows — agent outputs should be append-only with timestamps.',
      'Refresh vector store nightly with official sanctions updates.',
      'Utilize phonetic matching (Soundex/Metaphone) on PEP screening to catch name variations.'
    ],
    bankingApplicability: 'Sanctions matching (OFAC, UN lists) where exact name matches fail but semantic and phonetic checks flag aliases.'
  },
  {
    id: 5,
    name: 'Tooling Layer',
    description: 'Expose banking API endpoints (Credit bureaus, property registries, KYC screening databases) through a secure server with least-privilege access.',
    status: 'active',
    bestPractices: [
      'Identical interfaces for mock and live connectors so switching requires zero agent-code changes.',
      'Apply strict rate limits and caching on expensive credit bureau endpoints.'
    ],
    bankingApplicability: 'Mocking bureaus and credit scoring calculations in staging, then swapping to real bureaus in production seamlessly.'
  },
  {
    id: 6,
    name: 'Evaluation & Reflection',
    description: 'Provide in-loop self-correction mechanisms and conflict resolution when agents disagree.',
    status: 'active',
    bestPractices: [
      'Tool errors returned as explicit failure signals so agent can self-correct parameters.',
      'Run explicit weighted conflict resolution when credit risk and fraud agents disagree.',
      'Publish conflict resolution logs to a model-risk registry for audit obligations.'
    ],
    bankingApplicability: 'If Credit Agent approves but Fraud Agent flags, the Underwriter agent runs cross-agent arbitration.'
  },
  {
    id: 7,
    name: 'Governance & Security',
    description: 'Enforce non-overridable business guardrails (e.g., auto-decline on sanctions match, DTI > 50%). Manage credentials and tenant isolation.',
    status: 'active',
    bestPractices: [
      'Auto-decline on: sanctions match, active non-performing loans, or critical DTI threshold. AI cannot override these.',
      'Enforce tenant isolation on database level to prevent cross-organization data leakage.'
    ],
    bankingApplicability: 'Enforcing the policy that no credit card can be approved if DTI ratio is greater than 50%.'
  },
  {
    id: 8,
    name: 'Cost Tracking',
    description: 'Record input/output token consumption, agent turns, and compute duration per run to optimize compute budget.',
    status: 'active',
    bestPractices: [
      'Implement prompt caching to achieve up to 80% input cost savings.',
      'Generate cost attribution codes by business product lines.',
      'Trigger alerts when per-application compute cost exceeds product profit margins.'
    ],
    bankingApplicability: 'Tracking the dollar cost of processing each loan application and allocating it to retail or corporate divisions.'
  },
  {
    id: 9,
    name: 'Observability',
    description: 'Emit structured JSON logs and real-time events over WebSockets to feed dashboards and auditable decision trails.',
    status: 'active',
    bestPractices: [
      'Tag every log line with AppID, AgentType, ToolName, and RunID.',
      'Retain immutable decision audit logs for the regulatory minimum (7 years).',
      'Broadcast WebSocket events to live operations dashboards.'
    ],
    bankingApplicability: 'Generating transaction lineage graphs for internal auditors and regulators to explain why a loan was approved.'
  },
  {
    id: 10,
    name: 'Human-in-Loop',
    description: 'The final authority and boundary where the system refers edge-cases to human credit officers with a structured brief.',
    status: 'active',
    bestPractices: [
      'Provide structured brief (Proposal with explanation) instead of a blank page to the manual investigator.',
      'Track human override rates to calibrate confidence thresholds and trigger model retrain cycles.'
    ],
    bankingApplicability: 'Low-risk applications are auto-approved (Straight-Through), whereas high-risk or conflicting signals are referred.'
  }
];
export default mockLayers;
