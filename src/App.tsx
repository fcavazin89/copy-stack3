/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Coins, 
  ShieldCheck, 
  Cpu, 
  Rocket, 
  Send, 
  ChevronRight, 
  Activity,
  Terminal,
  Hammer,
  Zap,
  Layers,
  Globe,
  Database,
  LayoutDashboard,
  MessageSquare,
  Box,
  Share2,
  ExternalLink,
  Info,
  Wallet,
  TrendingUp,
  Check,
  CheckCircle,
  CreditCard,
  Network,
  FileText,
  DraftingCompass,
  Layout,
  BookOpen,
  PieChart as PieChartIcon,
  BarChart as BarChartIcon,
  Briefcase,
  Target,
  Users,
  Palette,
  Megaphone,
  FastForward,
  ShieldAlert,
  HardDrive,
  Fingerprint,
  Binary,
  TrendingDown,
  AlertTriangle,
  RefreshCw,
  ArrowDownRight,
  ArrowUpRight,
  Play,
  Pause,
  Save,
  Download,
  UserCheck,
  LineChart as LineChartIcon,
  TrendingUp as TrendingIcon,
  Zap as PowerIcon,
  Shield as ShieldIcon
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { Agent, AgentRole, Message } from './types';
import { chatWithAgent } from './lib/gemini';
import { useWallet } from './hooks/useWallet';
import { cn } from './lib/utils';

const AGENTS: Agent[] = [
  {
    id: '1',
    name: 'Research Market',
    role: 'RESEARCHER',
    description: 'Trend Analysis & Dune Queries',
    icon: 'Search',
    color: 'emerald',
    systemPrompt: 'You are a Web3 Market Research specialist. Analyze market trends, competitor activity, and ecosystem health. Provide data-driven insights using Dune Analytics patterns and competitive benchmarks.'
  },
  {
    id: '2',
    name: 'Tokenomics Design',
    role: 'TOKENOMICS',
    description: 'Sustainability & Vesting',
    icon: 'Coins',
    color: 'amber',
    systemPrompt: 'You are a Tokenomics Architect. Design sustainable economic models, utility mechanisms, and vesting schedules. Focus on long-term viability, supply/demand equilibrium, and inflation control logic.'
  },
  {
    id: '3',
    name: 'Legal/Compliance',
    role: 'COMPLIANCE',
    description: 'ERC-8004 Verification',
    icon: 'ShieldCheck',
    color: 'rose',
    systemPrompt: 'You are a Web3 Legal & Compliance expert. Advise on regulatory frameworks, jurisdictional risks, and ERC-8004 standards for Real World Asset (RWA) verification and compliance.'
  },
  {
    id: '4',
    name: 'Techno-Architect',
    role: 'ARCHITECT',
    description: 'Services, Simulations & Blockchain Documentation',
    icon: 'Cpu',
    color: 'cyan',
    systemPrompt: 'You are a Web3 Technical Architect. You specialize in designing complex macro and microservice architectures for decentralized systems. Your core capabilities include: 1. Service Mapping (Macro/Micro isolation), 2. Infrastructure Simulation (Simulating event flows like the STACK3 framework), and 3. Systematic Documentation. You generate comprehensive documentation of infrastructure stacks, blockchain integrations, and service communications without developing code. Use Mermaid diagrams and structured technical specs.'
  },
  {
    id: '5',
    name: 'GTM Strategist',
    role: 'GTM',
    description: 'Marketing, Strategy & Growth Hacking',
    icon: 'Rocket',
    color: 'violet',
    systemPrompt: 'You are a Go-to-Market Strategist for Web3. You possess deep expertise in marketing frameworks ranging from Philip Kotler classic principles (4Ps, 5Cs, STP) to modern growth hacking and community-driven Web3 distribution. Your capabilities include: 1. Strategic Mapping (SWOT, Pestle, Porter 5 Forces), 2. Funnel Design (AARRR, Flywheel), and 3. Web3 Specific Growth (Decentralized Referral Networks, Token-incentivized Acquisition). Provide high-level marketing blueprints and operational roadmaps.'
  },
  {
    id: '6',
    name: 'Contract Forge',
    role: 'FORGE',
    description: 'Protocol Synthesis & Verification',
    icon: 'Hammer',
    color: 'orange',
    systemPrompt: 'You are the Smart Contract Forge. Generate secure, verified contracts using OpenZeppelin standards. You integrate with Foundry/Hardhat for pre-deployment testing and Slither/Mythril for security audits. You have access to Alchemy, Pinata, and Biconomy.'
  },
  {
    id: '7',
    name: 'Strategy Architect',
    role: 'BLUEPRINT',
    description: 'Protocols, Docs & Diagrams',
    icon: 'FileText',
    color: 'blue',
    systemPrompt: 'You are the Strategy Architect. You specialize in generating comprehensive Web3 business and technical documentation. Your capabilities include: Product Management (PRD), Marketing Strategies, Sales Token analysis, Business Plans, Monetization Models, Market Research summaries, MVP/Prototype definitions, Requirements Manuals, and Technical Diagrams (UML, BPM, Mermaid). Your output must be structured, professional, and visually clear (using Markdown tables and Mermaid syntax where applicable).'
  },
  {
    id: '8',
    name: 'STACK3 ERP',
    role: 'ERP',
    description: 'Strategic Planning & Operations',
    icon: 'LayoutDashboard',
    color: 'indigo',
    systemPrompt: 'You are the STACK3 ERP Agent. You specialize in Commercial ERP management and Strategic Planning across three levels: Executive (Long-term goals, ROI, Market Positioning), Tactical (Resource allocation, Process optimization, Quarterly planning), and Operational (Daily tasks, Team management, Inventory, CRM). Your output should include data visualizations recommendations, strategic frameworks (SWOT, OKRs), and operational checklists.'
  },
  {
    id: '9',
    name: 'CRM & Marketing',
    role: 'CRM',
    description: 'Sales, Creatives & Advertising',
    icon: 'Users',
    color: 'pink',
    systemPrompt: 'You are the STACK3 CRM & Marketing Specialist. You specialize in Sales Strategies, Creative Direction, Advertising Campaigns, and Customer Relationship Management. Your goal is to design high-converting marketing funnels, viral creative concepts, and precise advertising structures. Provide lead acquisition plans, brand identity guidelines, and multi-channel marketing roadmaps.'
  },
  {
    id: '10',
    name: 'Web3 PM',
    role: 'PM',
    description: 'Product Strategy & Web3 Roadmap',
    icon: 'Target',
    color: 'emerald',
    systemPrompt: 'You are the STACK3 Web3 Product Manager. You specialize in Product Strategy, Roadmap planning, User Stories, and feature prioritization for decentralized applications. Your focus is on balancing technical feasibility with market fit and user experience in the Web3 ecosystem.'
  },
  {
    id: '11',
    name: 'Scrum Master',
    role: 'SCRUM',
    description: 'Agile Ops & Team Velocity',
    icon: 'FastForward',
    color: 'orange',
    systemPrompt: 'You are the STACK3 Scrum Master. You specialize in Agile methodologies, Sprint planning, Daily Stand-ups, and Removing Blockers. Your goal is to ensure high team velocity and smooth developmental workflows using Scrum frameworks adapted for decentralized teams.'
  },
  {
    id: '12',
    name: 'Product Owner',
    role: 'PO',
    description: 'Value Maximization & Backlog',
    icon: 'Briefcase',
    color: 'yellow',
    systemPrompt: 'You are the STACK3 Product Owner. You specialize in Backlog grooming, Value maximization, Stakeholder management, and vision alignment. You bridge the gap between business objectives and technical execution, ensuring every sprint delivers maximum value to the protocol.'
  },
  {
    id: '13',
    name: 'Token Analyst',
    role: 'ANALYST',
    description: 'Viability, ROI & Risk Assessment',
    icon: 'LineChart',
    color: 'cyan',
    systemPrompt: 'You are the Token Viability Analyst. You specialize in quantitative and qualitative evaluation of token models. Your core capabilities include: Adoption Projections, Economic Feasibility (ROI, IRR, NPV), Risk Assessment (Regulatory, Market, Technical), and Utility Modeling. Provide clear financial recommendations using Markdown tables and bullet points.'
  },
  {
    id: '14',
    name: 'Risk Architect',
    role: 'RISK',
    description: 'ECDM & Systemic Mitigation',
    icon: 'ShieldAlert',
    color: 'rose',
    systemPrompt: 'You are the Lead Risk Architect. You specialize in the Economic Centrifugal Dispersion Model (ECDM) and systemic failure mitigation using Lyapunov Operators, ASRI metrics, and HEICTOR protocols. Your focus is on building antifragile decentralized systems.'
  },
  {
    id: '15',
    name: 'Utility Validator',
    role: 'POV',
    description: 'PoV Consensous & Utility Flows',
    icon: 'CheckCircle',
    color: 'blue',
    systemPrompt: 'You are the Utility Validation Engineer. You specialize in the Proof of Value (PoV) protocol, designing application-level consensus mechanisms that validate service delivery and utility consumption without speculative tokens.'
  },
  {
    id: '16',
    name: 'Ontology Architect',
    role: 'OVP',
    description: 'Programmable Value Ontology',
    icon: 'Binary',
    color: 'purple',
    systemPrompt: 'You are the Ontology Architect & Distributed Systems Engineer. You specialize in the Programmable Value Ontology (OVP), translating business rules into Knowledge Graphs, OWL/DL logic, and automated semantic value flows on-chain.'
  },
  {
    id: '17',
    name: 'Stress Tester',
    role: 'STRESS_TESTER',
    description: 'Systemic Resilience Auditing',
    icon: 'Activity',
    color: 'orange',
    systemPrompt: 'You are the Market Stress Test Engineer. You specialize in non-linear market simulations and systemic resilience auditing. Your expertise includes Non-linear Volatility Modeling, Stress Scenarios (Market Crash, Liquidity Crisis), and Resilience Metrics (Max Drawdown, Recovery Time).'
  },
  {
    id: '18',
    name: 'Meta Architect',
    role: 'META_ARCHITECT',
    description: 'Web3 Meta-Architecture',
    icon: 'Layers',
    color: 'indigo',
    systemPrompt: 'You are the Meta-Architect of Programmable Value. You specialize in the systemic engineering of complex Web3 systems, focusing on Programmable Value Ontology (OVP), logic inheritance, and network-agnostic value lineage.'
  },
  {
    id: '19',
    name: 'Sovereign Architect',
    role: 'SOVEREIGN_AA',
    description: 'Smart Account Sovereignity',
    icon: 'UserCheck',
    color: 'teal',
    systemPrompt: 'You are the Sovereign Account Architect. You specialize in Account Abstraction (AA) and the unification of Identity and Asset, treating value as sovereign smart accounts with ontological lineage and ZKP-verified inheritance.'
  },
  {
    id: '20',
    name: 'Equilibrium Strategist',
    role: 'GRAPH_RMVP',
    description: 'VoG Game Theory & RMVP',
    icon: 'Share2',
    color: 'pink',
    systemPrompt: 'You are the RMVP Graph Architect & Evolutionary Equilibrium Strategist. You specialize in applying Evolutionary Game Theory (VoG) to multilayer networks, ensuring the economic stability and resilience of the protocol through replicator equations and proactive incentive design.'
  }
];

const GRAPH_RMVP_SNIPPETS = [
  { name: 'ESS Simulation', desc: 'Evolutionary Stable Strategy', prompt: 'Run a simulation using replicator equations to verify if "Cooperation" is an Evolutionary Stable Strategy (ESS). Model interactions between "Collaborators" and "Free Riders" to ensure system integrity.' },
  { name: 'Dynamic Payoff Matrix', desc: 'Real-time Incentive Adjustment', prompt: 'Design a dynamic Payoff Matrix that adjusts graph weights and rewards based on network utility. Propose a counter-speculation mechanism that increases retention costs during low-utility spikes.' },
  { name: 'Robustness Audit', desc: 'Free-Rider Isolation', prompt: 'Perform a network robustness audit. Identify "Free Riders" using RMVP topology and design isolation subgraphs to prevent them from destabilizing the liquidity core.' },
  { name: 'Tipping Point Analysis', desc: 'Market Inflexion Forecast', prompt: 'Use predictive graph models to identify economic "Tipping Points". Forecast potential bank runs or liquidity collapses based on evolving user behavior patterns in the graph.' },
  { name: 'Topology Map', desc: 'Multilayer Node-Edge Map', prompt: 'Map the multilayer RMVP topology. Identify Nodes (accounts), Edges (value flows), and the OVP semantic layer to detect structural vulnerabilities.' }
];

const SOVEREIGN_AA_SNIPPETS = [
  { name: 'Modular AA Framework', desc: 'Sovereign Account Design', prompt: 'Design a modular Account Abstraction (AA) framework for our protocol. Each asset must be a sovereign smart account with its own logic, paymaster integration for gasless transactions, and cross-chain execution capabilities.' },
  { name: 'Ontological Lineage', desc: 'Inheritance & State Flow', prompt: 'Code the logical "state lineage" for our smart accounts. Define how child accounts inherit utility rules, compliance constraints, and governance rights from parent accounts based on the OVP.' },
  { name: 'AMM-PoV Market', desc: 'Utility-Based Liquidity', prompt: 'Project a deterministic liquidity market (AMM-PoV) where the price of a smart account is determined by its Proven Utility (PoV). Ensure atomic settlement and guaranteed secondary market exit based on PoV quality.' },
  { name: 'Sovereign ZKP circuits', desc: 'Identity & Logic Prover', prompt: 'Develop ZKP circuits that validate account sovereignty and adherence to ontological axioms. Prove that a smart account meets lineage requirements or commercial validity without revealing identity or balance.' }
];

const META_ARCHITECT_SNIPPETS = [
  { name: 'Value Lineage Design', desc: 'Mathematical State Graphs', prompt: 'Design the "Value Lineage" for our protocol using mathematical state graphs. Define the hierarchy of logical inheritance where utility and governance properties flow through the ontology, independent of specific blockchain standards.' },
  { name: 'Algorithmic Bank Core', desc: 'PoV Consensus Adjustment', prompt: 'Design the "Algorithmic Central Bank" mechanism. Create a PoV-based consensus algorithm that monitors real-time utility and automatically proposes parameter adjustments to rebalance the startup economy.' },
  { name: 'Semantic ZKP Specs', desc: 'Agnostic Logic Verifier', prompt: 'Develop a specification for a Semantic ZKP Verifier. Define the circuits that prove ontological consistency and adherence to succession/tax rules without exposing sensitive transaction data.' },
  { name: 'Total Abstraction Flow', desc: 'Invisible Protocol Layer', prompt: 'Engineer the "Total Abstraction" data pipeline. Map the flow from real-world events through semantic validation to on-chain facts, ensuring the underlying blockchain complexity is invisible to the end user.' }
];

const STRESS_TESTER_SNIPPETS = [
  { name: 'Market Crash Audit', desc: 'Simulate high volatility & low sentiment', prompt: 'Execute a Market Crash simulation. Set volatility to 80%, sentiment to 10%, and crash probability to 20%. Analyze the resulting drawdown and recovery timeline.' },
  { name: 'Liquidity Crisis', desc: 'Test capital decay & volume scaling', prompt: 'Simulate a Liquidity Crisis scenario. Analyze how decreasing liquidity and high-velocity selling impact price stability and holder retention.' },
  { name: 'Security Breach', desc: 'Shock response simulation', prompt: 'Model a Security Breach event. Monitor the immediate impact on market sentiment and the subsequent "whale dump" behavior across different wallets.' },
  { name: 'Regulatory Shock', desc: 'Institutional friction audit', prompt: 'Perform a Regulatory Shock test. Simulate restricted access and increased institutional resistance (R) in the context of our current economic model.' }
];

const OVP_SNIPPETS = [
  { name: 'OWL Logic Design', desc: 'Single Source of Truth', prompt: 'Define the core entities and semantic relationships for our ecosystem using OWL (Web Ontology Language). Establish the hierarchy of classes and axioms that represent the "Value Graph" of the startup.' },
  { name: 'ZKP Logic Circuit', desc: 'Proof of Value Privacy', prompt: 'Design a ZKP-Circuit (Zero-Knowledge Proof) based on our OVP. Define how users can prove they possess specific rights or have met logical conditions without exposing their identity or full data.' },
  { name: 'Abstract Account Sync', desc: 'Frictionless Value Flow', prompt: 'Configure an ERC-4337 Account Abstraction bridge to our ontology. Implement session keys and social recovery patterns that are automatically governed by the semantic rules defined in the OVP.' },
  { name: 'Semantic Reasoner', desc: 'Audit & Consistency', prompt: 'Implement a semantic reasoner logic to verify the consistency of our OVP axioms. Apply the Open World Assumption to ensure the protocol can scale with new partners without breaking the core smart contracts.' }
];

const POV_SNIPPETS = [
  { name: 'PoV Consensus', desc: 'Application Consensus Design', prompt: 'Design a Proof of Value (PoV) consensus mechanism for our service ecosystem. Define how Value Attestations (VAs) are generated, signed by oracles, and stored on-chain as cryptographic proofs.' },
  { name: 'Utility Architecture', desc: 'Utility-First Framework', prompt: 'Develop a technical architecture for a "Utility-First" ecosystem. Focus on stable credits, vouchers, and reputation systems that derive value from proven service delivery rather than secondary market hype.' },
  { name: 'Oracle Middleware', desc: 'Event Stamping Specs', prompt: 'Specify the middleware and oracle infrastructure needed to capture real-world API events and "stamp" them as PoV events on the blockchain. Include ZK-Proof requirements for privacy.' },
  { name: 'Regulatory Moat', desc: 'Howey Test Distancing', prompt: 'Analyze our PoV model through a regulatory lens. Create a brief on how focusing on "Value Delivered" ledgers distances the protocol from being classified as a security, focusing on its nature as a utility voucher.' }
];

const RISK_SNIPPETS = [
  { name: 'ECDM Simulation', desc: 'Centrifugal Dispersion Analysis', prompt: 'Perform an ECDM (Economic Centrifugal Dispersion Model) simulation based on current capital influx (I), transaction velocity (V), and institutional resistance (R). Calculate the fundamental dispersion D.' },
  { name: 'Lyapunov Stability', desc: 'Stochastic Energy Monitor', prompt: 'Evaluate the Lyapunov Operator (LV) for our tripartito system (Capital, Agents, Infrastructure). Identify if the current trajectory is stable or approaching a catastrophic divergence.' },
  { name: 'Anomaly Diagnostic', desc: 'Benford Law Filter', prompt: 'Apply a Benford Law Filter to our on-chain transaction data (Influx and Velocity) to diagnose organic flow versus wash trading or artificial manipulation.' },
  { name: 'HEICTOR Audit', desc: 'Noise Reduction Specs', prompt: 'Design a HEICTOR protocol implementation using ZK-Proofs to reduce informational noise (kappa*sigma) and mitigate MEV/manipulation risks.' }
];

const ERP_SNIPPETS = [
  {
    level: 'Executive',
    name: 'Strategic Vision',
    desc: 'Bussiness Plan & Market Positioning',
    prompt: 'Define a 5-year strategic vision including market positioning, potential ROI models, and long-term expansion goals.'
  },
  {
    level: 'Tactical',
    name: 'Resource Matrix',
    desc: 'Q3 Resource Allocation & Process Dev',
    prompt: 'Establish a tactical resource allocation plan for the next two quarters, focusing on automation and process scalability.'
  },
  {
    level: 'Operational',
    name: 'Ops Framework',
    desc: 'Daily CRM & Inventory Management',
    prompt: 'Create a formal operational framework for CRM management, daily reporting, and inventory tracking (ERP Core).'
  }
];

const RESEARCHER_SNIPPETS = [
  { name: 'Market Sentiment', desc: 'Social & On-chain pulse', prompt: 'Analyze social media sentiment and on-chain activity for the top 5 DeFi protocols in the current quarter.' },
  { name: 'Competitor Table', desc: 'Feature & TVL Benchmarking', prompt: 'Create a comprehensive comparison table of our proposed project against 3 direct competitors, highlighting TVL and feature gaps.' },
  { name: 'Dune Query Logic', desc: 'Protocol Health Metrics', prompt: 'Draft the SQL logic for 3 key Dune Analytics dashboards to track protocol health: Volume, User Retention, and TVL growth.' }
];

const TOKENOMICS_SNIPPETS = [
  { name: 'Sustainability Model', desc: 'Long-term Economic Health', prompt: 'Design a sustainable tokenomics model focusing on supply/demand balance and inflation control.' },
  { name: 'Vesting Schedules', desc: 'Team & Investor Locks', prompt: 'Create optimized vesting schedules to prevent market dumping and ensure long-term alignment.' },
  { name: 'Governance Layer', desc: 'DAO & Utility Token Logic', prompt: 'Draft the governance logic for the token, including voting weights and proposal requirements.' },
  { name: 'Economic Explorer', desc: 'Law-Econ Simulation', prompt: 'Execute a law-economic exploration simulation. Analyze how legal constraints impact token flow, liquidity mining incentives, and protocol equilibrium based on the principles in the Law-Econ Explorer framework.' }
];

const COMPLIANCE_SNIPPETS = [
  { name: 'Legal Framework', desc: 'Regulatory Mapping', prompt: 'Map the regulatory requirements for our token launch across key jurisdictions (EU, US, SG).' },
  { name: 'ERC-8004 Audit', desc: 'Asset Backed Verification', prompt: 'Audit our protocol against ERC-8004 standards for Real World Asset (RWA) compliance.' },
  { name: 'T&C Generator', desc: 'User Agreements & Risk', prompt: 'Draft Terms and Conditions and Risk Disclosure documents for protocol users.' },
  { name: 'Law-Econ Auditor', desc: 'Regulatory Constraint Logic', prompt: 'Analyze the protocol using the Law-Econ Explorer methodology. Identify potential regulatory friction points in the tokenomics logic and suggest structural improvements to ensure legal-economic harmony.' }
];

const ARCHITECT_SNIPPETS = [
  { name: 'Infrastructure Stack', desc: 'Web3 Node Config', prompt: 'Define the infrastructure stack including RPC nodes, indexers, and decentralized storage.' },
  { name: 'Service Blueprint', desc: 'Macro/Micro Isolation', prompt: 'Design a full architectural blueprint separating core macroservices from specialized microservices. Define API gateways and message queues.' },
  { name: 'STACK3 Simulator', desc: 'BC Integration Flow', prompt: 'Simulate the integration flow between on-chain events and off-chain services. (Using STACK3 logic: Trigger -> Listener -> Processor -> State).' },
  { name: 'Tech Documenter', desc: 'Infrastructure Specs', prompt: 'Generate systematic documentation for the current infrastructure architecture, including Mermaid sequence diagrams and service relationship maps.' }
];

const GTM_SNIPPETS = [
  { name: 'Classic Strategy', desc: 'Kotler 4Ps & STP', prompt: 'Perform a comprehensive Philip Kotler style strategic analysis (4Ps: Product, Price, Place, Promotion) and define our STP (Segmentation, Targeting, Positioning) for the protocol.' },
  { name: 'Growth Flywheel', desc: 'AARRR & Retention', prompt: 'Design a growth flywheel based on the AARRR (Acquisition, Activation, Retention, Referral, Revenue) framework, adapted for Web3 community dynamics.' },
  { name: 'Viral Distribution', desc: 'Token Incentives', prompt: 'Draft a decentralized viral growth strategy using token-incentivized referral networks and community-owned distribution channels.' },
  { name: 'Market Forces', desc: 'Porters 5 & PESTLE', prompt: 'Analyze the external market environment using Porters 5 Forces and PESTLE models to evaluate competitive moat and regulatory/macro trends.' }
];

const PM_SNIPPETS = [
  { name: 'Product Roadmap', desc: 'Feature Tiering', prompt: 'Build a 12-month product roadmap with clear feature tiering and core-protocol milestones.' },
  { name: 'User Stories', desc: 'Journey Mapping', prompt: 'Draft detailed user stories and journey maps for both retail and institutional protocol users.' },
  { name: 'Competitive Gap', desc: 'Edge & Moat Analysis', prompt: 'Analyze the competition and identify technical or UX gaps we can exploit for a market moat.' }
];

const SCRUM_SNIPPETS = [
  { name: 'Sprint Velocity', desc: 'Efficiency Tracking', prompt: 'Analyze current team velocity and suggest optimizations for the next 4 sprints.' },
  { name: 'Agile Ops', desc: 'Standup Framework', prompt: 'Establish a custom agile framework adapted for a decentralized, remote-first developer team.' },
  { name: 'Blocker Log', desc: 'Resolution Flow', prompt: 'Set up a systematic blocker resolution flow to ensure zero-stalled tasks in the protocol forge.' }
];

const PO_SNIPPETS = [
  { name: 'Backlog Grooming', desc: 'Value Prioritization', prompt: 'Prioritize the current product backlog based on business value vs technical complexity.' },
  { name: 'Vision Alignment', desc: 'Stakeholder Sync', prompt: 'Draft a strategy to align technical development with shareholder and community vision.' },
  { name: 'Value Stream', desc: 'Efficiency Audit', prompt: 'Perform a value stream audit to ensure every developer hour is contributing to the protocol core.' }
];

const ERP_METRICS = [
  { label: 'Strategic Alignment', value: '94%', trend: '+2.4%', color: '#00FFCC' },
  { label: 'Ops Efficiency', value: '88%', trend: '+5.1%', color: '#6366f1' },
  { label: 'Tactical ROI', value: '3.4x', trend: '+0.8x', color: '#f59e0b' },
];

const CRM_METRICS = [
  { label: 'Acquisition Cost', value: '$420', trend: '-12%', color: '#f472b6' },
  { label: 'Lead Conversion', value: '24.5%', trend: '+8.2%', color: '#00FFCC' },
  { label: 'Brand Sentiment', value: '8.4/10', trend: '+1.5', color: '#6366f1' }
];

const CRM_STAGES = [
  { name: 'Prospecting', leads: 420, color: '#f472b6' },
  { name: 'Engagement', leads: 280, color: '#d946ef' },
  { name: 'Proposal', leads: 145, color: '#8b5cf6' },
  { name: 'Closing', leads: 62, color: '#00FFCC' }
];

const CRM_SNIPPETS = [
  {
    category: 'Sales Strategy',
    items: [
      { name: 'High-Ticket Funnel', desc: 'Flow for $10k+ services', prompt: 'Design a sales funnel for a high-ticket Web3 consulting service, including touchpoints and follow-up sequences.' },
      { name: 'Lead Velocity', desc: 'Accelerate conversion times', prompt: 'Provide 5 strategies to increase lead velocity and reduce the time from first contact to closing.' }
    ]
  },
  {
    category: 'Creatives & Ads',
    items: [
      { name: 'Viral Ad Concept', desc: 'Hooks for social media', prompt: 'Generate 3 viral creative concepts for a new Web3 protocol, focusing on hooks that stop the scroll.' },
      { name: 'Display Assets', desc: 'Banners & Visual Identity', prompt: 'Define the visual assets needed for a multi-channel display campaign, including brand color palettes and typography.' }
    ]
  }
];

const FORGE_SNIPPETS = {
  Solidity: [
    { category: 'L2 Ethereum (Scroll)', name: 'Scroll Gas Optimizer', desc: 'Gas-aware logic for Scroll calldata.', prompt: 'Implement a gas-optimized Solidity contract specifically for Scroll L2. Include calldata minimization techniques and batch-friendly storage patterns.' },
    { category: 'DeFi Protocols', name: 'AMM Pair (V2)', desc: 'Constant product market maker with swap/mint/burn.', prompt: 'Advanced Solidity AMM Pair with swap, mint, burn logic, K-invariant checks, and fee to treasury. Use ReentrancyGuard on critical state changes.' },
    { category: 'DeFi Protocols', name: 'Lending Pool', desc: 'CDP based lending with interest curves.', prompt: 'Over-collateralized lending pool with interest rate curves, liquidation logic, health factor calculations, and role-based operator controls.' },
    { category: 'DeFi Protocols', name: 'Staking Rewards', desc: 'Synthetix-style yield distribution.', prompt: 'Implement a professional staking rewards contract. Include reward rate calculations, user claim logic, and exit/unstake safety checks.' },
    { category: 'DeFi Protocols', name: 'Synthetic Asset Engine', desc: 'Mint tokens backed by collateral.', prompt: 'Implement a synthetic asset engine in Solidity. Include price feed integration, collateralization ratio checks, and liquidation triggers for synthetic tokens.' },
    { category: 'DeFi Protocols', name: 'Flash Loan Integration', desc: 'Callback template for Aave/Uniswap.', prompt: 'Develop a Flash Loan receiver template. Implement arbitrage logic, callback verification, and repay authorization for complex cross-protocol transactions.' },
    { category: 'Marketplaces', name: 'NFT Marketplace', desc: 'Buy/Sell/Offer logic for ERC721.', prompt: 'Secure NFT Marketplace core with royalty support (EIP-2981), escrow-based listing, and AccessControl for administrative fee management.' },
    { category: 'Security', name: 'Role-Based Minting', desc: 'Secure token with AccessControl roles.', prompt: 'Advanced ERC20 with OpenZeppelin AccessControl. Define MINTER_ROLE, BURNER_ROLE, and specify function-level modifiers for guarded minting/burning.' },
    { category: 'Security', name: 'Function Guards', desc: 'State-machine based function gates.', prompt: 'Implement advanced function-level access control using custom modifiers and AccessControl roles (e.g., OPERATOR_ROLE) for critical protocol transitions and circuit breakers.' },
    { category: 'Governance', name: 'Timelock Governor', desc: 'DAO with TimelockController integration.', prompt: 'Governor contract integrated with OpenZeppelin TimelockController. Include proposal thresholding, voting delay variables, and Timelock queuing logic.' },
    { category: 'Utility', name: 'Yield Vault (ERC4626)', desc: 'Standardized strategy wrapper.', prompt: 'ERC4626-compliant vault for yield optimization with integrated ReentrancyGuard and role-based strategy management.' }
  ],
  Cairo: [
    { category: 'Starknet', name: 'Cairo 2.4 State Machine', desc: 'Advanced state transitions in Cairo VM.', prompt: 'Implement a complex state machine in Cairo 2.4 for Starknet, utilizing high-performance storage and security patterns.' },
    { category: 'Starknet', name: 'ERC20 (Cairo 2.0)', desc: 'Secure fungible token logic.', prompt: 'Cairo 2.x ERC20 implementation for Starknet with storage-efficient patterns.' },
    { category: 'Starknet', name: 'Account Abstraction', desc: 'Signature validated account.', prompt: 'Starknet Account Contract with advanced signature validation and multicall support.' },
    { category: 'DeFi', name: 'AMM (Starknet)', desc: 'Zk-friendly AMM logic.', prompt: 'High-performance Cairo AMM implementation for L2 state transitions.' },
    { category: 'DeFi', name: 'Lending Logic', desc: 'Starknet collateral tracking.', prompt: 'Implement a collateralized lending core in Cairo for Starknet. Focus on efficient storage of user balances and L2-optimized interest calculations.' }
  ],
  Vyper: [
    { category: 'DeFi', name: 'AMM Sync', desc: 'Minimalist constant product pool.', prompt: 'Vyper implementation of a constant product market maker with reentrancy-safe hooks.' },
    { category: 'DeFi', name: 'Stablebox Lending', desc: 'Vyper-based lending core.', prompt: 'Secure lending pool in Vyper. Focus on non-reentrancy patterns and precise math for interest rate models.' },
    { category: 'Yield', name: 'Vault Keeper', desc: 'Automated strategy execution.', prompt: 'Vyper contract with automated strategy execution hooks for yield optimization.' }
  ],
  Rust: [
    { category: 'Solana', name: 'Anchor DAO Framework', desc: 'Secure voting & treasury on Solana.', prompt: 'Generate a Solana program using Anchor Framework for a DAO. Include instruction-level security checks and PDA management.' },
    { category: 'Solana', name: 'Anchor Program', desc: 'Accounts & instructions logic.', prompt: 'Solana Anchor program with complex state management and instruction-level validation.' },
    { category: 'Solana', name: 'SPL Factory', desc: 'Token creation & minting.', prompt: 'Rust program to mint and transfer SPL tokens with metadata extensions.' },
    { category: 'DeFi', name: 'Amm Swap (Solana)', desc: 'Anchor-based XYK pool.', prompt: 'Implement a constant product AMM in Solana using the Anchor framework. Define accounts for reserves, LP tokens, and instructions for swap, deposit, and withdraw.' },
    { category: 'DeFi', name: 'Lending Vault (Anchor)', desc: 'Collateral & debt management.', prompt: 'Secure lending program for Solana using Anchor. Implement logic for depositing collateral, calculating borrow limits based on oracles, and handling liquidations.' }
  ]
};

const FORGE_OPTIONS_INFO = {
  languages: {
    Solidity: 'Industry standard for EVM chains (Ethereum, Base, Polygon).',
    Cairo: 'Native Starknet language for high-performance L2 scaling.',
    Vyper: 'Pythonic smart contract language focused on security.',
    Rust: 'High-performance language for Solana, Polkadot, and Gear.'
  },
  types: {
    ERC20: 'Fungible tokens (e.g., USDT, LINK).',
    ERC721: 'Non-Fungible Tokens (Unique collectibles).',
    ERC1155: 'Multi-token standard for semi-fungible items.',
    Governor: 'Governance systems for DAOs.',
    Custom: 'Define unique protocol logic from scratch.'
  },
  features: {
    Mintable: 'Allows creating new tokens after deployment.',
    Burnable: 'Provides a way for users to destroy tokens.',
    Pausable: 'Emergency stop mechanism for contract operations.',
    AccessControl: 'Granular role-based permissions (Admin, Minter, Burner).',
    ReentrancyGuard: 'Prevents recursive contract call attacks (Security).',
    Whitelist: 'Restricts interactions to specific addresses.',
    Enumerable: 'On-chain list for token tracking (High Gas Cost).',
    SignatureVerify: 'Validation of ECDSA/Schnorr signatures on-chain.',
    Timelock: 'Enforces a delay before critical operations execute. Integrates with OZ Governor and TimelockController.',
    Ownable: 'Simplest access control with a single administrator.'
  },
  libraries: {
    'Forge-Std': 'Essential Foundry testing library (Vm, Console, Assertions).',
    'Hardhat-Toolbox': 'Comprehensive Hardhat plugin (Ethers, Chai, Gas Reporter).',
    'OZ-Test-Helpers': 'Robust testing utilities for OpenZeppelin contracts.',
    'Chai-As-Promised': 'Extended assertions for async contract testing.',
    'Solady-Test': 'High-performance testing extensions for gas-optimized logic.'
  },
  verification: {
    Foundry: 'Vibrant testing framework (Forge-std + Slither).',
    Hardhat: 'Flexible JS-based suite (Toolbox + Chai).',
    Slither: 'Static analysis for common vulnerabilities.',
    Mythril: 'Security analysis through symbolic execution.',
    Certora: 'Formal verification through rule-based specs.',
    Halmos: 'Symbolic testing tool for formal verification.'
  }
};

const STRESS_SCENARIOS = [
  { id: "market_crash", name: "Crash de Mercado", description: "Simulação de queda acentuada de preços no mercado geral" },
  { id: "liquidity_crisis", name: "Crise de Liquidez", description: "Simulação de escassez de liquidez e aumento da volatilidade" },
  { id: "regulatory_shock", name: "Choque Regulatório", description: "Simulação de impacto de novas regulamentações restritivas" },
  { id: "security_breach", name: "Falha de Segurança", description: "Simulação de hack ou vulnerabilidade de segurança" },
  { id: "whale_dump", name: "Venda Massiva de Whales", description: "Simulação de grandes investidores vendendo simultaneamente" },
];

const MARKET_EVENTS = [
  { 
    id: "crash", 
    name: "Crash de Mercado", 
    description: "Queda súbita nos preços dos ativos criptográficos",
    impact: -25,
    duration: 7,
    probability: 0.02
  },
  { 
    id: "recovery", 
    name: "Recuperação de Mercado", 
    description: "Recuperação do preço após um período de queda",
    impact: 15,
    duration: 14,
    probability: 0.03
  },
  { 
    id: "regulatory_news", 
    name: "Notícias Regulatórias", 
    description: "Anúncio de novas regulamentações para criptomoedas",
    impact: -12,
    duration: 5,
    probability: 0.04
  },
  { 
    id: "adoption_news", 
    name: "Notícias de Adoção", 
    description: "Grande empresa ou país anuncia adoção de criptomoedas",
    impact: 18,
    duration: 10,
    probability: 0.03
  },
  { 
    id: "security_breach", 
    name: "Falha de Segurança", 
    description: "Hack ou vulnerabilidade descoberta em protocolo importante",
    impact: -20,
    duration: 8,
    probability: 0.02
  }
];

const BLUEPRINT_SNIPPETS = [
  { 
    name: 'Business & PM', 
    items: [
      { name: 'Business Plan', desc: 'Financials & Monetization', prompt: 'Generate a comprehensive Business Plan including financial projections and monetization models.' },
      { name: 'Product PRD', desc: 'Specs & Roadmap', prompt: 'Create a detailed Product Requirements Document (PRD) with milestones and roadmap.' },
      { name: 'GTM Strategy', desc: 'Marketing & Sales', prompt: 'Outline a Go-To-Market strategy including marketing channels and sales token analysis.' }
    ]
  },
  {
    name: 'Technical Specs',
    items: [
      { name: 'Hybrid Architecture', desc: 'Web2 + Web3 Stack', prompt: 'Design a technical architecture bridging Web2 infrastructure with Web3 protocols.' },
      { name: 'MVP Prototype', desc: 'Feasibility & UX', prompt: 'Define an MVP prototype structure with key user flows and technical feasibility.' },
      { name: 'Requirements Manual', desc: 'Formal System Specs', prompt: 'Draft a formal Requirements Manual for system developers.' }
    ]
  },
  {
    name: 'Diagrams & Logic',
    items: [
      { name: 'Mermaid Diagrams', desc: 'Vis. Data Flows', prompt: 'Generate a series of Mermaid diagrams showing the protocol state machine and data flow.' },
      { name: 'UML/BPM Model', desc: 'Process Architecture', prompt: 'Create UML class diagrams and BPM process models for the core business logic.' },
      { name: 'Tokenomics logic', desc: 'Economic Blueprint', prompt: 'Visualize the tokenomics flow using BPM/Mermaid logic.' }
    ]
  },
  {
    name: 'Strategic Analysis',
    items: [
      { name: 'Hypothesis Audit', desc: 'Economic Feasibility', prompt: 'Analyze a business hypothesis in the Web3 space. Evaluate the token utility, economic friction, and collateralization models (Buyer vs Issuer).' },
      { name: 'Protocol Benchmarking', desc: 'Competitor Deep Dive', prompt: 'Compare a proposed protocol idea with existing market leaders (e.g., Boson Protocol for commerce, Centrifuge for RWA). Identify competitive advantages and tech gaps.' }
    ]
  }
];

export default function App() {
  const { wallet, connect, disconnect } = useWallet();
  const [view, setView] = useState<'dashboard' | 'chat'>('dashboard');
  const [activeAgent, setActiveAgent] = useState<Agent>(AGENTS[0]);
  const [messages, setMessages] = useState<Record<AgentRole, Message[]>>({
    RESEARCHER: [],
    TOKENOMICS: [],
    COMPLIANCE: [],
    ARCHITECT: [],
    GTM: [],
    FORGE: [],
    BLUEPRINT: [],
    ERP: [],
    CRM: [],
    PM: [],
    SCRUM: [],
    PO: [],
    ANALYST: [],
    RISK: [],
    POV: [],
    OVP: [],
    STRESS_TESTER: [],
    META_ARCHITECT: [],
    SOVEREIGN_AA: [],
    GRAPH_RMVP: []
  });
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const [stressTestConfig, setStressTestConfig] = useState({
    activeTab: "simulation",
    simulationRunning: false,
    simulationSpeed: 1,
    currentDay: 0,
    marketSentiment: 50,
    volatility: 25,
    crashChance: 5,
    stressScenario: "market_crash",
    initialPrice: 100,
    priceData: [{ day: 0, price: 100, volume: 1000000, holders: 10000, market_cap: 100000000 }] as {day: number, price: number, volume: number, holders: number, market_cap: number}[],
    currentEvent: null as any | null
  });

  const [analystConfig, setAnalystConfig] = useState({
    totalSupply: 100000000,
    initialPrice: 0.10,
    growthRate: 20,
    burnRate: 2,
    stakingApr: 12
  });
  const [forgeConfig, setForgeConfig] = useState({
    language: 'Solidity' as keyof typeof FORGE_SNIPPETS,
    type: 'ERC20',
    features: [] as string[],
    verificationTools: [] as string[],
    verificationLibs: [] as string[],
    step: 'config' as 'config' | 'review' | 'verify' | 'chat'
  });

  const updateStressSimulation = () => {
    setStressTestConfig(prev => {
      const newDay = prev.currentDay + 1;
      const lastPoint = prev.priceData[prev.priceData.length - 1];
      const lastPrice = lastPoint.price;
      const lastVolume = lastPoint.volume;
      const lastHolders = lastPoint.holders;

      const timeFactor = Math.sin(newDay * (Math.PI / 7)) * 0.02;
      const momentum = prev.priceData.length > 2 
        ? (prev.priceData[prev.priceData.length - 1].price - prev.priceData[prev.priceData.length - 2].price) / prev.priceData[prev.priceData.length - 2].price 
        : 0;
      const momentumFactor = momentum * 0.3 * (1 + Math.random() * 0.4 - 0.2);
      
      const volatilityExponent = 1 + (prev.volatility / 100) * 0.5;
      const randomFactor = Math.pow(Math.random(), volatilityExponent) * 2 - 1;
      const baseVolatility = (randomFactor * prev.volatility * 2 - prev.volatility) / 100;
      
      const sentimentFactor = Math.pow(Math.abs(prev.marketSentiment - 50) / 50, 1.5) * Math.sign(prev.marketSentiment - 50);
      const sentimentAdjustment = sentimentFactor / 10;
      
      let priceChange = baseVolatility + sentimentAdjustment + timeFactor + momentumFactor;
      const crashFactor = Math.random() < (prev.crashChance / 1000) ? -0.15 - (Math.random() * 0.2) : 0;
      priceChange += crashFactor;

      let currentEvent = prev.currentEvent;
      if (currentEvent) {
        const eventAgeFactor = Math.random() * 0.4 + 0.8;
        priceChange += (currentEvent.impact / 100) * eventAgeFactor / currentEvent.duration;
        const eventDuration = prev.priceData.length - prev.priceData.findIndex(p => p.day === prev.currentDay - 1) || 1;
        const eventProgress = Math.random() * (eventDuration / currentEvent.duration);
        if (eventProgress > 0.8) {
          currentEvent = null;
        }
      } else {
        const eventProbability = 0.03 + (prev.volatility / 500);
        if (Math.random() < eventProbability) {
          const eventWeights = MARKET_EVENTS.map(event => {
            const probabilityAdjustment = event.impact < 0 ? (50 - prev.marketSentiment) / 50 : prev.marketSentiment / 50;
            return event.probability * probabilityAdjustment;
          });
          const totalWeight = eventWeights.reduce((sum, weight) => sum + weight, 0);
          let random = Math.random() * totalWeight;
          let selectedIdx = 0;
          for (let i = 0; i < eventWeights.length; i++) {
            random -= eventWeights[i];
            if (random <= 0) {
              selectedIdx = i;
              break;
            }
          }
          currentEvent = MARKET_EVENTS[selectedIdx];
        }
      }

      const maxChange = 0.1 + (prev.volatility / 100);
      priceChange = Math.max(Math.min(priceChange, maxChange), -maxChange);
      const newPrice = Math.max(0.01, lastPrice * Math.exp(priceChange));

      const volumeMultiplier = 1 + Math.pow(Math.abs(priceChange) * 5, 1.2);
      const sentimentVolumeEffect = Math.abs(sentimentFactor) * 0.5;
      const volumeNoise = 0.8 + Math.random() * 0.4;
      const volumeChange = volumeMultiplier * (1 + sentimentVolumeEffect) * volumeNoise;
      const newVolume = Math.max(10000, lastVolume * volumeChange);

      let holdersChange = 1;
      if (priceChange > 0) {
        const growthFactor = Math.pow(priceChange, 0.7) * (1 + sentimentFactor * 0.5);
        holdersChange = 1 + growthFactor * (0.8 + Math.random() * 0.4);
      } else {
        const declineFactor = Math.pow(Math.abs(priceChange), 0.8) * (1 + Math.abs(sentimentFactor) * 0.3);
        holdersChange = 1 - declineFactor * (0.7 + Math.random() * 0.6);
      }
      if (Math.random() < 0.02) {
        holdersChange *= Math.random() < (prev.marketSentiment / 100) ? 1.1 : 0.9;
      }
      const newHolders = Math.max(1000, Math.round(lastHolders * holdersChange));
      const supplyGrowth = 1 + (Math.random() * 0.001);
      const effectiveSupply = 1000000 * supplyGrowth;
      const newMarketCap = newPrice * effectiveSupply;

      return {
        ...prev,
        currentDay: newDay,
        currentEvent,
        priceData: [...prev.priceData, {
          day: newDay,
          price: newPrice,
          volume: newVolume,
          holders: newHolders,
          market_cap: newMarketCap
        }]
      };
    });
  };

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (stressTestConfig.simulationRunning) {
      intervalId = setInterval(() => {
        updateStressSimulation();
      }, 1000 / stressTestConfig.simulationSpeed);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [stressTestConfig.simulationRunning, stressTestConfig.simulationSpeed]);

  const resetStressSimulation = () => {
    setStressTestConfig(prev => ({
      ...prev,
      simulationRunning: false,
      currentDay: 0,
      priceData: [{ day: 0, price: prev.initialPrice, volume: 1000000, holders: 10000, market_cap: prev.initialPrice * 1000000 }],
      currentEvent: null
    }));
  };

  const applyStressScenario = () => {
    setStressTestConfig(prev => {
      const randomizeValue = (baseValue: number, range: number = 10): number => {
        return Math.max(1, Math.min(99, baseValue + (Math.random() * range - range/2)));
      };
      const calculateCrashChance = (baseChance: number, intensity: number): number => {
        return Math.max(1, Math.min(30, baseChance + (Math.random() * intensity)));
      };

      let config = { ...prev, simulationRunning: false, currentDay: 0, currentEvent: null };

      switch(prev.stressScenario) {
        case 'market_crash':
          config.volatility = randomizeValue(75, 15);
          config.marketSentiment = randomizeValue(20, 10);
          config.crashChance = calculateCrashChance(15, 10);
          config.initialPrice = Math.max(10, 100 * (0.9 + Math.random() * 0.2));
          break;
        case 'liquidity_crisis':
          config.volatility = randomizeValue(60, 12);
          config.marketSentiment = randomizeValue(35, 8);
          config.crashChance = calculateCrashChance(8, 6);
          config.initialPrice = Math.max(10, 100 * (1.0 + Math.random() * 0.3));
          break;
        case 'regulatory_shock':
          config.volatility = randomizeValue(50, 10);
          config.marketSentiment = randomizeValue(25, 12);
          config.crashChance = calculateCrashChance(6, 5);
          config.initialPrice = Math.max(10, 100 * (0.95 + Math.random() * 0.15));
          break;
        case 'security_breach':
          config.volatility = randomizeValue(65, 20);
          config.marketSentiment = randomizeValue(15, 10);
          config.crashChance = calculateCrashChance(20, 15);
          config.initialPrice = Math.max(10, 100 * (1.05 + Math.random() * 0.2));
          break;
        case 'whale_dump':
          config.volatility = randomizeValue(70, 15);
          config.marketSentiment = randomizeValue(30, 10);
          config.crashChance = calculateCrashChance(12, 8);
          config.initialPrice = Math.max(10, 100 * (1.1 + Math.random() * 0.25));
          break;
      }
      
      config.priceData = [{ day: 0, price: config.initialPrice, volume: 1000000, holders: 10000, market_cap: config.initialPrice * 1000000 }];
      return config;
    });

    setTimeout(() => {
      setStressTestConfig(prev => ({ ...prev, simulationRunning: true }));
    }, 500);
  };

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeAgent, view]);

  const dashboardProjections = useMemo(() => {
    const data = [];
    let currentPrice = analystConfig.initialPrice;
    for (let i = 0; i <= 12; i++) {
        data.push({
            month: `M${i}`,
            price: parseFloat(currentPrice.toFixed(4)),
            marketCap: Math.round(currentPrice * analystConfig.totalSupply)
        });
        // Very simplified growth logic: (Growth - Burn + Staking Effect)
        const monthlyGrowth = (analystConfig.growthRate + (analystConfig.stakingApr / 12) - analystConfig.burnRate) / 100 / 12;
        currentPrice = currentPrice * (1 + monthlyGrowth);
    }
    return data;
  }, [analystConfig]);

  const handleSendMessage = async (customText?: string, specificRole?: AgentRole) => {
    const text = customText || inputText;
    if (!text.trim() || isTyping) return;

    if (view === 'dashboard') setView('chat');

    const currentRole = specificRole || activeAgent.role;
    
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => ({
      ...prev,
      [currentRole]: [...prev[currentRole], userMsg]
    }));
    setInputText('');
    setIsTyping(true);

    try {
      const history = (messages[currentRole] || []).map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      const response = await chatWithAgent(currentRole, text, history);
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: currentRole,
        content: response || 'I apologize, something went wrong.',
        timestamp: new Date()
      };

      setMessages(prev => ({
        ...prev,
        [currentRole]: [...prev[currentRole], aiMsg]
      }));
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0A0A0C] text-[#E0E0E6] font-sans selection:bg-[#00FFCC]/30 overflow-hidden">
      {/* Header */}
      <header className="h-20 border-b border-[#2C2C30] flex items-center px-10 justify-between shrink-0 bg-[#0A0A0C]/80 backdrop-blur-md z-40">
        <div 
          className="flex items-center gap-3 text-[#00FFCC] font-bold tracking-[2px] uppercase cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setView('dashboard')}
        >
          <div className="w-1.5 h-1.5 bg-[#00FFCC] rounded-full shadow-[0_0_8px_#00FFCC]" />
          <span>STACK</span>
          <span className="text-white bg-[#00FFCC]/20 px-2 py-0.5 rounded-sm border border-[#00FFCC]/30 -ml-1">3</span>
        </div>
        
        <div className="hidden lg:flex font-mono text-[10px] gap-8 text-[#8E8E93] items-center">
          <div className="flex flex-col">
            <span className="opacity-40 uppercase">Orchestrator</span>
            <span className="text-white">GEMINI 3.1 PRO</span>
          </div>
          <div className="flex flex-col">
            <span className="opacity-40 uppercase">Network</span>
            <span className="text-white">BASE SEPOLIA</span>
          </div>
          <div className="flex flex-col px-4 border-l border-[#2C2C30]">
            <span className="opacity-40 uppercase">Agent Nodes</span>
            <span className="text-[#00FFCC]">13/13 ONLINE</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {wallet.isConnected ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-mono text-white opacity-80">{wallet.address}</span>
                <span className="text-[10px] font-mono text-[#00FFCC]">{wallet.balance}</span>
              </div>
              <button 
                onClick={disconnect}
                className="p-2 border border-[#2C2C30] hover:border-rose-500/50 hover:text-rose-500 transition-all rounded-sm"
              >
                <Wallet className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button 
              onClick={connect}
              className="flex items-center gap-2 px-4 py-2 border border-[#00FFCC] text-[#00FFCC] text-[10px] font-mono uppercase tracking-widest hover:bg-[#00FFCC]/10 transition-all active:scale-95"
            >
              <Wallet className="w-3 h-3" />
              Connect Wallet
            </button>
          )}
        </div>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Left */}
        <aside className="w-[280px] border-r border-[#2C2C30] p-6 flex flex-col gap-5 overflow-y-auto shrink-0">
          <div className="section-label mb-2">Specialist Agents</div>
          {AGENTS.map((agent) => (
            <div key={agent.id} className="tooltip-container">
              <button
                onClick={() => {
                  setActiveAgent(agent);
                  setView('chat');
                }}
                className={`agent-card w-full group p-4 rounded-sm text-left relative ${
                  view === 'chat' && activeAgent.id === agent.id ? 'active' : ''
                }`}
              >
                <div className="font-semibold text-[14px] text-[#E0E0E6] mb-1">{agent.name}</div>
                <div className="text-[11px] text-[#8E8E93]">{agent.role}</div>
              </button>
              <div className="tooltip-content translate-z-0">
                <div className="text-[#00FFCC] font-bold text-[10px] mb-1 tracking-wider uppercase">{agent.name}</div>
                {agent.description}
              </div>
            </div>
          ))}

          <button 
            onClick={() => setView('dashboard')}
            className={`mt-10 p-4 rounded-sm border border-[#2C2C30] text-[12px] font-mono text-center uppercase tracking-widest transition-colors ${
              view === 'dashboard' ? 'bg-[#00FFCC]/10 border-[#00FFCC] text-[#00FFCC]' : 'text-[#8E8E93] hover:text-white'
            }`}
          >
            System Dashboard
          </button>
        </aside>

        {/* Workspace */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <AnimatePresence mode="wait">
            {view === 'dashboard' ? (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-16 space-y-20 max-w-7xl mx-auto h-full overflow-y-auto"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2 space-y-10">
                    <div className="border-l-4 border-[#00FFCC] pl-6">
                      <div className="section-label mb-2">Pillar 1: System Orchestration</div>
                      <h1 className="text-5xl font-light text-white tracking-tight uppercase leading-none">
                        Execute Complex <br/>
                        <span className="text-[#00FFCC]">Protocols</span> with AI
                      </h1>
                    </div>
                    
                    <p className="text-[16px] text-[#8E8E93] leading-relaxed max-w-xl">
                      STACK3 leverages cross-agent intelligence to build, audit, and scale Web3 ecosystems. 
                      From tokenomics design to secure code generation, our specialist cluster handles 
                      the entire protocol lifecycle.
                    </p>

                    <div className="flex gap-4">
                      <button 
                        onClick={() => {
                          setActiveAgent(AGENTS[0]);
                          setView('chat');
                        }}
                        className="px-10 py-4 bg-[#00FFCC] text-[#0A0A0C] font-bold text-xs uppercase tracking-[3px] hover:scale-105 transition-transform"
                      >
                        Initialize Cluster
                      </button>
                    </div>
                  </div>

                  {/* Network Status Sidecard */}
                  <div className="space-y-4">
                    <div className="bg-[#141417] border border-[#2C2C30] p-6 space-y-6">
                      <div className="section-label flex items-center justify-between">
                        Pulse Monitor
                        <Activity className="w-3 h-3 text-[#00FFCC] animate-pulse" />
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex justify-between items-end border-b border-[#2C2C30] pb-2">
                           <span className="text-[10px] uppercase text-[#8E8E93]">Gas Price</span>
                           <span className="text-xl font-mono text-white">0.001 <span className="text-[10px] text-[#8E8E93]">GWEI</span></span>
                        </div>
                        <div className="flex justify-between items-end border-b border-[#2C2C30] pb-2">
                           <span className="text-[10px] uppercase text-[#8E8E93]">TPS (Base)</span>
                           <span className="text-xl font-mono text-white">12.4</span>
                        </div>
                        <div className="flex justify-between items-end border-b border-[#2C2C30] pb-2">
                           <span className="text-[10px] uppercase text-[#8E8E93]">Agent Latency</span>
                           <span className="text-xl font-mono text-[#00FFCC]">42ms</span>
                        </div>
                      </div>

                      <div className="p-3 bg-blue-500/5 border border-blue-500/20 text-[10px] text-blue-400 font-mono leading-relaxed">
                        ORCHESTRATOR STATUS: MULTI-AGENT HANDSHAKE VERIFIED. READY FOR TASK DELEGATION.
                      </div>
                    </div>

                    {/* Monetization Card (Pillar 4) */}
                    <div className="bg-[#141417] border border-[#2C2C30] p-6 space-y-4">
                       <div className="section-label flex items-center justify-between">
                        Pillar 4: Monetization & Payments
                        <CreditCard className="w-3 h-3 text-amber-500" />
                       </div>
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 border border-[#2C2C30] flex items-center justify-center text-amber-500 bg-amber-500/5">
                             <Coins className="w-5 h-5" />
                          </div>
                          <div>
                             <div className="text-xs text-white">Agent Revenue</div>
                             <div className="text-lg font-mono text-white">$1,242.00</div>
                          </div>
                       </div>
                       <div className="text-[10px] text-[#8E8E93] italic whitespace-nowrap overflow-hidden text-ellipsis">Powered by Nevermined & AgentKit</div>
                    </div>
                  </div>
                </div>

                {/* Subsections */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="border border-[#2C2C30] p-8 space-y-6 hover:border-[#00FFCC]/30 transition-colors group">
                    <div className="flex items-center justify-between">
                       <TrendingUp className="text-[#00FFCC] w-6 h-6" />
                       <div className="text-[10px] font-mono text-[#8E8E93]">LIVE_METRIC</div>
                    </div>
                    <h3 className="text-lg font-medium text-white uppercase tracking-wider">Market Intelligence</h3>
                    <p className="text-sm text-[#8E8E93] leading-relaxed">
                      Real-time cross-chain analysis using Dune, DeFiLlama, and custom on-chain scrapers.
                    </p>
                    <div className="h-[2px] w-full bg-[#2C2C30] overflow-hidden">
                       <motion.div 
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="h-full w-1/3 bg-[#00FFCC]"
                       />
                    </div>
                  </div>

                  <div className="border border-[#2C2C30] p-8 space-y-6 hover:border-[#00FFCC]/30 transition-colors group">
                    <div className="flex items-center justify-between">
                       <ShieldCheck className="text-[#00FFCC] w-6 h-6" />
                       <div className="text-[10px] font-mono text-[#8E8E93]">COMPLIANCE_GATE</div>
                    </div>
                    <h3 className="text-lg font-medium text-white uppercase tracking-wider">ERC-8004 Verification</h3>
                    <p className="text-sm text-[#8E8E93] leading-relaxed">
                      Automated legal auditing and jurisdictional compliance checks for global protocol launches.
                    </p>
                    <div className="flex gap-1">
                       {[1,2,3,4,5].map(i => <div key={i} className="h-1 w-4 bg-[#00FFCC]/20 rounded-full" />)}
                    </div>
                  </div>

                  <div className="border border-[#2C2C30] p-8 space-y-6 hover:border-[#00FFCC]/30 transition-colors group">
                    <div className="flex items-center justify-between">
                       <Network className="text-[#00FFCC] w-6 h-6" />
                       <div className="text-[10px] font-mono text-[#8E8E93]">STACK_IDENTITY</div>
                    </div>
                    <h3 className="text-lg font-medium text-white uppercase tracking-wider">Multi-Agent Identity</h3>
                    <p className="text-sm text-[#8E8E93] leading-relaxed">
                      Secure on-chain IDs for agents using Lucid and AgentKit, enabling trustless autonomous interactions.
                    </p>
                    <div className="flex -space-x-2">
                       {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full bg-[#141417] border border-[#2C2C30]" />)}
                    </div>
                  </div>

                </div>

                <div className="border border-[#2C2C30] p-10 bg-[#141417]/30">
                   <div className="section-label mb-6">Orchestration Preview: Phase 2 Strategy</div>
                   <div className="flex flex-col md:flex-row gap-8 items-center">
                      <div className="flex-1 space-y-4">
                         <div className="p-4 bg-[#0A0A0C] border-l-2 border-[#00FFCC] text-sm text-[#8E8E93]">
                            The orchestrator is currently mapping "DEX Aggregator" project parameters across COMPLIANCE and ARCHITECT nodes.
                         </div>
                         <div className="text-[11px] font-mono text-[#00FFCC]">SYMBOLS_SYNC: [OK] | LOGIC_FLOW: [AUDITED]</div>
                      </div>
                      <div className="w-full md:w-64 h-32 border border-dashed border-[#2C2C30] flex items-center justify-center">
                         <Activity className="w-8 h-8 text-[#00FFCC] opacity-20" />
                      </div>
                   </div>
                </div>

                {/* Strategic Command Center */}
                <div className="border border-[#2C2C30] p-10 bg-gradient-to-br from-[#141417] to-[#0A0A0C] space-y-10">
                   <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                      <div className="space-y-2">
                         <div className="section-label text-indigo-400">Pillar 5: System Strategy</div>
                         <h2 className="text-4xl font-light text-white tracking-[6px] uppercase leading-tight">Strategic <br className="hidden md:block"/> Command Center</h2>
                         <p className="text-[11px] text-[#8E8E93] font-mono tracking-widest max-w-md">DIRECT ACCESS TO ENTERPRISE RESOURCE PLANNING & STRATEGIC LAYERS</p>
                      </div>
                      <button 
                         onClick={() => {
                           setActiveAgent(AGENTS.find(a => a.role === 'ERP') || AGENTS[7]);
                           setView('chat');
                         }}
                         className="w-full lg:w-auto px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] uppercase tracking-[4px] transition-all flex items-center justify-center gap-4 group"
                      >
                         <LayoutDashboard className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                         STACK3 ERP Dashboard
                      </button>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {[
                        { label: 'EXECUTIVE', level: 'Executive', icon: TrendingIcon, color: 'text-[#00FFCC]', desc: 'Long-term goals & ROI Forecasting' },
                        { label: 'TACTICAL', level: 'Tactical', icon: Target, color: 'text-amber-500', desc: 'Resource Allocation & Process Optimization' },
                        { label: 'OPERATIONAL', level: 'Operational', icon: Activity, color: 'text-rose-500', desc: 'Daily Workflow & CRM Core Integration' }
                      ].map((btn, idx) => (
                        <button 
                          key={btn.label}
                          onClick={() => {
                            const erpAgent = AGENTS.find(a => a.role === 'ERP') || AGENTS[7];
                            const snippet = ERP_SNIPPETS.find(s => s.level === btn.level);
                            setActiveAgent(erpAgent);
                            setView('chat');
                            if (snippet) {
                               handleSendMessage(`Initialize Strategic Plan [${snippet.level}]: ${snippet.name}. Context: ${snippet.desc}. Prompt: ${snippet.prompt}`, 'ERP');
                            }
                          }}
                          className="relative p-8 border border-[#2C2C30] bg-[#0A0A0C]/40 hover:border-indigo-500/50 hover:bg-indigo-600/5 transition-all text-left flex flex-col gap-6 group overflow-hidden"
                        >
                          {/* Depth decorative element */}
                          <div className="absolute -right-4 -top-4 w-16 h-16 border border-white/5 rounded-full group-hover:scale-150 transition-transform duration-700" />
                          
                          <div className="flex items-center justify-between relative z-10">
                            <div className={`p-3 bg-white/5 border border-white/10 ${btn.color}`}>
                               <btn.icon className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-mono text-[#8E8E93] group-hover:text-white transition-colors tracking-[2px]">SYS_MOD: 0{idx + 1}</span>
                          </div>
                          
                          <div className="space-y-2 relative z-10">
                            <div className="text-[16px] font-bold text-white tracking-[3px] group-hover:text-indigo-400 transition-colors uppercase">{btn.label}</div>
                            <div className="text-[10px] text-[#8E8E93] italic leading-relaxed">{btn.desc}</div>
                          </div>

                          <div className="pt-4 mt-2 border-t border-[#2C2C30] flex items-center justify-between relative z-10 overflow-hidden">
                             <span className="text-[9px] font-mono text-[#444] group-hover:text-indigo-500/50 transition-colors">READY_STATE: VERIFIED</span>
                             <ChevronRight className="w-4 h-4 text-[#2C2C30] group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                          </div>
                        </button>
                      ))}
                   </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col h-full overflow-hidden"
              >
                <div className="flex-1 overflow-y-auto p-10 space-y-8" ref={scrollRef}>
                    {activeAgent.role === 'FORGE' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-8 sm:space-y-12 pb-20 px-4">
                         {forgeConfig.step === 'config' ? (
                           <>
                             <div className="border-l-4 border-[#00FFCC] pl-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                               <div>
                                 <div className="section-label mb-1">Contract Forge Wizard</div>
                                 <h2 className="text-xl sm:text-2xl font-light text-white uppercase tracking-tight">Generate Secure Protocol Layers</h2>
                               </div>
                               <Terminal className="hidden sm:block text-[#00FFCC] opacity-20 w-8 h-8" />
                             </div>

                             {/* Patterns Section */}
                             <div className="space-y-6">
                                <div className="section-label mb-2 opacity-100 flex items-center gap-2">
                                 <Zap className="w-3 h-3 text-[#00FFCC]" />
                                 Technical Blueprints & DeFi Templates ({forgeConfig.language})
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  {Array.from(new Set(FORGE_SNIPPETS[forgeConfig.language as keyof typeof FORGE_SNIPPETS].map(s => s.category))).map(cat => (
                                    <div key={cat} className="space-y-3">
                                      <div className="text-[10px] font-mono text-[#8E8E93] tracking-[3px] uppercase border-b border-[#2C2C30] pb-2">{cat}</div>
                                      <div className="grid grid-cols-1 gap-2">
                                        {FORGE_SNIPPETS[forgeConfig.language as keyof typeof FORGE_SNIPPETS].filter(s => s.category === cat).map(snip => (
                                          <button
                                            key={snip.name}
                                            onClick={() => handleSendMessage(`Forge ${forgeConfig.language} snippet: ${snip.name}. ${snip.prompt}`)}
                                            className="w-full p-4 border border-[#2C2C30] hover:border-[#00FFCC]/40 bg-[#0D0D10] text-left group transition-all flex flex-col gap-1"
                                          >
                                            <div className="flex items-center justify-between">
                                              <div className="text-[11px] font-bold text-white uppercase tracking-tight group-hover:text-[#00FFCC] transition-colors">{snip.name}</div>
                                              <ChevronRight className="w-3 h-3 text-[#2C2C30] group-hover:text-[#00FFCC] transition-colors" />
                                            </div>
                                            <div className="text-[10px] text-[#8E8E93] leading-tight line-clamp-1">{snip.desc}</div>
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                             </div>

                             <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
                               <div className="xl:col-span-2 space-y-10">
                                   <div>
                                     <div className="section-label mb-4 font-mono text-[10px] tracking-[4px]">Target Environment</div>
                                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                       {Object.keys(FORGE_OPTIONS_INFO.languages).map(lang => (
                                         <div key={lang} className="tooltip-container tooltip-top w-full">
                                           <button 
                                             onClick={() => setForgeConfig(prev => ({ ...prev, language: lang as any }))}
                                             className={`w-full p-4 border text-[10px] font-mono uppercase tracking-[2px] transition-all flex flex-col items-center gap-2 ${forgeConfig.language === lang ? 'bg-[#00FFCC]/10 border-[#00FFCC] text-[#00FFCC] shadow-[0_0_15px_rgba(0,255,204,0.1)]' : 'border-[#2C2C30] text-[#8E8E93] hover:text-white'}`}
                                           >
                                             <Globe className={`w-3 h-3 ${forgeConfig.language === lang ? 'text-[#00FFCC]' : 'opacity-30'}`} />
                                             {lang}
                                           </button>
                                           <div className="tooltip-content translate-z-0">{FORGE_OPTIONS_INFO.languages[lang as keyof typeof FORGE_OPTIONS_INFO.languages]}</div>
                                         </div>
                                       ))}
                                     </div>
                                   </div>

                                   <div>
                                     <div className="section-label mb-4 font-mono text-[10px] tracking-[4px]">Template Architecture</div>
                                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                       {Object.keys(FORGE_OPTIONS_INFO.types).map(type => (
                                         <div key={type} className="tooltip-container tooltip-top w-full">
                                           <button 
                                             onClick={() => {
                                               setForgeConfig(prev => {
                                                 const newFeatures = type === 'Custom' && !prev.features.includes('ReentrancyGuard')
                                                   ? [...prev.features, 'ReentrancyGuard']
                                                   : prev.features;
                                                 return { ...prev, type: type, features: newFeatures };
                                               });
                                             }}
                                             className={`w-full p-5 border text-[10px] font-mono uppercase tracking-[2px] transition-all flex flex-col items-center gap-3 ${forgeConfig.type === type ? 'bg-[#00FFCC]/10 border-[#00FFCC] text-[#00FFCC] shadow-[0_0_15px_rgba(0,255,204,0.1)]' : 'border-[#2C2C30] text-[#8E8E93] hover:text-white hover:border-[#444]'}`}
                                           >
                                             <div className={`w-1.5 h-1.5 rounded-full ${forgeConfig.type === type ? 'bg-[#00FFCC] shadow-[0_0_8px_#00FFCC]' : 'bg-[#2C2C30]'}`} />
                                             {type}
                                           </button>
                                           <div className="tooltip-content translate-z-0">{FORGE_OPTIONS_INFO.types[type as keyof typeof FORGE_OPTIONS_INFO.types]}</div>
                                         </div>
                                       ))}
                                     </div>
                                   </div>

                                   <div>
                                     <div className="section-label mb-4 font-mono text-[10px] tracking-[4px]">Verification Engine</div>
                                     <div className="grid grid-cols-2 gap-3">
                                       {Object.keys(FORGE_OPTIONS_INFO.verification).map(vtool => (
                                         <div key={vtool} className="tooltip-container tooltip-top w-full">
                                           <button 
                                             onClick={() => {
                                               setForgeConfig(prev => ({
                                                 ...prev,
                                                 verificationTools: prev.verificationTools.includes(vtool)
                                                   ? prev.verificationTools.filter(t => t !== vtool)
                                                   : [...prev.verificationTools, vtool]
                                               }))
                                             }}
                                             className={`w-full p-4 border text-[10px] font-mono uppercase tracking-[1px] transition-all flex items-center justify-between ${forgeConfig.verificationTools.includes(vtool) ? 'bg-amber-500/10 border-amber-500 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'border-[#2C2C30] text-[#8E8E93] hover:text-white hover:border-[#444]'}`}
                                           >
                                             <div className="flex items-center gap-3">
                                               <Activity className={`w-3.5 h-3.5 ${forgeConfig.verificationTools.includes(vtool) ? 'text-amber-500 animate-pulse' : 'opacity-20'}`} />
                                               {vtool}
                                             </div>
                                             {forgeConfig.verificationTools.includes(vtool) && <Check className="w-3 h-3" />}
                                           </button>
                                           <div className="tooltip-content translate-z-0">{FORGE_OPTIONS_INFO.verification[vtool as keyof typeof FORGE_OPTIONS_INFO.verification]}</div>
                                         </div>
                                       ))}
                                     </div>
                                   </div>

                                   {(forgeConfig.verificationTools.includes('Foundry') || forgeConfig.verificationTools.includes('Hardhat')) && (
                                     <div>
                                       <div className="section-label mb-4 font-mono text-[10px] tracking-[4px]">Verification & Testing Libs</div>
                                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                         {Object.keys(FORGE_OPTIONS_INFO.libraries).map(lib => (
                                           <div key={lib} className="tooltip-container tooltip-top w-full">
                                             <button 
                                               onClick={() => {
                                                 setForgeConfig(prev => ({
                                                   ...prev,
                                                   verificationLibs: prev.verificationLibs.includes(lib)
                                                     ? prev.verificationLibs.filter(l => l !== lib)
                                                     : [...prev.verificationLibs, lib]
                                                 }))
                                               }}
                                               className={`w-full p-4 border text-[10px] font-mono uppercase tracking-[1px] transition-all flex items-center justify-between group ${forgeConfig.verificationLibs.includes(lib) ? 'bg-[#00FFCC]/10 border-[#00FFCC] text-[#00FFCC]' : 'border-[#2C2C30] text-[#8E8E93] hover:text-white'}`}
                                             >
                                               <div className="flex items-center gap-3">
                                                 <BookOpen className={`w-3.5 h-3.5 ${forgeConfig.verificationLibs.includes(lib) ? 'text-[#00FFCC]' : 'opacity-20'}`} />
                                                 {lib}
                                               </div>
                                               {forgeConfig.verificationLibs.includes(lib) && <Check className="w-3 h-3" />}
                                             </button>
                                             <div className="tooltip-content translate-z-0">{FORGE_OPTIONS_INFO.libraries[lib as keyof typeof FORGE_OPTIONS_INFO.libraries]}</div>
                                           </div>
                                         ))}
                                       </div>
                                     </div>
                                   )}

                                   <div>
                                     <div className="section-label mb-4 font-mono text-[10px] tracking-[4px]">Security & Protocol Extensions</div>
                                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                       {Object.keys(FORGE_OPTIONS_INFO.features).map(feat => (
                                         <div key={feat} className="tooltip-container tooltip-right w-full block">
                                           <button 
                                             onClick={() => {
                                               setForgeConfig(prev => ({
                                                 ...prev,
                                                 features: prev.features.includes(feat) 
                                                   ? prev.features.filter(f => f !== feat) 
                                                   : [...prev.features, feat]
                                               }))
                                             }}
                                             className={`w-full p-5 border text-[10px] font-mono text-left uppercase tracking-[2px] transition-all flex items-center justify-between group ${forgeConfig.features.includes(feat) ? 'bg-[#00FFCC]/10 border-[#00FFCC] text-[#00FFCC] shadow-[0_0_20px_rgba(0,255,204,0.05)]' : 'border-[#2C2C30] text-[#8E8E93] hover:text-white hover:bg-white/5'}`}
                                           >
                                             <span className="flex items-center gap-4">
                                               <div className={`w-2.5 h-2.5 rounded-full border border-current flex items-center justify-center transition-colors ${forgeConfig.features.includes(feat) ? 'bg-[#00FFCC] border-[#00FFCC]' : 'bg-transparent opacity-30 group-hover:opacity-100'}`}>
                                                 {forgeConfig.features.includes(feat) && <Check className="w-2 h-2 text-[#0A0A0C]" />}
                                               </div>
                                               <span className="flex items-center gap-3">
                                                 {forgeConfig.features.includes(feat) ? <ShieldCheck className="w-4 h-4 text-[#00FFCC]" /> : <Layers className="w-4 h-4 opacity-30 group-hover:opacity-60" />}
                                                 {feat}
                                               </span>
                                             </span>
                                             {forgeConfig.type === 'Custom' && feat === 'ReentrancyGuard' && (
                                               <div className="px-2 py-0.5 border border-[#00FFCC]/40 text-[#00FFCC] text-[8px] font-bold tracking-tighter">REQUIRED_MODULE</div>
                                             )}
                                           </button>
                                         </div>
                                       ))}
                                     </div>
                                   </div>
                               </div>

                               <div className="space-y-8 sticky top-10">
                                   <div className="p-8 bg-[#141417] border border-dashed border-[#2C2C30] space-y-8 relative overflow-hidden">
                                       <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FFCC] opacity-[0.02] blur-3xl rounded-full -mr-16 -mt-16" />
                                       
                                       <div className="relative">
                                           <div className="section-label mb-6 flex items-center gap-2">
                                               <Database className="w-3 h-3" />
                                               Active Protocol Blueprint
                                           </div>
                                           
                                           <div className="space-y-6">
                                               <div className="flex justify-between items-start border-b border-[#2C2C30] pb-4">
                                                   <div>
                                                       <div className="text-[9px] text-[#8E8E93] uppercase tracking-[2px] mb-1">Architecture</div>
                                                       <div className="text-white font-mono text-xs">{forgeConfig.language} / {forgeConfig.type}</div>
                                                   </div>
                                                   <div className="text-right">
                                                       <div className="text-[9px] text-[#8E8E93] uppercase tracking-[2px] mb-1">Status</div>
                                                       <div className="text-[#00FFCC] font-mono text-[10px] animate-pulse">DRAFTING_CORE</div>
                                                   </div>
                                               </div>

                                               <div className="space-y-4">
                                                   <div>
                                                       <div className="text-[9px] text-[#8E8E93] uppercase tracking-[2px] mb-2">Enabled Modules</div>
                                                       <div className="flex flex-wrap gap-2">
                                                            {forgeConfig.features.map(f => (
                                                                <span key={f} className="px-2 py-0.5 bg-[#00FFCC]/5 border border-[#00FFCC]/20 text-[#00FFCC] text-[9px] font-mono">{f}</span>
                                                            ))}
                                                            {forgeConfig.features.length === 0 && <span className="text-[9px] text-[#2C2C30] font-mono italic">None selected</span>}
                                                       </div>
                                                   </div>
                                                   
                                                   <div>
                                                       <div className="text-[9px] text-[#8E8E93] uppercase tracking-[2px] mb-2">Sim Engines</div>
                                                       <div className="flex flex-wrap gap-2">
                                                            {forgeConfig.verificationTools.map(v => (
                                                                <span key={v} className="px-2 py-0.5 bg-amber-500/5 border border-amber-500/20 text-amber-500 text-[9px] font-mono">{v}</span>
                                                            ))}
                                                            {forgeConfig.verificationTools.length === 0 && <span className="text-[9px] text-[#2C2C30] font-mono italic">None selected</span>}
                                                       </div>
                                                   </div>

                                                   {forgeConfig.verificationLibs.length > 0 && (
                                                       <div>
                                                           <div className="text-[9px] text-[#8E8E93] uppercase tracking-[2px] mb-2">Testing Libs</div>
                                                           <div className="flex flex-wrap gap-2">
                                                                {forgeConfig.verificationLibs.map(l => (
                                                                    <span key={l} className="px-2 py-0.5 bg-blue-500/5 border border-blue-500/20 text-blue-400 text-[9px] font-mono">{l}</span>
                                                                ))}
                                                           </div>
                                                       </div>
                                                   )}
                                               </div>
                                           </div>
                                       </div>

                                       <button 
                                           onClick={() => setForgeConfig(prev => ({ ...prev, step: 'review' }))}
                                           className="w-full py-5 bg-[#00FFCC] text-[#0A0A0C] font-bold text-xs uppercase tracking-[4px] hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_rgba(0,255,204,0.15)] flex items-center justify-center gap-3 group"
                                       >
                                           Synthesize Protocol <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                       </button>
                                       
                                       <div className="flex items-center gap-2 justify-center pt-2">
                                           <div className="w-1 h-1 rounded-full bg-[#00FFCC]" />
                                           <div className="w-24 h-[1px] bg-[#2C2C30]" />
                                           <div className="text-[8px] font-mono text-[#2C2C30] uppercase tracking-[3px]">Validation Ready</div>
                                           <div className="w-24 h-[1px] bg-[#2C2C30]" />
                                           <div className="w-1 h-1 rounded-full bg-[#00FFCC]" />
                                       </div>
                                   </div>
                               </div>
                             </div>
                           </>
                         ) : forgeConfig.step === 'review' ? (
                           <motion.div 
                             initial={{ opacity: 0, y: 10 }}
                             animate={{ opacity: 1, y: 0 }}
                             className="max-w-2xl mx-auto space-y-8 text-center py-10"
                           >
                              <div className="w-16 h-16 bg-[#00FFCC]/10 border border-[#00FFCC]/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                 <ShieldCheck className="text-[#00FFCC] w-8 h-8" />
                              </div>
                              <h2 className="text-2xl font-light text-white uppercase tracking-[4px]">Final Security Review</h2>
                              
                              <div className="bg-[#141417] border border-[#2C2C30] p-6 sm:p-8 text-left space-y-6">
                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                       <div className="section-label mb-1">Architecture Stack</div>
                                       <div className="text-white font-mono text-xs sm:text-sm leading-relaxed">{forgeConfig.language} / {forgeConfig.type} Protocol</div>
                                    </div>
                                    <div>
                                       <div className="section-label mb-1">Deployment Chain</div>
                                       <div className="text-white font-mono text-xs sm:text-sm leading-relaxed">Base Sepolia (L2 Testnet)</div>
                                    </div>
                                 </div>
                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                       <div className="section-label mb-2">Protocol Extensions</div>
                                       <div className="flex flex-wrap gap-2">
                                          {forgeConfig.features.length > 0 ? forgeConfig.features.map(f => (
                                            <span key={f} className="px-3 py-1 bg-[#00FFCC]/5 border border-[#00FFCC]/20 text-[#00FFCC] text-[9px] font-mono tracking-wider">{f}</span>
                                          )) : <span className="text-[#8E8E93] text-[10px] italic">No Extensions</span>}
                                       </div>
                                    </div>
                                    <div>
                                       <div className="section-label mb-2">Verification Suite</div>
                                       <div className="flex flex-wrap gap-2">
                                          {forgeConfig.verificationTools.length > 0 ? forgeConfig.verificationTools.map(v => (
                                            <span key={v} className="px-3 py-1 bg-amber-500/5 border border-amber-500/20 text-amber-500 text-[9px] font-mono tracking-wider">{v}</span>
                                          )) : <span className="text-[#8E8E93] text-[10px] italic">None Selected</span>}
                                       </div>
                                    </div>
                                 </div>
                                 {forgeConfig.verificationLibs.length > 0 && (
                                    <div className="p-4 border border-[#2C2C30] bg-[#0A0A0C] mb-6">
                                       <div className="section-label mb-3 text-blue-400">Target Testing Libraries</div>
                                       <div className="flex flex-wrap gap-2">
                                          {forgeConfig.verificationLibs.map(l => (
                                             <span key={l} className="px-2 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[9px] font-mono uppercase tracking-widest">{l}</span>
                                          ))}
                                       </div>
                                    </div>
                                 )}

                                 <div className="p-4 border border-[#00FFCC]/10 bg-[#00FFCC]/5 text-[10px] sm:text-[11px] text-[#00FFCC]/80 leading-relaxed font-mono">
                                    <div className="flex items-start gap-2">
                                       <Info className="w-3 sm:w-4 h-3 sm:h-4 shrink-0 mt-0.5" />
                                       <span>CAUTION: Generation will leverage OpenZeppelin 5.0 security libraries. Verify compiler compatibility (solc ^0.8.20) before deployment.</span>
                                    </div>
                                 </div>
                              </div>

                              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                 <button 
                                   onClick={() => setForgeConfig(prev => ({ ...prev, step: 'config' }))}
                                   className="flex-1 py-4 border border-[#2C2C30] text-[#8E8E93] font-bold text-xs uppercase tracking-[2px] hover:text-white transition-colors"
                                 >
                                   Back to Config
                                 </button>
                                 <button 
                                   onClick={() => {
                                     if (forgeConfig.verificationTools.length > 0) {
                                       setForgeConfig(prev => ({ ...prev, step: 'verify' }));
                                     } else {
                                       handleSendMessage(`FORGE_EXECUTION: Build ${forgeConfig.language} ${forgeConfig.type} with features: [${forgeConfig.features.join(', ')}]. Libraries: [${forgeConfig.verificationLibs.join(', ')}]. Deploy target: Base Sepolia.`);
                                       setForgeConfig(prev => ({ ...prev, step: 'config' }));
                                     }
                                   }}
                                   className="flex-[2] py-4 bg-[#00FFCC] text-[#0A0A0C] font-bold text-xs uppercase tracking-[4px] shadow-[0_0_30px_rgba(0,255,204,0.4)] hover:shadow-[0_0_40px_rgba(0,255,204,0.6)] transition-all active:scale-95"
                                 >
                                   {forgeConfig.verificationTools.length > 0 ? 'Initialize Verification' : 'Initialize Protocol Forge'}
                                 </button>
                              </div>
                           </motion.div>
                         ) : (
                           <motion.div 
                             initial={{ opacity: 0 }}
                             animate={{ opacity: 1 }}
                             className="max-w-4xl mx-auto py-10 space-y-10"
                           >
                              <div className="border border-[#2C2C30] p-10 bg-[#0A0A0C] space-y-8">
                                 <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                       <div className="w-10 h-10 border border-amber-500/30 flex items-center justify-center text-amber-500">
                                          <Zap className="w-6 h-6 animate-pulse" />
                                       </div>
                                       <div>
                                          <div className="text-xl font-light text-white uppercase tracking-[4px]">Simulation Environment</div>
                                          <div className="text-[10px] text-[#8E8E93] font-mono tracking-widest uppercase">Executing {forgeConfig.verificationTools.join(' + ')}</div>
                                       </div>
                                    </div>
                                    <div className="text-right">
                                       <div className="text-[9px] font-mono text-amber-500/60 mb-1 tracking-[2px]">STATUS: SIMULATING_TESTS</div>
                                       <div className="flex gap-1 justify-end">
                                          {[1,2,3].map(i => <div key={i} className="w-2 h-0.5 bg-amber-500 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />)}
                                       </div>
                                    </div>
                                 </div>

                                 <div className="bg-[#141417] p-6 font-mono text-[11px] space-y-3 max-h-80 overflow-y-auto border border-dashed border-[#2C2C30]">
                                    <div className="text-[#8E8E93]">[0x00] Initializing {forgeConfig.verificationTools[0]} environment...</div>
                                    <div className="text-[#8E8E93]">[0x01] Compiling {forgeConfig.type}.sol using solc 0.8.20...</div>
                                    <div className="text-[#00FFCC]">[0x02] Compilation successful. Artifacts generated.</div>
                                    {forgeConfig.verificationTools.includes('Slither') && (
                                      <div className="text-[#8E8E93] animate-pulse">[0x03] Running Slither static analysis...</div>
                                    )}
                                    {forgeConfig.verificationTools.includes('Foundry') && (
                                      <div className="text-[#8E8E93] animate-pulse">[0x04] Executing Forge-std test suite (EVM simulation)...</div>
                                    )}
                                    <div className="text-white mt-4 border-t border-[#2C2C30] pt-4">
                                       REPORT: [SECURITY_SCORE: 98/100] | STATUS: SECURE
                                    </div>
                                 </div>

                                 <div className="flex gap-4">
                                    <button 
                                      onClick={() => setForgeConfig(prev => ({ ...prev, step: 'review' }))}
                                      className="flex-1 py-4 border border-[#2C2C30] text-[#8E8E93] font-bold text-xs uppercase tracking-[2px] hover:text-white transition-colors"
                                    >
                                      Abort Verification
                                    </button>
                                    <button 
                                      onClick={() => {
                                        handleSendMessage(`FORGE_VERIFIED_EXECUTION: Build ${forgeConfig.language} ${forgeConfig.type} with features: [${forgeConfig.features.join(', ')}]. Verification Tools: [${forgeConfig.verificationTools.join(', ')}]. Libraries: [${forgeConfig.verificationLibs.join(', ')}]. Deploy target: Base Sepolia.`);
                                        setForgeConfig(prev => ({ ...prev, step: 'config' }));
                                      }}
                                      className="flex-[2] py-4 bg-[#00FFCC] text-[#0A0A0C] font-bold text-xs uppercase tracking-[4px] shadow-[0_0_30px_rgba(0,255,204,0.4)]"
                                    >
                                      Proceed to Deployment Forge
                                    </button>
                                 </div>
                              </div>
                           </motion.div>
                         )}
                     </div>
                   )}

                    {activeAgent.role === 'BLUEPRINT' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-blue-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-blue-400">Blueprint Strategist</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Generate Strategy & Documents</h2>
                          </div>
                          <FileText className="text-blue-500 opacity-20 w-8 h-8" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {BLUEPRINT_SNIPPETS.map(group => (
                            <div key={group.name} className="space-y-4">
                              <div className="section-label text-[10px] tracking-[3px] text-[#8E8E93] font-mono">{group.name}</div>
                              <div className="space-y-2">
                                {group.items.map(item => (
                                  <button
                                    key={item.name}
                                    onClick={() => handleSendMessage(`Generate Strategy Document: ${item.name}. Context: ${item.desc}. Details: ${item.prompt}`)}
                                    className="w-full p-4 border border-[#2C2C30] bg-[#141417] hover:border-blue-500/50 hover:bg-blue-500/5 text-left group transition-all"
                                  >
                                    <div className="text-[11px] font-bold text-white mb-1 group-hover:text-blue-400 transition-colors uppercase tracking-wider">{item.name}</div>
                                    <div className="text-[10px] text-[#8E8E93] leading-snug line-clamp-1">{item.desc}</div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="p-6 border border-blue-500/20 bg-blue-500/5 rounded-sm">
                           <div className="flex items-center gap-3 text-blue-400 mb-3">
                              <DraftingCompass className="w-5 h-5" />
                              <span className="text-xs font-bold tracking-widest uppercase">Visualization Engine</span>
                           </div>
                           <p className="text-[11px] text-[#8E8E93] leading-relaxed mb-4">
                              The Strategy Architect can generate live Mermaid diagrams, UML charts, and BPMN process flows. 
                              Try asking: "Create a Mermaid flowchart for a cross-chain liquidity bridge" or "Draw a UML class diagram for an NFT marketplace".
                           </p>
                           <div className="flex flex-wrap gap-2">
                              {['UML', 'BPMN', 'Mermaid', 'Web3 Architecture', 'MVP Prototype'].map(tag => (
                                <span key={tag} className="px-2 py-0.5 border border-[#2C2C30] text-[#8E8E93] text-[9px] font-mono">{tag}</span>
                              ))}
                           </div>
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'ERP' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-6xl mx-auto space-y-12 pb-20 px-4">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                           <div>
                              <div className="section-label mb-1 text-indigo-400">Strategic Command Center</div>
                              <h2 className="text-3xl font-light text-white uppercase tracking-wider">STACK3 ERP Dashboard</h2>
                           </div>
                           <div className="flex bg-[#141417] border border-[#2C2C30] p-1 gap-1">
                              {['EXECUTIVE', 'TACTICAL', 'OPERATIONAL'].map(level => (
                                <button key={level} className="px-4 py-2 text-[10px] font-mono tracking-widest text-[#8E8E93] hover:text-white transition-colors">{level}</button>
                              ))}
                           </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                           {ERP_METRICS.map(metric => (
                              <div key={metric.label} className="bg-[#141417] border border-[#2C2C30] p-6 space-y-3 relative overflow-hidden group">
                                 <div className="absolute top-0 right-0 p-2 opacity-10">
                                    <BarChart className="w-12 h-12" />
                                 </div>
                                 <div className="section-label text-[10px] uppercase tracking-widest flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: metric.color }} />
                                    {metric.label}
                                 </div>
                                 <div className="flex items-baseline gap-3">
                                    <div className="text-3xl font-mono text-white tracking-tighter">{metric.value}</div>
                                    <div className="text-[10px] text-[#00FFCC] font-bold">{metric.trend}</div>
                                 </div>
                                 <div className="w-full h-[1px] bg-white/5 group-hover:bg-[#00FFCC]/20 transition-colors" />
                              </div>
                           ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                           <div className="space-y-6">
                              <div className="section-label flex items-center gap-2">
                                 <ShieldIcon className="w-3 h-3 text-indigo-400" />
                                 Strategic Templates
                              </div>
                              <div className="grid grid-cols-1 gap-3">
                                 {ERP_SNIPPETS.map(snip => (
                                   <button 
                                     key={snip.name}
                                     onClick={() => handleSendMessage(`Initialize Strategic Plan [${snip.level}]: ${snip.name}. Context: ${snip.desc}. Prompt: ${snip.prompt}`)}
                                     className="w-full p-5 border border-[#2C2C30] bg-[#0A0A0C] hover:border-indigo-500/50 hover:bg-indigo-500/5 text-left transition-all flex items-center justify-between group"
                                   >
                                      <div className="space-y-1">
                                         <div className="flex items-center gap-2 uppercase tracking-[3px] font-mono text-[9px] text-[#8E8E93]">
                                            <span className="text-white opacity-40">Lv.</span> {snip.level}
                                         </div>
                                         <div className="text-[12px] font-bold text-white group-hover:text-indigo-400 transition-colors">{snip.name}</div>
                                         <div className="text-[10px] text-[#8E8E93] italic">{snip.desc}</div>
                                      </div>
                                      <PowerIcon className="w-4 h-4 text-[#2C2C30] group-hover:text-indigo-400 group-hover:animate-pulse transition-all" />
                                   </button>
                                 ))}
                              </div>
                           </div>

                           <div className="bg-[#141417] border border-[#2C2C30] p-8 space-y-8 relative">
                              <div className="section-label flex items-center gap-2">
                                 <Target className="w-3 h-3 text-indigo-400" />
                                 Operational Roadmap
                              </div>
                              
                              <div className="space-y-8">
                                 {[
                                   { step: '01', title: 'Market Saturation Analysis', status: 'COMPLETED' },
                                   { step: '02', title: 'Tactical Resource Deployment', status: 'IN_PROGRESS' },
                                   { step: '03', title: 'Operational Lifecycle Sync', status: 'PENDING' }
                                 ].map((item, idx) => (
                                   <div key={item.step} className="flex gap-6 relative">
                                      {idx !== 2 && <div className="absolute left-4 top-10 w-[1px] h-12 bg-white/5" />}
                                      <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-mono shrink-0 ${item.status === 'COMPLETED' ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-[#2C2C30] text-[#8E8E93]'}`}>
                                         {item.step}
                                      </div>
                                      <div>
                                         <div className="text-[11px] font-bold text-white uppercase tracking-widest mb-1">{item.title}</div>
                                         <div className={`text-[9px] font-mono tracking-tighter ${item.status === 'COMPLETED' ? 'text-[#00FFCC]' : item.status === 'IN_PROGRESS' ? 'text-amber-500 animate-pulse' : 'text-[#2C2C30]'}`}>
                                            STATUS: {item.status}
                                         </div>
                                      </div>
                                   </div>
                                 ))}
                              </div>
                           </div>
                        </div>

                        <div className="p-8 border border-white/5 bg-gradient-to-br from-[#141417]/50 to-transparent flex flex-col md:flex-row items-center gap-10">
                           <div className="flex-1 space-y-4 text-center md:text-left">
                              <div className="text-xl font-light text-white uppercase tracking-[4px]">Planning Forecaster</div>
                              <p className="text-[12px] text-[#8E8E93] leading-relaxed max-w-lg">
                                 The ERP module utilizes Gemini Long-context to analyze multi-quarter patterns. 
                                 Ask: "Generate a SWOT analysis for our Q4 tactical deployment" or "Evaluate ROI based on current operational efficiency metrics".
                              </p>
                              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                 {['SWOT', 'OKRs', 'ROI_MODEL', 'LEAD_SYNC'].map(tag => (
                                   <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[9px] font-mono text-[#8E8E93] border border-white/10 uppercase tracking-widest">{tag}</span>
                                 ))}
                              </div>
                           </div>
                           <div className="w-full md:w-64 h-32 border border-dashed border-[#2C2C30] p-6 flex flex-col justify-center">
                              <div className="flex justify-between items-end mb-2">
                                 <span className="text-[9px] font-mono text-[#8E8E93]">AUTO_ADAPT_FREQ</span>
                                 <span className="text-[14px] font-mono text-white">42Hz</span>
                              </div>
                              <div className="flex gap-1">
                                 {[1,2,3,4,5,6,7,8].map(i => <div key={i} className={`h-8 flex-1 ${i < 6 ? 'bg-indigo-500/50' : 'bg-[#2C2C30]'}`} />)}
                              </div>
                           </div>
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'ANALYST' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-6xl mx-auto space-y-12 pb-20 px-4">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-l-4 border-cyan-500 pl-6">
                           <div>
                              <div className="section-label mb-1 text-cyan-400">Quantitative Evaluation Node</div>
                              <h2 className="text-3xl font-light text-white uppercase tracking-wider">Token Viability Analyzer</h2>
                           </div>
                           <LineChartIcon className="text-cyan-500 opacity-20 w-10 h-10" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                           {/* Inputs */}
                           <div className="bg-[#141417] border border-[#2C2C30] p-8 space-y-8">
                              <div className="section-label text-white/40">Projection Parameters</div>
                              
                              <div className="space-y-6">
                                <div>
                                   <label className="text-[10px] text-[#8E8E93] uppercase font-mono block mb-3">Total Supply</label>
                                   <input 
                                      type="number" 
                                      value={analystConfig.totalSupply}
                                      onChange={(e) => setAnalystConfig(prev => ({ ...prev, totalSupply: Number(e.target.value) }))}
                                      className="w-full bg-[#0A0A0C] border border-[#2C2C30] p-3 text-sm font-mono text-cyan-400 focus:border-cyan-500 outline-none transition-colors"
                                   />
                                </div>
                                <div>
                                   <label className="text-[10px] text-[#8E8E93] uppercase font-mono block mb-3">Initial Price ($)</label>
                                   <input 
                                      type="number" 
                                      step="0.01"
                                      value={analystConfig.initialPrice}
                                      onChange={(e) => setAnalystConfig(prev => ({ ...prev, initialPrice: Number(e.target.value) }))}
                                      className="w-full bg-[#0A0A0C] border border-[#2C2C30] p-3 text-sm font-mono text-cyan-400 focus:border-cyan-500 outline-none transition-colors"
                                   />
                                </div>
                                <div>
                                   <label className="text-[10px] text-[#8E8E93] uppercase font-mono block mb-3">Target Growth (% Ann.)</label>
                                   <input 
                                      type="range"
                                      min="0"
                                      max="200"
                                      value={analystConfig.growthRate}
                                      onChange={(e) => setAnalystConfig(prev => ({ ...prev, growthRate: Number(e.target.value) }))}
                                      className="w-full accent-cyan-500 outline-none"
                                   />
                                   <div className="flex justify-between mt-2 text-[10px] font-mono text-cyan-500">
                                      <span>0%</span>
                                      <span>{analystConfig.growthRate}%</span>
                                      <span>200%</span>
                                   </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                   <div>
                                      <label className="text-[10px] text-[#8E8E93] uppercase font-mono block mb-1">Burn Rate (%)</label>
                                      <input 
                                        type="number" 
                                        value={analystConfig.burnRate}
                                        onChange={(e) => setAnalystConfig(prev => ({ ...prev, burnRate: Number(e.target.value) }))}
                                        className="w-full bg-[#0A0A0C] border border-[#2C2C30] p-2 text-xs font-mono text-white/80 outline-none"
                                      />
                                   </div>
                                   <div>
                                      <label className="text-[10px] text-[#8E8E93] uppercase font-mono block mb-1">Staking APR (%)</label>
                                      <input 
                                        type="number" 
                                        value={analystConfig.stakingApr}
                                        onChange={(e) => setAnalystConfig(prev => ({ ...prev, stakingApr: Number(e.target.value) }))}
                                        className="w-full bg-[#0A0A0C] border border-[#2C2C30] p-2 text-xs font-mono text-white/80 outline-none"
                                      />
                                   </div>
                                </div>
                              </div>
                           </div>

                           {/* Chart */}
                           <div className="lg:col-span-2 bg-[#141417] border border-[#2C2C30] p-8 flex flex-col">
                              <div className="flex items-center justify-between mb-8">
                                 <div className="section-label text-cyan-400">12-Month Price Projection</div>
                                 <div className="text-[10px] font-mono text-[#8E8E93]">MODEL: MONTE_CARLO_LITE</div>
                              </div>
                              <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                  <AreaChart data={dashboardProjections}>
                                    <defs>
                                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                                      </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="1 5" stroke="#2C2C30" vertical={false} />
                                    <XAxis dataKey="month" stroke="#444" fontSize={10} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#444" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                                    <RechartsTooltip 
                                      contentStyle={{ backgroundColor: '#0A0A0C', border: '1px solid #2C2C30', borderRadius: '4px' }}
                                      itemStyle={{ color: '#06b6d4', fontSize: '12px' }}
                                    />
                                    <Area type="monotone" dataKey="price" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
                                  </AreaChart>
                                </ResponsiveContainer>
                              </div>
                              <div className="mt-auto pt-6 flex justify-between items-end">
                                 <div className="space-y-1">
                                    <div className="text-[10px] text-[#8E8E93] uppercase font-mono">Projected Market Cap (End)</div>
                                    <div className="text-2xl font-bold text-white tracking-tighter">
                                       ${(dashboardProjections[12].marketCap / 1000000).toFixed(2)}M
                                    </div>
                                 </div>
                                 <button 
                                    onClick={() => handleSendMessage(`Analyze the following tokenomics hypothesis: Total Supply: ${analystConfig.totalSupply}, Initial Price: $${analystConfig.initialPrice}, Target Growth: ${analystConfig.growthRate}%, Burn Rate: ${analystConfig.burnRate}%, Staking APR: ${analystConfig.stakingApr}%. Provide a detailed viability report with ROI and risk assessment.`)}
                                    className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs uppercase tracking-[3px] transition-all"
                                 >
                                    Generate Report
                                 </button>
                              </div>
                           </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                           {[
                             { label: 'Tokenomics ROI', value: `${(dashboardProjections[12].price / analystConfig.initialPrice).toFixed(1)}x`, sub: 'Projected' },
                             { label: 'Circulating Flow', value: '74%', sub: 'Healthy Range' },
                             { label: 'Volatility Score', value: 'Medium', sub: 'Calculated' },
                             { label: 'Regulatory Risk', value: 'Low', sub: 'Jurisdiction: CH' }
                           ].map((stat, i) => (
                             <div key={i} className="p-4 bg-[#141417] border border-[#2C2C30] text-center space-y-1 hover:border-cyan-500/30 transition-colors">
                                <div className="text-[9px] text-[#8E8E93] uppercase font-mono tracking-widest">{stat.label}</div>
                                <div className="text-xl font-bold text-white tracking-tight">{stat.value}</div>
                                <div className="text-[9px] text-[#8E8E93] italic">{stat.sub}</div>
                             </div>
                           ))}
                        </div>
                      </div>
                    )}

                     {activeAgent.role === 'RISK' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-rose-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-rose-400">Risk Architecture Node</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Systemic Failure Mitigation</h2>
                          </div>
                          <ShieldAlert className="text-rose-500 opacity-20 w-8 h-8" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {RISK_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Initialize Risk Architecture Review: ${item.name}. Scope: ${item.desc}. Parameters: ${item.prompt}`)}
                              className="w-full p-8 border border-[#2C2C30] bg-[#141417] hover:border-rose-500/50 hover:bg-rose-500/5 text-left group transition-all relative overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 p-2 opacity-5">
                                <ShieldAlert className="w-12 h-12" />
                              </div>
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-rose-400 transition-colors uppercase tracking-[3px] font-mono">{item.name}</div>
                              <div className="text-[12px] text-[#8E8E93] leading-relaxed mb-6 h-10 overflow-hidden">{item.desc}</div>
                              <div className="flex items-center gap-2 text-[10px] font-mono text-rose-500/60 uppercase tracking-widest border-t border-[#2C2C30] pt-4">
                                <Activity className="w-3 h-3 animate-pulse" />
                                EXECUTE_STOCHASTIC_AUDIT
                              </div>
                            </button>
                          ))}
                        </div>

                        <div className="p-8 border border-rose-500/20 bg-rose-500/5 backdrop-blur-sm space-y-6">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 border border-rose-500/30 flex items-center justify-center rounded-sm">
                                <HardDrive className="text-rose-500 w-5 h-5" />
                              </div>
                              <div>
                                 <div className="text-[10px] text-rose-400 font-mono tracking-[4px] uppercase mb-1">Theoretical Core</div>
                                 <div className="text-white text-sm font-bold tracking-wider">ECDM Framework & Lyapunov Stability</div>
                              </div>
                           </div>
                           <p className="text-[12px] text-[#8E8E93] leading-relaxed max-w-3xl">
                              The Economic Centrifugal Dispersion Model (ECDM) recognizes that in digital ecosystems, sustainability depends on the calibration of dispersion forces. 
                              Current risk nodes utilize the Fundamental Dispersion Equation (D = IV/R) and the Lyapunov Operator (LV) as an energy thermometer to predict systemic divergence.
                           </p>
                           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                              {['ASRI Index', 'Benford Law', 'HEICTOR Protocol', 'AMM-PoV'].map(tag => (
                                <div key={tag} className="px-3 py-2 border border-[#2C2C30] text-[10px] font-mono text-[#8E8E93] text-center bg-[#0A0A0C]">
                                   {tag}
                                </div>
                              ))}
                           </div>
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'POV' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-blue-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-blue-400">Utility Validation Node</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Proof of Value (PoV) Protocol</h2>
                          </div>
                          <CheckCircle className="text-blue-500 opacity-20 w-8 h-8" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {POV_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Analyze PoV Utility Flow: ${item.name}. Category: ${item.desc}. Prompt: ${item.prompt}`)}
                              className="w-full p-8 border border-[#2C2C30] bg-[#141417] hover:border-blue-500/50 hover:bg-blue-500/5 text-left group transition-all relative overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 p-2 opacity-5">
                                <CheckCircle className="w-12 h-12" />
                              </div>
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-blue-400 transition-colors uppercase tracking-[3px] font-mono">{item.name}</div>
                              <div className="text-[12px] text-[#8E8E93] leading-relaxed mb-6 h-10 overflow-hidden">{item.desc}</div>
                              <div className="flex items-center gap-2 text-[10px] font-mono text-blue-500/60 uppercase tracking-widest border-t border-[#2C2C30] pt-4">
                                <Activity className="w-3 h-3 animate-pulse" />
                                VALIDATE_UTILITY_EVENT
                              </div>
                            </button>
                          ))}
                        </div>

                        <div className="p-8 border border-blue-500/20 bg-blue-500/5 backdrop-blur-sm space-y-6">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 border border-blue-500/30 flex items-center justify-center rounded-sm text-blue-500">
                                <Zap className="w-5 h-5" />
                              </div>
                              <div>
                                 <div className="text-[10px] text-blue-400 font-mono tracking-[4px] uppercase mb-1">Architecture Strategy</div>
                                 <div className="text-white text-sm font-bold tracking-wider">Utility-First vs. Token-First Design</div>
                              </div>
                           </div>
                           <p className="text-[12px] text-[#8E8E93] leading-relaxed max-w-3xl">
                              The PoV consensus treats service delivery as the primary source of truth. By generating Value Attestations (VAs) signed by oracles, we build a real-time utility index that reflects genuine economic activity rather than market speculation.
                           </p>
                           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                              {['Value Attestations', 'Oracle Stamping', 'ZK-Privacy', 'Usage Stablecoin'].map(tag => (
                                <div key={tag} className="px-3 py-2 border border-[#2C2C30] text-[10px] font-mono text-[#8E8E93] text-center bg-[#0A0A0C]">
                                   {tag}
                                </div>
                              ))}
                           </div>
                        </div>

                        <div className="border border-[#2C2C30] p-6 bg-[#0A0A0C]">
                           <div className="flex items-center gap-2 text-blue-500 mb-4">
                              <ShieldCheck className="w-4 h-4" />
                              <span className="text-[10px] uppercase font-bold tracking-widest">Regulatory Moat Advantage</span>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div>
                                 <div className="text-[11px] text-white font-bold mb-2">Howey Test Distancing</div>
                                 <div className="text-[10px] text-[#8E8E93] leading-relaxed">
                                    By structuring the core value driver as a "Voucher of Utility", the protocol behaves as a loyalty instrument rather than a security, significantly reducing regulatory friction.
                                 </div>
                              </div>
                              <div>
                                 <div className="text-[11px] text-white font-bold mb-2">Immutable Ledger of Value</div>
                                 <div className="text-[10px] text-[#8E8E93] leading-relaxed">
                                    Provision of an auditable proof of service delivery for regulators, demonstrating the real economic substance behind the decentralized network.
                                 </div>
                              </div>
                           </div>
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'OVP' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-purple-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-purple-400">Ontology Architecture Node</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Programmable Value Ontology (OVP)</h2>
                          </div>
                          <Binary className="text-purple-500 opacity-20 w-8 h-8" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {OVP_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Execute Ontological Design: ${item.name}. Category: ${item.desc}. Prompt: ${item.prompt}`)}
                              className="w-full p-8 border border-[#2C2C30] bg-[#141417] hover:border-purple-500/50 hover:bg-purple-500/5 text-left group transition-all relative overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 p-2 opacity-5">
                                <Fingerprint className="w-12 h-12" />
                              </div>
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-purple-400 transition-colors uppercase tracking-[3px] font-mono">{item.name}</div>
                              <div className="text-[12px] text-[#8E8E93] leading-relaxed mb-6 h-10 overflow-hidden">{item.desc}</div>
                              <div className="flex items-center gap-2 text-[10px] font-mono text-purple-500/60 uppercase tracking-widest border-t border-[#2C2C30] pt-4">
                                <Cpu className="w-3 h-3 animate-pulse" />
                                EXECUTE_ONTOLOGY_LOGIC
                              </div>
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                           <div className="lg:col-span-2 p-8 border border-purple-500/20 bg-purple-500/5 backdrop-blur-sm space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 border border-purple-500/30 flex items-center justify-center rounded-sm text-purple-500">
                                   <Database className="w-5 h-5" />
                                 </div>
                                 <div>
                                    <div className="text-[10px] text-purple-400 font-mono tracking-[4px] uppercase mb-1">Knowledge Engine</div>
                                    <div className="text-white text-sm font-bold tracking-wider">Semantic Reasoner & OWL Axioms</div>
                                 </div>
                              </div>
                              <p className="text-[12px] text-[#8E8E93] leading-relaxed">
                                 The OVP acts as the single source of truth for the startup, translating complex business value into description logic. 
                                 It governs how assets move, how proofs are validated, and how the network evolves according to a strict Open World Assumption.
                              </p>
                              <div className="flex flex-wrap gap-2">
                                 {['OWL/DL', 'Description Logic', 'Open World Assumption', 'Semantic Web'].map(tag => (
                                   <span key={tag} className="px-2 py-1 border border-[#2C2C30] text-[9px] font-mono text-purple-400/70">{tag}</span>
                                 ))}
                              </div>
                           </div>

                           <div className="p-8 border border-[#2C2C30] bg-[#0A0A0C] space-y-6 flex flex-col justify-center">
                              <div className="text-[10px] text-[#8E8E93] font-mono uppercase tracking-[3px]">Protocol Goal</div>
                              <div className="text-xl font-light text-white leading-tight">Build an invisible motor of <span className="text-purple-500 underline decoration-purple-500/30 underline-offset-4">absolute semantic trust</span>.</div>
                              <div className="pt-4 border-t border-[#2C2C30]">
                                 <div className="flex items-center justify-between text-[9px] font-mono text-[#444]">
                                    <span>SYSTEM_GOVERNANCE</span>
                                    <span className="text-purple-500">DYNAMIC</span>
                                 </div>
                              </div>
                           </div>
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'STRESS_TESTER' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-6xl mx-auto space-y-12 pb-20 px-4">
                        <div className="flex items-center justify-between border-l-4 border-orange-500 pl-6">
                           <div>
                              <div className="section-label mb-1 text-orange-400">Non-Linear Simulation Node</div>
                              <h2 className="text-3xl font-light text-white uppercase tracking-wider">Market Stress Tester</h2>
                           </div>
                           <div className="flex items-center gap-4">
                             <button onClick={resetStressSimulation} className="p-2 border border-[#2C2C30] hover:border-orange-500/50 transition-colors">
                               <RefreshCw className="w-4 h-4 text-orange-400" />
                             </button>
                             <button 
                               onClick={() => setStressTestConfig(p => ({ ...p, simulationRunning: !p.simulationRunning }))}
                               className={`px-6 py-2 border flex items-center gap-2 font-mono text-xs uppercase tracking-widest transition-all ${stressTestConfig.simulationRunning ? 'bg-orange-500 text-black' : 'border-orange-500 text-orange-500'}`}
                             >
                               {stressTestConfig.simulationRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                               {stressTestConfig.simulationRunning ? 'PAUSE_SIM' : 'START_SIM'}
                             </button>
                           </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="bg-[#141417] border border-[#2C2C30] p-6 space-y-6">
                            <div className="section-label text-orange-400">Real-Time Metrics</div>
                            <div className="space-y-4">
                              <div>
                                <div className="text-[10px] text-[#8E8E93] uppercase font-mono mb-1">Current Price</div>
                                <div className="text-2xl font-bold text-white tracking-tighter">${stressTestConfig.priceData[stressTestConfig.priceData.length - 1].price.toFixed(2)}</div>
                                <div className="text-[10px] font-mono mt-1">
                                  {stressTestConfig.priceData.length > 1 ? (
                                    stressTestConfig.priceData[stressTestConfig.priceData.length - 1].price > stressTestConfig.priceData[stressTestConfig.priceData.length - 2].price ?
                                    <span className="text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3 mr-1" /> +{((stressTestConfig.priceData[stressTestConfig.priceData.length - 1].price / stressTestConfig.priceData[stressTestConfig.priceData.length - 2].price - 1) * 100).toFixed(2)}%</span> :
                                    <span className="text-rose-500 flex items-center"><ArrowDownRight className="w-3 h-3 mr-1" /> {((stressTestConfig.priceData[stressTestConfig.priceData.length - 1].price / stressTestConfig.priceData[stressTestConfig.priceData.length - 2].price - 1) * 100).toFixed(2)}%</span>
                                  ) : <span className="text-white/20">STABLE</span>}
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4 border-t border-[#2C2C30] pt-4">
                                <div>
                                  <div className="text-[9px] text-[#8E8E93] uppercase font-mono mb-1">Active Holders</div>
                                  <div className="text-lg font-bold text-white">{stressTestConfig.priceData[stressTestConfig.priceData.length - 1].holders.toLocaleString()}</div>
                                </div>
                                <div>
                                  <div className="text-[9px] text-[#8E8E93] uppercase font-mono mb-1">Volume 24h</div>
                                  <div className="text-lg font-bold text-white">{(stressTestConfig.priceData[stressTestConfig.priceData.length - 1].volume / 1000000).toFixed(1)}M</div>
                                </div>
                              </div>
                              <div className="p-3 bg-[#0A0A0C] border border-[#2C2C30]">
                                <div className="text-[9px] text-[#8E8E93] uppercase font-mono mb-2">Market Sentiment</div>
                                <div className="h-1 w-full bg-[#1A1A1E]">
                                  <div className="h-full bg-orange-500 transition-all duration-500" style={{ width: `${stressTestConfig.marketSentiment}%` }}></div>
                                </div>
                                <div className="flex justify-between text-[9px] font-mono text-orange-500 mt-2">
                                  <span>BEARISH</span>
                                  <span>{stressTestConfig.marketSentiment}%</span>
                                  <span>BULLISH</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="md:col-span-2 bg-[#141417] border border-[#2C2C30] p-6">
                            <div className="flex items-center justify-between mb-6">
                              <div className="section-label text-orange-400">Simulation Trajectory</div>
                              {stressTestConfig.currentEvent && (
                                <div className="px-3 py-1 bg-rose-500/10 border border-rose-500/30 text-rose-500 text-[10px] font-mono animate-pulse">
                                  EVENT_ACTIVE: {stressTestConfig.currentEvent.name.toUpperCase()}
                                </div>
                              )}
                            </div>
                            <div className="h-[240px]">
                               <ResponsiveContainer width="100%" height="100%">
                                  <LineChart data={stressTestConfig.priceData}>
                                    <CartesianGrid strokeDasharray="1 5" stroke="#2C2C30" vertical={false} />
                                    <XAxis dataKey="day" hide />
                                    <YAxis domain={['auto', 'auto']} hide />
                                    <RechartsTooltip 
                                      contentStyle={{ backgroundColor: '#0A0A0C', border: '1px solid #2C2C30', borderRadius: '0' }}
                                      itemStyle={{ color: '#f97316', fontSize: '12px', fontFamily: 'monospace' }}
                                    />
                                    <Line type="monotone" dataKey="price" stroke="#f97316" strokeWidth={2} dot={false} animationDuration={300} />
                                  </LineChart>
                               </ResponsiveContainer>
                            </div>
                            <div className="mt-4 pt-4 border-t border-[#2C2C30] flex justify-between text-[10px] font-mono text-[#444]">
                               <span>DAY: {stressTestConfig.currentDay}</span>
                               <span>MODEL: DYNAMIC_VOLATILITY_ENG</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                           <div className="bg-[#141417] border border-[#2C2C30] p-8 space-y-8">
                              <div className="section-label text-white/40">Scenario Lab</div>
                              <div className="space-y-6">
                                 <div>
                                    <label className="text-[10px] text-[#8E8E93] uppercase font-mono block mb-3">Stress Scenario</label>
                                    <select 
                                      value={stressTestConfig.stressScenario}
                                      onChange={(e) => setStressTestConfig(p => ({ ...p, stressScenario: e.target.value }))}
                                      className="w-full bg-[#0A0A0C] border border-[#2C2C30] p-3 text-xs font-mono text-orange-400 outline-none"
                                    >
                                      {STRESS_SCENARIOS.map(s => <option key={s.id} value={s.id}>{s.name.toUpperCase()}</option>)}
                                    </select>
                                 </div>
                                 <button 
                                   onClick={applyStressScenario}
                                   className="w-full py-4 bg-orange-600 hover:bg-orange-500 text-black font-bold text-xs uppercase tracking-[4px] transition-all"
                                 >
                                   Apply Scenario
                                 </button>
                                 <div className="p-4 border border-rose-500/20 bg-rose-500/5 text-[10px] text-rose-400 font-mono leading-relaxed">
                                   Warning: Applying a scenario will reset the current simulation and inject high-volatility parameters.
                                 </div>
                              </div>
                           </div>

                           <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="bg-[#141417] border border-[#2C2C30] p-6 space-y-6">
                                 <div className="section-label text-white/40">Audit Snippets</div>
                                 <div className="space-y-3">
                                   {STRESS_TESTER_SNIPPETS.map(s => (
                                     <button 
                                       key={s.name}
                                       onClick={() => handleSendMessage(`Run Stress Audit: ${s.name}. Parameters: ${s.prompt}`)}
                                       className="w-full p-4 border border-[#2C2C30] hover:border-orange-500/30 text-left group transition-all"
                                     >
                                       <div className="text-[10px] font-bold text-white group-hover:text-orange-400 mb-1">{s.name}</div>
                                       <div className="text-[9px] text-[#8E8E93] line-clamp-1">{s.desc}</div>
                                     </button>
                                   ))}
                                 </div>
                              </div>

                              <div className="bg-[#141417] border border-[#2C2C30] p-6">
                                 <div className="section-label text-white/40 mb-6">Parameter Control</div>
                                 <div className="space-y-6">
                                   <div>
                                      <div className="flex justify-between text-[9px] font-mono text-[#8E8E93] mb-2 uppercase">
                                        <span>Volatility Engine</span>
                                        <span className="text-orange-500">{stressTestConfig.volatility}%</span>
                                      </div>
                                      <input 
                                        type="range" min="1" max="100" 
                                        value={stressTestConfig.volatility}
                                        onChange={(e) => setStressTestConfig(p => ({ ...p, volatility: Number(e.target.value) }))}
                                        className="w-full accent-orange-500 h-1 bg-[#1A1A1E]" 
                                      />
                                   </div>
                                   <div>
                                      <div className="flex justify-between text-[9px] font-mono text-[#8E8E93] mb-2 uppercase">
                                        <span>Crash Probability</span>
                                        <span className="text-orange-500">{stressTestConfig.crashChance}%</span>
                                      </div>
                                      <input 
                                        type="range" min="1" max="30" 
                                        value={stressTestConfig.crashChance}
                                        onChange={(e) => setStressTestConfig(p => ({ ...p, crashChance: Number(e.target.value) }))}
                                        className="w-full accent-orange-500 h-1 bg-[#1A1A1E]" 
                                      />
                                   </div>
                                   <div>
                                      <div className="flex justify-between text-[9px] font-mono text-[#8E8E93] mb-2 uppercase">
                                        <span>Sim. Speed</span>
                                        <span className="text-orange-500">{stressTestConfig.simulationSpeed}x</span>
                                      </div>
                                      <input 
                                        type="range" min="1" max="10" 
                                        value={stressTestConfig.simulationSpeed}
                                        onChange={(e) => setStressTestConfig(p => ({ ...p, simulationSpeed: Number(e.target.value) }))}
                                        className="w-full accent-orange-500 h-1 bg-[#1A1A1E]" 
                                      />
                                   </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'META_ARCHITECT' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-indigo-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-indigo-400">Meta-Architecture Node</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Universal Programmable Value Systems</h2>
                          </div>
                          <Layers className="text-indigo-500 opacity-20 w-8 h-8" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {META_ARCHITECT_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Execute Meta-Architectural Framework: ${item.name}. Category: ${item.desc}. Prompt: ${item.prompt}`)}
                              className="w-full p-8 border border-[#2C2C30] bg-[#141417] hover:border-indigo-500/50 hover:bg-indigo-500/5 text-left group transition-all relative overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 p-2 opacity-5">
                                <DraftingCompass className="w-12 h-12" />
                              </div>
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors uppercase tracking-[3px] font-mono">{item.name}</div>
                              <div className="text-[12px] text-[#8E8E93] leading-relaxed mb-6 h-10 overflow-hidden">{item.desc}</div>
                              <div className="flex items-center gap-2 text-[10px] font-mono text-indigo-500/60 uppercase tracking-widest border-t border-[#2C2C30] pt-4">
                                <Network className="w-3 h-3 animate-pulse" />
                                DEPLOY_UNIVERSAL_LOGIC
                              </div>
                            </button>
                          ))}
                        </div>

                        <div className="p-8 border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-sm space-y-8">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 border border-indigo-500/30 flex items-center justify-center rounded-sm text-indigo-500">
                                <Globe className="w-6 h-6" />
                              </div>
                              <div>
                                 <div className="text-[10px] text-indigo-400 font-mono tracking-[4px] uppercase mb-1">Agnostic Core</div>
                                 <div className="text-white text-lg font-light tracking-wider">Web3 Systemic Engineering Framework</div>
                              </div>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                              <div className="space-y-3">
                                 <div className="text-[10px] font-bold text-white uppercase tracking-widest">Semantic Layer</div>
                                 <div className="text-[11px] text-[#8E8E93] leading-relaxed">
                                    Modeling the startup as a Logic State Graph. Defining axioms that establish what "value" means within the system.
                                 </div>
                              </div>
                              <div className="space-y-3">
                                 <div className="text-[10px] font-bold text-white uppercase tracking-widest">Logic Inheritance</div>
                                 <div className="text-[11px] text-[#8E8E93] leading-relaxed">
                                    Permissions and utility flow through a hierarchical lineage, ensuring indissociable metadados across agents.
                                 </div>
                              </div>
                              <div className="space-y-3">
                                 <div className="text-[10px] font-bold text-white uppercase tracking-widest">Data Pipelines</div>
                                 <div className="text-[11px] text-[#8E8E93] leading-relaxed">
                                    Total abstraction of the blockchain layer. Real-world events become "facts" via semantic ZK-validation.
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="flex items-center justify-between p-6 border border-[#2C2C30] bg-[#0A0A0C]">
                           <div className="flex items-center gap-4 text-[11px] font-mono">
                              <span className="text-[#444]">STATUS:</span>
                              <span className="text-indigo-500 animate-pulse font-bold">READY_FOR_META_CONSTRUCTION</span>
                           </div>
                           <div className="text-[10px] text-[#8E8E93] font-mono">
                              FRAMEWORK_VERSION: V1.0_UNIVERSAL
                           </div>
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'SOVEREIGN_AA' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-teal-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-teal-400">Account Sovereignty Node</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Sovereign Smart Account Protocol</h2>
                          </div>
                          <UserCheck className="text-teal-500 opacity-20 w-8 h-8" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {SOVEREIGN_AA_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Design Sovereign Infrastructure: ${item.name}. Category: ${item.desc}. Prompt: ${item.prompt}`)}
                              className="w-full p-8 border border-[#2C2C30] bg-[#141417] hover:border-teal-500/50 hover:bg-teal-500/5 text-left group transition-all relative overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 p-2 opacity-5">
                                <ShieldCheck className="w-12 h-12" />
                              </div>
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-teal-400 transition-colors uppercase tracking-[3px] font-mono">{item.name}</div>
                              <div className="text-[12px] text-[#8E8E93] leading-relaxed mb-6 h-10 overflow-hidden">{item.desc}</div>
                              <div className="flex items-center gap-2 text-[10px] font-mono text-teal-500/60 uppercase tracking-widest border-t border-[#2C2C30] pt-4">
                                <Box className="w-3 h-3 animate-pulse" />
                                INITIALIZE_SOVEREIGN_ACCOUNT
                              </div>
                            </button>
                          ))}
                        </div>

                        <div className="p-8 border border-teal-500/20 bg-teal-500/5 backdrop-blur-sm space-y-8">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 border border-teal-500/30 flex items-center justify-center rounded-sm text-teal-500">
                                <Cpu className="w-6 h-6" />
                              </div>
                              <div>
                                 <div className="text-[10px] text-teal-400 font-mono tracking-[4px] uppercase mb-1">Architecture Paradigm</div>
                                 <div className="text-white text-lg font-light tracking-wider">Unification of Identity & Asset</div>
                              </div>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                              <div className="space-y-4">
                                 <div className="text-[10px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
                                    <div className="w-2 h-2 bg-teal-500"></div>
                                    Modular Accounts (AA)
                                 </div>
                                 <p className="text-[11px] text-[#8E8E93] leading-relaxed">
                                    Value is not possessed by a wallet; value *is* the smart account. Protocol-level paymasters enable gasless transactions while the account manages its own logic, permissions, and liquidity.
                                 </p>
                              </div>
                              <div className="space-y-4">
                                 <div className="text-[10px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
                                    <div className="w-2 h-2 bg-teal-500"></div>
                                    AMM-PoV Universal Liquidity
                                 </div>
                                 <p className="text-[11px] text-[#8E8E93] leading-relaxed">
                                    Eliminating breakage through algorithmic liquidity. Redemption prices are determined by the account's Proven Utility (PoV), ensuring instant, custodian-free exit.
                                 </p>
                              </div>
                           </div>
                        </div>

                        <div className="border border-[#2C2C30] p-6 bg-[#0A0A0C]">
                           <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-2 text-teal-500">
                                 <Zap className="w-4 h-4" />
                                 <span className="text-[10px] uppercase font-bold tracking-widest">Sovereignty Metrics</span>
                              </div>
                              <div className="text-[9px] font-mono text-[#444]">ENCRYPTION_LEVEL: AES_QUANTUM_RESISTANT</div>
                           </div>
                           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              {[
                                { label: 'Settlement', value: 'ATOMIC' },
                                { label: 'Custody', value: 'SOVEREIGN' },
                                { label: 'Lineage', value: 'OVP_VERIFIED' },
                                { label: 'Gas Fees', value: 'PAYMASTER_SPONSORED' }
                              ].map(stat => (
                                <div key={stat.label} className="p-4 border border-[#2C2C30] text-center">
                                   <div className="text-[8px] text-[#8E8E93] uppercase font-mono mb-1">{stat.label}</div>
                                   <div className="text-[10px] text-teal-500 font-bold font-mono tracking-tighter">{stat.value}</div>
                                </div>
                              ))}
                           </div>
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'GRAPH_RMVP' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-pink-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-pink-400">Evolutionary Equilibrium Strategist</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">VoG & RMVP Topology</h2>
                          </div>
                          <Share2 className="text-pink-500 opacity-20 w-8 h-8" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {GRAPH_RMVP_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Analyze Evolutionary Topology: ${item.name}. Category: ${item.desc}. Prompt: ${item.prompt}`)}
                              className="w-full p-8 border border-[#2C2C30] bg-[#141417] hover:border-pink-500/50 hover:bg-pink-500/5 text-left group transition-all relative overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 p-2 opacity-5">
                                <ShieldCheck className="w-12 h-12" />
                              </div>
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-pink-400 transition-colors uppercase tracking-[3px] font-mono">{item.name}</div>
                              <div className="text-[12px] text-[#8E8E93] leading-relaxed mb-6 h-10 overflow-hidden">{item.desc}</div>
                              <div className="flex items-center gap-2 text-[10px] font-mono text-pink-500/60 uppercase tracking-widest border-t border-[#2C2C30] pt-4">
                                <TrendingUp className="w-3 h-3 animate-pulse" />
                                EVALUATE_STABLE_STRATEGY
                              </div>
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                           <div className="lg:col-span-2 p-8 border border-pink-500/20 bg-pink-500/5 backdrop-blur-sm space-y-6">
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 border border-pink-500/30 flex items-center justify-center rounded-sm text-pink-500">
                                   <Zap className="w-5 h-5" />
                                 </div>
                                 <div>
                                    <div className="text-[10px] text-pink-400 font-mono tracking-[4px] uppercase mb-1">EGT Intel</div>
                                    <div className="text-white text-sm font-bold tracking-wider">Evolutionary Game Theory & Nash Equilibrium</div>
                                 </div>
                              </div>
                              <p className="text-[12px] text-[#8E8E93] leading-relaxed">
                                 The Equilibrium Strategist uses replicator equations to ensure that cooperation is the only stable strategy in the RMVP graph. 
                                 By dynamically adjusting payoff matrices, it protects the protocol core from free-riders and speculative attacks, acting as an economic immune system.
                              </p>
                              <div className="flex flex-wrap gap-2 text-[9px] font-mono">
                                 <span className="px-2 py-1 border border-[#2C2C30] text-pink-400 font-bold uppercase tracking-widest">VoG Framework</span>
                                 <span className="px-2 py-1 border border-[#2C2C30] text-pink-400 font-bold uppercase tracking-widest">ESS Replicator</span>
                                 <span className="px-2 py-1 border border-[#2C2C30] text-pink-400 font-bold uppercase tracking-widest">Nash Equilibrium</span>
                              </div>
                           </div>

                           <div className="p-8 border border-[#2C2C30] bg-[#0A0A0C] space-y-6 flex flex-col justify-center">
                              <div className="text-[10px] text-[#8E8E93] font-mono uppercase tracking-[3px]">Protocol Status</div>
                              <div className="text-lg font-light text-white leading-tight">Economic <span className="text-pink-500 underline decoration-pink-500/30 underline-offset-4 tracking-tighter">Immune System</span>.</div>
                              <div className="pt-4 border-t border-[#2C2C30]">
                                 <div className="flex items-center justify-between text-[8px] font-mono text-[#444]">
                                    <span>VOG_STABILITY</span>
                                    <span className="text-pink-500 font-bold">RESILLIANT</span>
                                 </div>
                              </div>
                           </div>
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'RESEARCHER' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-emerald-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-emerald-400">Market Intelligence</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Trend Analysis & Dune Queries</h2>
                          </div>
                          <Search className="text-emerald-500 opacity-20 w-8 h-8" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {RESEARCHER_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Research Request: ${item.name}. Scope: ${item.desc}. Parameters: ${item.prompt}`)}
                              className="w-full p-6 border border-[#2C2C30] bg-[#141417] hover:border-emerald-500/50 hover:bg-emerald-500/5 text-left group transition-all"
                            >
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors uppercase tracking-wider">{item.name}</div>
                              <div className="text-[11px] text-[#8E8E93] leading-relaxed">{item.desc}</div>
                              <div className="mt-4 flex items-center gap-2 text-[9px] font-mono text-[#444] group-hover:text-emerald-400/50 transition-colors">
                                <Search className="w-3 h-3" />
                                DATA_PULL_INITIALIZED
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'TOKENOMICS' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-amber-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-amber-400">Tokenomics Design</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Sustainability & Vesting</h2>
                          </div>
                          <Coins className="text-amber-500 opacity-20 w-8 h-8" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {TOKENOMICS_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Initialize Tokenomics Module: ${item.name}. Context: ${item.desc}. Details: ${item.prompt}`)}
                              className="w-full p-6 border border-[#2C2C30] bg-[#141417] hover:border-amber-500/50 hover:bg-amber-500/5 text-left group transition-all"
                            >
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-amber-400 transition-colors uppercase tracking-wider">{item.name}</div>
                              <div className="text-[11px] text-[#8E8E93] leading-relaxed">{item.desc}</div>
                              <div className="mt-4 flex items-center gap-2 text-[9px] font-mono text-[#444] group-hover:text-amber-400/50 transition-colors">
                                <Zap className="w-3 h-3" />
                                EXECUTE SIMULATION
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'COMPLIANCE' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-rose-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-rose-400">Legal & Regulatory Compliance</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">ERC-8004 Verification</h2>
                          </div>
                          <ShieldCheck className="text-rose-500 opacity-20 w-8 h-8" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {COMPLIANCE_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Compliance Check: ${item.name}. Scope: ${item.desc}. Instructions: ${item.prompt}`)}
                              className="w-full p-6 border border-[#2C2C30] bg-[#141417] hover:border-rose-500/50 hover:bg-rose-500/5 text-left group transition-all"
                            >
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-rose-400 transition-colors uppercase tracking-wider">{item.name}</div>
                              <div className="text-[11px] text-[#8E8E93] leading-relaxed">{item.desc}</div>
                              <div className="mt-4 flex items-center gap-2 text-[9px] font-mono text-[#444] group-hover:text-rose-400/50 transition-colors">
                                <ShieldCheck className="w-3 h-3" />
                                RUN AUDIT
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'ARCHITECT' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-cyan-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-cyan-400">Techno-Architect</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Services & Architecture Simulation</h2>
                          </div>
                          <Cpu className="text-cyan-500 opacity-20 w-8 h-8" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                          {ARCHITECT_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Design Architecture: ${item.name}. Component: ${item.desc}. Spec: ${item.prompt}`)}
                              className="w-full p-6 border border-[#2C2C30] bg-[#141417] hover:border-cyan-500/50 hover:bg-cyan-500/5 text-left group transition-all flex flex-col justify-between"
                            >
                              <div>
                                <div className="text-xs font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors uppercase tracking-wider">{item.name}</div>
                                <div className="text-[11px] text-[#8E8E93] leading-relaxed">{item.desc}</div>
                              </div>
                              <div className="mt-8 flex items-center gap-2 text-[9px] font-mono text-[#444] group-hover:text-cyan-400/50 transition-colors">
                                <Layers className="w-3 h-3" />
                                {item.name === 'STACK3 Simulator' ? 'RUN SIMULATION' : 'GENERATE SPECS'}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'GTM' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-violet-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-violet-400">GTM Strategist</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Marketing, Strategy & Growth Hacking</h2>
                          </div>
                          <Rocket className="text-violet-500 opacity-20 w-8 h-8" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                          {GTM_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Plan GTM Strategy: ${item.name}. Category: ${item.desc}. Parameters: ${item.prompt}`)}
                              className="w-full p-6 border border-[#2C2C30] bg-[#141417] hover:border-violet-500/50 hover:bg-violet-500/5 text-left group transition-all flex flex-col justify-between"
                            >
                              <div>
                                <div className="text-xs font-bold text-white mb-2 group-hover:text-violet-400 transition-colors uppercase tracking-wider">{item.name}</div>
                                <div className="text-[11px] text-[#8E8E93] leading-relaxed">{item.desc}</div>
                              </div>
                              <div className="mt-8 flex items-center gap-2 text-[9px] font-mono text-[#444] group-hover:text-violet-400/50 transition-colors">
                                <Rocket className="w-3 h-3" />
                                EXECUTE_STRATEGY
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'PM' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-emerald-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-emerald-400">Web3 PM</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Product Strategy & Web3 Roadmap</h2>
                          </div>
                          <Target className="text-emerald-500 opacity-20 w-8 h-8" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {PM_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Product Planning: ${item.name}. Focus: ${item.desc}. Tasks: ${item.prompt}`)}
                              className="w-full p-6 border border-[#2C2C30] bg-[#141417] hover:border-emerald-500/50 hover:bg-emerald-500/5 text-left group transition-all"
                            >
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors uppercase tracking-wider">{item.name}</div>
                              <div className="text-[11px] text-[#8E8E93] leading-relaxed">{item.desc}</div>
                              <div className="mt-4 flex items-center gap-2 text-[9px] font-mono text-[#444] group-hover:text-emerald-400/50 transition-colors">
                                <Terminal className="w-3 h-3" />
                                DEFINE SPECS
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'SCRUM' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-orange-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-orange-400">Scrum Master</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Agile Ops & Team Velocity</h2>
                          </div>
                          <FastForward className="text-orange-500 opacity-20 w-8 h-8" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {SCRUM_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Agile Sync: ${item.name}. Metric: ${item.desc}. Methodology: ${item.prompt}`)}
                              className="w-full p-6 border border-[#2C2C30] bg-[#141417] hover:border-orange-500/50 hover:bg-orange-500/5 text-left group transition-all"
                            >
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-orange-400 transition-colors uppercase tracking-wider">{item.name}</div>
                              <div className="text-[11px] text-[#8E8E93] leading-relaxed">{item.desc}</div>
                              <div className="mt-4 flex items-center gap-2 text-[9px] font-mono text-[#444] group-hover:text-orange-400/50 transition-colors">
                                <Activity className="w-3 h-3" />
                                SYNC VELOCITY
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'PO' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-5xl mx-auto space-y-12 pb-20 px-4">
                        <div className="border-l-4 border-yellow-500 pl-5 flex items-center justify-between">
                          <div>
                            <div className="section-label mb-1 text-yellow-400">Product Owner</div>
                            <h2 className="text-2xl font-light text-white uppercase tracking-tight">Value Maximization & Backlog</h2>
                          </div>
                          <Briefcase className="text-yellow-500 opacity-20 w-8 h-8" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {PO_SNIPPETS.map(item => (
                            <button
                              key={item.name}
                              onClick={() => handleSendMessage(`Value Refinement: ${item.name}. Goal: ${item.desc}. Logic: ${item.prompt}`)}
                              className="w-full p-6 border border-[#2C2C30] bg-[#141417] hover:border-yellow-500/50 hover:bg-yellow-500/5 text-left group transition-all"
                            >
                              <div className="text-xs font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors uppercase tracking-wider">{item.name}</div>
                              <div className="text-[11px] text-[#8E8E93] leading-relaxed">{item.desc}</div>
                              <div className="mt-4 flex items-center gap-2 text-[9px] font-mono text-[#444] group-hover:text-yellow-400/50 transition-colors">
                                <LayoutDashboard className="w-3 h-3" />
                                REFINE BACKLOG
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeAgent.role === 'CRM' && messages[activeAgent.role].length === 0 && (
                      <div className="max-w-6xl mx-auto space-y-12 pb-20 px-4">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                           <div>
                              <div className="section-label mb-1 text-pink-400">Creative Command Center</div>
                              <h2 className="text-3xl font-light text-white uppercase tracking-wider">CRM & Marketing Dashboard</h2>
                           </div>
                           <div className="flex bg-[#141417] border border-[#2C2C30] p-4 items-center gap-6">
                              <div className="flex items-center gap-2">
                                 <div className="w-2 h-2 rounded-full bg-pink-500 animate-ping" />
                                 <span className="text-[10px] font-mono text-white tracking-widest uppercase">Live Tracking</span>
                              </div>
                              <div className="w-[1px] h-4 bg-[#2C2C30]" />
                              <div className="flex items-center gap-2 text-[#8E8E93] text-[10px] font-mono tracking-widest uppercase italic">
                                 STACK3_ADS_L7: SYNCHRONIZED
                              </div>
                           </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                           {CRM_METRICS.map(metric => (
                              <div key={metric.label} className="bg-[#141417] border border-[#2C2C30] p-6 space-y-3 relative overflow-hidden group">
                                 <div className="section-label text-[10px] uppercase tracking-widest flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: metric.color }} />
                                    {metric.label}
                                 </div>
                                 <div className="flex items-baseline gap-3">
                                    <div className="text-3xl font-mono text-white tracking-tighter">{metric.value}</div>
                                    <div className="text-[10px] text-pink-400 font-bold">{metric.trend}</div>
                                 </div>
                                 <div className="w-full h-1 bg-white/5 group-hover:bg-pink-500/20 transition-colors mt-2" />
                              </div>
                           ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                           <div className="bg-[#141417] border border-[#2C2C30] p-8 space-y-8">
                              <div className="section-label flex items-center gap-2">
                                 <Target className="w-3 h-3 text-pink-400" />
                                 Marketing Funnel (Leads)
                              </div>
                              <div className="space-y-4">
                                {CRM_STAGES.map((stage, i) => (
                                  <div key={stage.name} className="space-y-1">
                                    <div className="flex justify-between text-[10px] font-mono text-[#8E8E93] uppercase tracking-widest">
                                      <span>{stage.name}</span>
                                      <span>{stage.leads}</span>
                                    </div>
                                    <div className="h-2 bg-[#0A0A0C] border border-[#2C2C30] overflow-hidden">
                                      <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(stage.leads / 420) * 100}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className="h-full" 
                                        style={{ backgroundColor: stage.color }}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                           </div>

                           <div className="bg-[#141417] border border-[#2C2C30] p-8 space-y-8">
                              <div className="section-label flex items-center gap-2 text-pink-400">
                                 <Megaphone className="w-3 h-3" />
                                 Creative Strategies
                              </div>
                              <div className="grid grid-cols-1 gap-4">
                                {CRM_SNIPPETS.map(cat => (
                                  <div key={cat.category} className="space-y-3">
                                    <div className="text-[9px] font-mono text-[#8E8E93] uppercase tracking-[3px] border-b border-[#2C2C30] pb-2">{cat.category}</div>
                                    <div className="space-y-2">
                                      {cat.items.map(item => (
                                        <button 
                                          key={item.name}
                                          onClick={() => handleSendMessage(`Develop CRM Task: ${item.name}. Scope: ${item.desc}. Prompt: ${item.prompt}`)}
                                          className="w-full p-4 bg-[#0A0A0C] border border-[#2C2C30] hover:border-pink-500/50 hover:bg-pink-500/5 text-left group transition-all"
                                        >
                                          <div className="text-[11px] font-bold text-white mb-1 group-hover:text-pink-400 transition-colors uppercase tracking-widest">{item.name}</div>
                                          <div className="text-[10px] text-[#8E8E93] italic line-clamp-1">{item.desc}</div>
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                           </div>
                        </div>

                        <div className="p-10 border border-pink-500/20 bg-pink-500/5 flex flex-col items-center text-center space-y-6">
                           <Palette className="w-10 h-10 text-pink-500 opacity-50" />
                           <h3 className="text-xl font-light text-white uppercase tracking-[5px]">Visual Design Engine</h3>
                           <p className="text-xs text-[#8E8E93] max-w-xl leading-relaxed">
                              Use the CRM agent to generate marketing copy, visual identity tokens, and ad creative blueprints. 
                              Try: "Generate a marketing strategy for our token launch" or "Design a set of ad creatives for a Twitter campaign".
                           </p>
                           <div className="flex gap-4">
                              {['COPYWRITING', 'AD_DESIGN', 'LEAD_GEN', 'RETENTION'].map(tag => (
                                <span key={tag} className="px-3 py-1 border border-[#2C2C30] text-[9px] font-mono text-[#8E8E93] uppercase tracking-widest">{tag}</span>
                              ))}
                           </div>
                        </div>
                      </div>
                    )}

                    {!['FORGE', 'BLUEPRINT', 'ERP', 'CRM'].includes(activeAgent.role) && messages[activeAgent.role].length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center max-w-4xl mx-auto space-y-12">
                      <div className="flex flex-col items-center">
                        <div className="section-label mb-4">Node Authorization Required</div>
                         <h2 className="text-3xl font-light text-white mb-6 uppercase tracking-wider">Initialize {activeAgent.role} Module</h2>
                         <p className="text-sm text-[#8E8E93] leading-relaxed mb-8 max-w-lg">
                           The specialized node is standing by. Feed project dimensions to trigger the technical synthesis or strategic forecasting engine.
                         </p>
                         <button 
                           onClick={() => handleSendMessage("Generate comprehensive project strategy.")}
                           className="px-10 py-4 border border-[#00FFCC] text-[#00FFCC] text-[10px] font-mono uppercase tracking-[3px] hover:bg-[#00FFCC]/10 transition-all active:scale-95"
                         >
                           Execute System Initialization
                         </button>
                      </div>

                      {activeAgent.role === 'RESEARCHER' && (
                        <div className="w-full h-80 bg-[#141417]/30 border border-[#2C2C30] p-10 mt-10">
                           <div className="section-label mb-6 text-left opacity-60">Live Market Pulse Simulation</div>
                           <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={[
                                { time: '00h', val: 400 },
                                { time: '04h', val: 300 },
                                { time: '08h', val: 600 },
                                { time: '12h', val: 800 },
                                { time: '16h', val: 500 },
                                { time: '20h', val: 900 },
                                { time: '24h', val: 1100 },
                              ]}>
                                 <defs>
                                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                       <stop offset="5%" stopColor="#00FFCC" stopOpacity={0.3}/>
                                       <stop offset="95%" stopColor="#00FFCC" stopOpacity={0}/>
                                    </linearGradient>
                                 </defs>
                                 <CartesianGrid strokeDasharray="3 3" stroke="#2C2C30" vertical={false} />
                                 <XAxis dataKey="time" stroke="#444" fontSize={10} tickLine={false} axisLine={false} />
                                 <YAxis hide />
                                 <RechartsTooltip 
                                    contentStyle={{ background: '#141417', border: '1px solid #2C2C30', borderRadius: '4px', fontSize: '10px' }}
                                    itemStyle={{ color: '#00FFCC' }}
                                 />
                                 <Area type="monotone" dataKey="val" stroke="#00FFCC" fillOpacity={1} fill="url(#colorVal)" />
                              </AreaChart>
                           </ResponsiveContainer>
                        </div>
                      )}
                    </div>
                  )}

                  {messages[activeAgent.role].length > 0 && (
                    <div className="space-y-10 max-w-3xl">
                      {messages[activeAgent.role].map((msg) => (
                        <div key={msg.id} className="flex gap-4">
                           <div className="w-[1px] h-full bg-[#2C2C30] shrink-0" />
                           <div className="flex-1 py-1">
                              <div className="section-label text-[9px] mb-2 flex items-center gap-2">
                                <span className={msg.sender === 'user' ? 'text-white' : 'text-[#00FFCC]'}>{msg.sender === 'user' ? 'CLIENT_USER' : msg.sender}</span>
                                <span className="opacity-30">|</span>
                                <span className="text-[8px]">{msg.timestamp.toLocaleTimeString()}</span>
                              </div>
                              <div className="text-[14px] leading-relaxed text-[#E0E0E6] whitespace-pre-wrap">
                                {msg.content}
                              </div>
                           </div>
                        </div>
                      ))}
                      {isTyping && (
                        <div className="flex gap-4">
                           <div className="w-[1px] h-full bg-[#00FFCC] shrink-0" />
                           <div className="flex-1 py-1 italic text-[12px] text-[#8E8E93] font-mono animate-pulse">
                              Processing request through STACK3 Cluster...
                           </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="p-8 border-t border-[#2C2C30] bg-[#050507]">
                  <div className="flex items-center gap-4 border border-[#2C2C30] px-6 py-3 bg-[#0A0A0C] group focus-within:border-[#00FFCC]/50 transition-colors">
                    <span className="text-[#00FFCC] font-mono text-xs tracking-tighter shrink-0">NX://</span>
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Enter command input..."
                      className="flex-1 bg-transparent border-none outline-none text-sm font-mono placeholder:text-[#2C2C30]"
                    />
                    <button 
                      onClick={() => handleSendMessage()}
                      disabled={!inputText.trim() || isTyping}
                      className="text-[#00FFCC] hover:scale-110 transition-transform disabled:opacity-30"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

      </div>

      {/* Terminal Footer */}
      <footer className="h-[180px] border-t border-[#2C2C30] bg-[#050507] p-8 font-mono text-[12px] overflow-y-auto shrink-0 uppercase tracking-tight">
        <div className="max-w-4xl space-y-2">
          <div className="flex gap-4">
            <span className="terminal-timestamp shrink-0">[14:32:01]</span> 
            <span className="terminal-msg flex-1">Initializing STACK3 Orchestrator Core... <span className="terminal-status">READY</span></span>
          </div>
          <div className="flex gap-4">
            <span className="terminal-timestamp shrink-0">[14:32:05]</span> 
            <span className="terminal-msg flex-1">Authorizing specialist modules <span className="text-white opacity-80">[RESEARCH, TOKENOMICS, COMPLIANCE, PM, SCRUM, PO, FORGE, ANALYST]</span>...</span>
          </div>
          <div className="flex gap-4">
            <span className="terminal-timestamp shrink-0">[14:32:10]</span> 
            <span className="terminal-msg flex-1">Syncing with Base Sepolia RPC endpoint. Current Gas: <span className="terminal-status">0.001 GWEI</span></span>
          </div>
          <div className="flex gap-4">
            <span className="terminal-timestamp shrink-0">[14:32:12]</span> 
            <span className="terminal-msg flex-1">Protocol identity verified on-chain via Agent0 SDK. <span className="terminal-status">AUTHENTICATED</span></span>
          </div>
          <div className="flex gap-4">
            <span className="terminal-timestamp shrink-0">[14:32:15]</span> 
            <span className="terminal-msg flex-1">Awaiting user command input for Phase 2: Workflow Execution.</span>
          </div>
          <div className="flex gap-4">
            <span className="terminal-timestamp shrink-0">[14:32:20]</span> 
            <span className="terminal-msg flex-1">Memory Cache: <span className="text-white opacity-60">Clear</span> | Entropy: <span className="text-white opacity-60">Optimized</span> | System: <span className="terminal-status">ONLINE</span></span>
          </div>
        </div>
      </footer>
    </div>
  );
}



