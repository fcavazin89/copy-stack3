
export type AgentRole = 'RESEARCHER' | 'TOKENOMICS' | 'COMPLIANCE' | 'ARCHITECT' | 'GTM' | 'FORGE' | 'BLUEPRINT' | 'ERP' | 'CRM' | 'PM' | 'SCRUM' | 'PO' | 'ANALYST' | 'RISK' | 'POV' | 'OVP' | 'STRESS_TESTER' | 'META_ARCHITECT' | 'SOVEREIGN_AA' | 'GRAPH_RMVP';

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  description: string;
  icon: string;
  color: string;
  systemPrompt: string;
}

export interface Message {
  id: string;
  sender: 'user' | AgentRole;
  content: string;
  timestamp: Date;
}

export interface BusinessPlan {
  name: string;
  summary: string;
  research?: string;
  tokenomics?: string;
  compliance?: string;
  architecture?: string;
  gtm?: string;
}
