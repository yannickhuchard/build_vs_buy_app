import type { InputVariables } from '../model/DecisionEngine';

export interface MetricDefinition {
  key: keyof InputVariables;
  label: string;
  description: string;
  minLabel?: string;
  maxLabel?: string;
}

export interface StepDefinition {
  id: string;
  title: string;
  subtitle: string;
  metrics: MetricDefinition[];
}

export const steps: StepDefinition[] = [
  {
    id: 'svs',
    title: 'Strategic Value',
    subtitle: 'Evaluate how core this capability is to your business model.',
    metrics: [
      { key: 'sv1', label: 'Core Strategic Relevance', description: 'Measures to what extent the capability is core to the business model.', maxLabel: 'More strategic' },
      { key: 'sv2', label: 'Differentiation Contribution', description: 'Measures the contribution to competitive differentiation.', maxLabel: 'More differentiating' },
      { key: 'sv3', label: 'Innovation/Disruption Potential', description: 'Measures the potential to create new use cases, markets, or disruptions.', maxLabel: 'More innovative' },
      { key: 'sv4', label: 'Knowledge Accumulation Value', description: 'Measures the strategic interest of learning by building or operating the capability.', maxLabel: 'More strategic learning' }
    ]
  },
  {
    id: 'ics',
    title: 'Internal Capability',
    subtitle: 'Assess your internal teams engineering and operational expertise.',
    metrics: [
      { key: 'ic1', label: 'Engineering Expertise', description: 'Actual level of technical building expertise.', maxLabel: 'Higher internal capability' },
      { key: 'ic2', label: 'Domain Expertise', description: 'Business understanding necessary to design the solution.', maxLabel: 'Better domain mastery' },
      { key: 'ic3', label: 'Delivery Maturity', description: 'Ability to deliver on time, with quality and proper governance.', maxLabel: 'Better execution' },
      { key: 'ic4', label: 'Human Bandwidth', description: 'Actual availability of teams.', maxLabel: 'More bandwidth' },
      { key: 'ic5', label: 'Run/Operate Capability', description: 'Ability to operate the solution in production.', maxLabel: 'Mastered operations' }
    ]
  },
  {
    id: 'pecs',
    title: 'Procurement & Externalization',
    subtitle: 'Evaluate your capability to buy and manage external vendors.',
    metrics: [
      { key: 'pe1', label: 'RFP Maturity', description: 'Ability to specify requirements, consult, and benchmark the market.', maxLabel: 'Better purchasing capability' },
      { key: 'pe2', label: 'Contracting Capability', description: 'Ability to structure robust contracts.', maxLabel: 'Better contractual protection' },
      { key: 'pe3', label: 'Vendor Governance', description: 'Ability to manage and steer the vendor.', maxLabel: 'Better governance' },
      { key: 'pe4', label: 'SLA Management', description: 'Ability to manage service quality.', maxLabel: 'External operational mastery' },
      { key: 'pe5', label: 'Integration Maturity', description: 'Ability to cleanly integrate a purchased/rented solution.', maxLabel: 'Better integration' },
      { key: 'pe6', label: 'Exit Management Capability', description: 'Ability to prepare and enforce a vendor exit strategy.', maxLabel: 'Better reversibility' }
    ]
  },
  {
    id: 'tmas',
    title: 'Technology Maturity',
    subtitle: 'Assess the maturity of external markets, standards, and ecosystems.',
    metrics: [
      { key: 'tm1', label: 'Standards Maturity', description: 'Existence of stable and widespread standards.', maxLabel: 'More mature' },
      { key: 'tm2', label: 'Tooling Maturity', description: 'Quality and maturity of the tooling ecosystems.', maxLabel: 'Better industrialization' },
      { key: 'tm3', label: 'Talent Availability', description: 'Availability of skills on the market.', maxLabel: 'Easier access' },
      { key: 'tm4', label: 'Ecosystem Maturity', description: 'Maturity of vendors, integrators, and communities.', maxLabel: 'More stable ecosystem' },
      { key: 'tm5', label: 'Technology Accessibility', description: 'Real ease of access to the technology.', maxLabel: 'High tech accessibility' }
    ]
  },
  {
    id: 'eas',
    title: 'Economic Attractiveness',
    subtitle: 'Evaluate the economic viability and TCO.',
    metrics: [
      { key: 'ea1', label: 'Initial Cost Attractiveness', description: 'Attractiveness of the upfront initial cost.', maxLabel: 'More attractive' },
      { key: 'ea2', label: '3-Year TCO Attractiveness', description: 'Total Cost of Ownership attractiveness over 3 years.', maxLabel: 'Better economic profile' },
      { key: 'ea3', label: 'Cost of Evolution Attractiveness', description: 'Expected cost of future evolutions.', maxLabel: 'Scalable solution with controlled costs' },
      { key: 'ea4', label: 'Time-to-Value Attractiveness', description: 'Speed at which value is captured.', maxLabel: 'Faster ROI' }
    ]
  },
  {
    id: 'ccss',
    title: 'Control & Sovereignty',
    subtitle: 'Evaluate requirements for data, regulatory, and roadmap control.',
    metrics: [
      { key: 'cc1', label: 'Data Sensitivity', description: 'Sensitivity of handled data.', maxLabel: 'Increased need for control' },
      { key: 'cc2', label: 'Regulatory Burden', description: 'Level of regulatory constraints.', maxLabel: 'Heavy constraint' },
      { key: 'cc3', label: 'Roadmap Control Need', description: 'Need to control product evolutions.', maxLabel: 'Need for control' },
      { key: 'cc4', label: 'Operational Control Need', description: 'Need for operational control.', maxLabel: 'More internalization' },
      { key: 'cc5', label: 'Sovereignty Requirement', description: 'Need for technological/legal sovereignty.', maxLabel: 'High requirement' }
    ]
  },
  {
    id: 'res',
    title: 'Risk Exposure',
    subtitle: 'Identify specific risks with external dependencies or immaturity.',
    metrics: [
      { key: 're1', label: 'Vendor Fragility Risk', description: 'Risk of vendor financial/operational fragility.', maxLabel: 'Higher risk' },
      { key: 're2', label: 'Geopolitical Risk', description: 'Geopolitical/jurisdictional exposure.', maxLabel: 'Higher risk' },
      { key: 're3', label: 'Security Risk', description: 'Inherent cyber/security risk.', maxLabel: 'Higher risk' },
      { key: 're4', label: 'Legal/Compliance Risk', description: 'Legal and non-compliance risk.', maxLabel: 'Higher risk' },
      { key: 're5', label: 'Dependency Risk', description: 'Risk of excessive dependency.', maxLabel: 'Higher risk' },
      { key: 're6', label: 'Immaturity/Beta Risk', description: 'Risk linked to technology novelty.', maxLabel: 'Higher risk' }
    ]
  },
  {
    id: 'frs',
    title: 'Flexibility & Reversibility',
    subtitle: 'Determine the required flexibility and ease of exit.',
    metrics: [
      { key: 'fr1', label: 'Ease of Exit', description: 'Ease of exiting the solution.', maxLabel: 'Better reversibility' },
      { key: 'fr2', label: 'Portability', description: 'Technical/Data/Process portability.', maxLabel: 'More portable' },
      { key: 'fr3', label: 'Modularity', description: 'Degree of solution modularity.', maxLabel: 'More flexible' },
      { key: 'fr4', label: 'Switching Cost Attractiveness', description: 'Low cost of switching out.', maxLabel: 'Low switching cost' },
      { key: 'fr5', label: 'Scalability Elasticity', description: 'Elasticity capability.', maxLabel: 'Better load flexibility' },
      { key: 'fr6', label: 'Update Velocity', description: 'Ability to quickly benefit from updates.', maxLabel: 'Rapid innovation' }
    ]
  },
  {
    id: 'ovs',
    title: 'Option Value',
    subtitle: 'Evaluate uncertainty and the value of pivoting.',
    metrics: [
      { key: 'ov1', label: 'Technology Uncertainty', description: 'Uncertainty regarding tech evolution.', maxLabel: 'More uncertainty' },
      { key: 'ov2', label: 'Demand Uncertainty', description: 'Uncertainty regarding future volume/usage.', maxLabel: 'More uncertainty' },
      { key: 'ov3', label: 'Innovation Velocity', description: 'Market/Product evolution speed.', maxLabel: 'Fast moving' },
      { key: 'ov4', label: 'Exit/Change Value', description: 'Strategic value of pivoting quickly.', maxLabel: 'Strong option value' }
    ]
  },
  {
    id: 'partner',
    title: 'Collaboration Fit',
    subtitle: 'Assess the potential for strong partnership and co-development.',
    metrics: [
      { key: 'cf1', label: 'Co-development Willingness', description: 'Willingness for co-development.', maxLabel: 'High willingness' },
      { key: 'cf2', label: 'Vendor Strategic Alignment', description: 'Vendor strategic alignment.', maxLabel: 'Highly aligned' },
      { key: 'cf3', label: 'Shared Governance', description: 'Shared governance potential.', maxLabel: 'High potential' },
      { key: 'cf4', label: 'IP Sharing Acceptability', description: 'Acceptable intellectual property sharing.', maxLabel: 'Highly acceptable' }
    ]
  }
];
