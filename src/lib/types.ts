// Agent types
export type AgentType = 'credit' | 'fraud' | 'kyc' | 'underwriter' | 'orchestrator';
export type AgentStatus = 'idle' | 'active' | 'reasoning' | 'acting' | 'observing' | 'completed' | 'error';
export type DecisionType = 'auto-approve' | 'refer-to-human' | 'auto-decline';
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type ApplicationStatus = 'pending' | 'processing' | 'approved' | 'declined' | 'referred' | 'investigating';
export type KYCStatus = 'pending' | 'clear' | 'flagged' | 'blocked' | 'investigating';

// Layer info
export interface LayerInfo {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'idle' | 'warning';
  bestPractices: string[];
  bankingApplicability: string;
}

// Agent event (for real-time streaming)
export interface AgentEvent {
  id: string;
  timestamp: string;
  agentType: AgentType;
  layer: number;
  layerName: string;
  action: string;
  detail: string;
  status: AgentStatus;
  tokenUsage?: { input: number; output: number };
  duration?: number;
  confidence?: number;
  toolCall?: string;
}

// Credit Application
export interface CreditApplication {
  id: string;
  customerId: string;
  customerName: string;
  applicationType: 'personal-loan' | 'mortgage' | 'business-loan' | 'credit-card';
  amount: number;
  currency: string;
  tenor: number; // months
  interestRate: number;
  status: ApplicationStatus;
  riskLevel: RiskLevel;
  creditScore: number;
  dti: number; // debt-to-income ratio percentage
  monthlyIncome: number;
  existingDebt: number;
  country: string;
  createdAt: string;
  updatedAt: string;
  decision?: DecisionType;
  decisionReason?: string;
  agentTrail: AgentEvent[];
  creditAnalysis?: CreditAnalysis;
  fraudAnalysis?: FraudAnalysis;
  kycResult?: KYCResult;
}

export interface CreditAnalysis {
  creditScore: number;
  scoreCategory: string;
  dtiRatio: number;
  stressTestResult: 'pass' | 'marginal' | 'fail';
  delinquencyHistory: string;
  collateralValue?: number;
  ltv?: number;
  riskRating: RiskLevel;
  confidence: number;
  findings: string[];
}

export interface FraudAnalysis {
  riskScore: number;
  flags: string[];
  velocityCheck: 'pass' | 'warning' | 'fail';
  deviceFingerprint: string;
  patternMatch: string[];
  confidence: number;
  recommendation: string;
}

export interface KYCResult {
  identityVerified: boolean;
  sanctionsMatch: boolean;
  pepMatch: boolean;
  sanctionsDetails?: string;
  pepDetails?: string;
  documentVerification: 'verified' | 'pending' | 'failed';
  amlRiskScore: number;
  confidence: number;
  findings: string[];
}

// KYC Investigation
export interface KYCInvestigation {
  id: string;
  customerId: string;
  customerName: string;
  customerType: 'individual' | 'corporate';
  country: string;
  investigationType: 'onboarding' | 'periodic-review' | 'trigger-event' | 'enhanced-due-diligence';
  status: KYCStatus;
  riskLevel: RiskLevel;
  createdAt: string;
  updatedAt: string;
  identityVerification?: IdentityVerification;
  sanctionsScreening?: SanctionsScreening;
  uboAnalysis?: UBOAnalysis;
  transactionMonitoring?: TransactionMonitoring;
  agentTrail: AgentEvent[];
  decision?: 'clear' | 'refer' | 'block';
  decisionReason?: string;
}

export interface IdentityVerification {
  documentType: string;
  documentNumber: string;
  verified: boolean;
  livenessCheck: 'pass' | 'fail' | 'pending';
  matchScore: number;
  findings: string[];
}

export interface SanctionsScreening {
  listsChecked: string[];
  matchesFound: SanctionsMatch[];
  overallResult: 'clear' | 'potential-match' | 'confirmed-match';
}

export interface SanctionsMatch {
  listName: string;
  matchedName: string;
  matchScore: number;
  matchType: 'exact' | 'fuzzy' | 'phonetic';
  details: string;
}

export interface UBOAnalysis {
  entities: UBOEntity[];
  maxDepth: number;
  circularOwnership: boolean;
  shellCompanyIndicators: boolean;
  findings: string[];
}

export interface UBOEntity {
  name: string;
  type: 'individual' | 'company';
  ownership: number;
  country: string;
  isPEP: boolean;
  isSanctioned: boolean;
  children?: UBOEntity[];
}

export interface TransactionMonitoring {
  totalTransactions: number;
  flaggedTransactions: number;
  typologies: TransactionTypology[];
  overallRisk: RiskLevel;
}

export interface TransactionTypology {
  type: 'structuring' | 'layering' | 'smurfing' | 'round-tripping' | 'unusual-pattern';
  confidence: number;
  transactionCount: number;
  totalAmount: number;
  description: string;
}

// Customer
export interface Customer {
  id: string;
  name: string;
  type: 'individual' | 'corporate';
  country: string;
  dateOfBirth?: string;
  incorporationDate?: string;
  industry?: string;
  email: string;
  phone: string;
  riskRating: RiskLevel;
  kycStatus: KYCStatus;
  totalExposure: number;
  accountsCount: number;
}

// Dashboard metrics
export interface DashboardMetrics {
  activeApplications: number;
  approvalRate: number;
  avgProcessingTime: number; // seconds
  costPerRun: number;
  totalApplications: number;
  declinedCount: number;
  referredCount: number;
  kycInvestigations: number;
  alertsPending: number;
  agentsActive: number;
}

// Pipeline stage
export interface PipelineStage {
  name: string;
  status: 'pending' | 'active' | 'completed' | 'error';
  agents: AgentType[];
  startTime?: string;
  endTime?: string;
  duration?: number;
}
