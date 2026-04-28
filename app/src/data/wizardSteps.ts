import type { InputVariables } from '../model/DecisionEngine';

export interface MetricDetails {
  explanation: string;
  dimension: string;
  whyItMatters: string;
  example: string;
  minExplanation: string;
  maxExplanation: string;
}

export interface MetricDefinition {
  key: keyof InputVariables;
  label: string;
  description: string;
  minLabel?: string;
  maxLabel?: string;
  details: MetricDetails;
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
      { 
        key: 'sv1', 
        label: 'Core Strategic Relevance', 
        description: 'Measures to what extent the capability is core to the business model.', 
        maxLabel: 'More strategic',
        details: {
          explanation: 'Evaluates whether the technology directly powers the primary value proposition of the company. It distinguishes between commodity capabilities and highly strategic capabilities.',
          dimension: 'Strategic Value Score (SVS)',
          whyItMatters: 'According to the model, the more strategic a capability is, the more heavily it favors a Build or Partner strategy. Core strategic capabilities require tight control and unique development to maintain competitive advantage.',
          example: 'For an e-commerce company, a custom recommendation engine is highly strategic, whereas a standard HR payroll system is a non-core commodity.',
          minExplanation: 'Score 1 (Low): Pure commodity. Does not differentiate the business at all (e.g., standard email client).',
          maxExplanation: 'Score 7 (High): Core differentiator. Directly responsible for the primary competitive advantage of the company.'
        }
      },
      { 
        key: 'sv2', 
        label: 'Differentiation Contribution', 
        description: 'Measures the contribution to competitive differentiation.', 
        maxLabel: 'More differentiating',
        details: {
          explanation: 'Assesses whether the feature or product helps the company stand out against competitors in the market. It focuses on the specific uniqueness the capability brings.',
          dimension: 'Strategic Value Score (SVS)',
          whyItMatters: 'The stronger the differentiation, the less appropriate a standard Buy becomes. Buying off-the-shelf software implies competitors can buy the exact same capabilities, eliminating the differentiation.',
          example: 'A proprietary algorithmic trading model for a hedge fund provides massive differentiation. A standard accounting ledger does not.',
          minExplanation: 'Score 1 (Low): Standardized process. Provides no unique edge over competitors.',
          maxExplanation: 'Score 7 (High): Highly unique. A key reason customers choose your business over others.'
        }
      },
      { 
        key: 'sv3', 
        label: 'Innovation/Disruption Potential', 
        description: 'Measures the potential to create new use cases, markets, or disruptions.', 
        maxLabel: 'More innovative',
        details: {
          explanation: 'Estimates the likelihood that this capability will enable fundamentally new business models, radically new use cases, or disrupt an existing market.',
          dimension: 'Strategic Value Score (SVS)',
          whyItMatters: 'The higher this score, the more likely Build is chosen. High disruption potential often means the exact solution does not yet exist on the market or requires massive customization.',
          example: 'Building the first generative AI video creation tool had massive disruption potential compared to building a standard video player.',
          minExplanation: 'Score 1 (Low): Mature, well-understood area with little to no room for disruption.',
          maxExplanation: 'Score 7 (High): Frontier technology with massive potential to reshape the industry.'
        }
      },
      { 
        key: 'sv4', 
        label: 'Knowledge Accumulation Value', 
        description: 'Measures the strategic interest of learning by building or operating the capability.', 
        maxLabel: 'More strategic learning',
        details: {
          explanation: 'Determines whether internalizing the development or operation of this technology generates valuable intellectual property, organizational learning, or critical skills for the future.',
          dimension: 'Strategic Value Score (SVS)',
          whyItMatters: 'The higher this score, the more value internalizing (Build) creates over time, offsetting initial costs through the acquisition of strategic IP and talent.',
          example: 'An automaker building its own EV battery management system gains critical long-term IP, rather than outsourcing it and learning nothing.',
          minExplanation: 'Score 1 (Low): Little to no strategic value in understanding how it works; we just need the outcome.',
          maxExplanation: 'Score 7 (High): Learning and owning the underlying logic is a strategic imperative for the company\'s future.'
        }
      }
    ]
  },
  {
    id: 'ics',
    title: 'Internal Capability',
    subtitle: 'Assess your internal teams engineering and operational expertise.',
    metrics: [
      { 
        key: 'ic1', 
        label: 'Engineering Expertise', 
        description: 'Actual level of technical building expertise.', 
        maxLabel: 'Higher internal capability',
        details: {
          explanation: 'Measures the current, factual ability of your internal engineering teams to architect and code the required solution from scratch.',
          dimension: 'Internal Capability Score (ICS)',
          whyItMatters: 'A higher score makes Build much more feasible. Without engineering expertise, attempting to Build introduces catastrophic execution risk.',
          example: 'If your team consists solely of junior frontend developers, the engineering expertise for building a complex distributed database is very low.',
          minExplanation: 'Score 1 (Low): Team has zero technical experience in this specific technological domain.',
          maxExplanation: 'Score 7 (High): Team is world-class and has successfully built similar complex systems before.'
        }
      },
      { 
        key: 'ic2', 
        label: 'Domain Expertise', 
        description: 'Business understanding necessary to design the solution.', 
        maxLabel: 'Better domain mastery',
        details: {
          explanation: 'Assesses whether internal teams deeply understand the specific business logic, user workflows, and industry nuances required to design a successful product.',
          dimension: 'Internal Capability Score (ICS)',
          whyItMatters: 'A higher score makes custom Build more credible. Even with great engineers, a lack of domain knowledge leads to building the wrong product.',
          example: 'Building a healthcare compliance tool requires deep knowledge of HIPAA and local health regulations. Without it, domain expertise is low.',
          minExplanation: 'Score 1 (Low): The team does not understand the business problem or industry context at all.',
          maxExplanation: 'Score 7 (High): The team includes leading subject matter experts in this specific domain.'
        }
      },
      { 
        key: 'ic3', 
        label: 'Delivery Maturity', 
        description: 'Ability to deliver on time, with quality and proper governance.', 
        maxLabel: 'Better execution',
        details: {
          explanation: 'Evaluates the organization\'s track record and maturity in project management, agile delivery, QA, and successful product launches.',
          dimension: 'Internal Capability Score (ICS)',
          whyItMatters: 'Favors Build. Poor delivery maturity means internal projects consistently run over budget and past deadlines, making Buy or Rent safer bets.',
          example: 'An organization that frequently abandons half-finished internal tools has low delivery maturity.',
          minExplanation: 'Score 1 (Low): Chaotic delivery, consistent severe delays, and lack of quality assurance.',
          maxExplanation: 'Score 7 (High): Highly mature agile machine that consistently ships reliable software on time.'
        }
      },
      { 
        key: 'ic4', 
        label: 'Human Bandwidth', 
        description: 'Actual availability of teams.', 
        maxLabel: 'More bandwidth',
        details: {
          explanation: 'A reality check on whether the required personnel actually have the time to dedicate to this project, regardless of their skill level.',
          dimension: 'Internal Capability Score (ICS)',
          whyItMatters: 'A low score heavily penalizes Build. Even the best teams cannot build effectively if they are already operating at 100% capacity on other critical initiatives.',
          example: 'The team is highly skilled but is completely locked into a major migration project for the next 12 months. Bandwidth is low.',
          minExplanation: 'Score 1 (Low): Zero available capacity; taking this on requires dropping other critical projects.',
          maxExplanation: 'Score 7 (High): Abundant available capacity; teams are ready and waiting to take on new work.'
        }
      },
      { 
        key: 'ic5', 
        label: 'Run/Operate Capability', 
        description: 'Ability to operate the solution in production.', 
        maxLabel: 'Mastered operations',
        details: {
          explanation: 'Measures the capability to monitor, scale, patch, secure, and provide 24/7 support for the system once it is live in production.',
          dimension: 'Internal Capability Score (ICS)',
          whyItMatters: 'A higher score makes Build or Partner sustainable. If you can build it but cannot run it securely, you are better off Buying a managed SaaS (Rent).',
          example: 'Building a custom Kafka cluster is useless if there is no internal Site Reliability Engineering (SRE) team to keep it running at 3 AM.',
          minExplanation: 'Score 1 (Low): No dedicated operations, monitoring, or on-call capabilities.',
          maxExplanation: 'Score 7 (High): Mature DevOps/SRE culture with proven 24/7 incident response and automated scaling.'
        }
      }
    ]
  },
  {
    id: 'pecs',
    title: 'Procurement & Externalization',
    subtitle: 'Evaluate your capability to buy and manage external vendors.',
    metrics: [
      { 
        key: 'pe1', 
        label: 'RFP Maturity', 
        description: 'Ability to specify requirements, consult, and benchmark the market.', 
        maxLabel: 'Better purchasing capability',
        details: {
          explanation: 'Evaluates how well the organization can articulate its needs, run a Request for Proposal (RFP), and objectively evaluate external vendors.',
          dimension: 'Procurement & Externalization Capability Score (PECS)',
          whyItMatters: 'Favors Buy, Rent, or Partner. If you cannot effectively benchmark the market, you risk buying the wrong tool or getting trapped in a bad deal.',
          example: 'A team that buys software based on a flashy demo without a formal requirements matrix has low RFP maturity.',
          minExplanation: 'Score 1 (Low): Ad-hoc purchasing based on relationships or superficial demos; no formal requirement gathering.',
          maxExplanation: 'Score 7 (High): Institutionalized, objective, and rigorous vendor evaluation and benchmarking processes.'
        }
      },
      { 
        key: 'pe2', 
        label: 'Contracting Capability', 
        description: 'Ability to structure robust contracts.', 
        maxLabel: 'Better contractual protection',
        details: {
          explanation: 'Assesses the legal and procurement team\'s ability to negotiate favorable terms, pricing, intellectual property rights, and liability clauses.',
          dimension: 'Procurement & Externalization Capability Score (PECS)',
          whyItMatters: 'Favors externalization. Weak contracting leads to severe lock-in, unexpected price hikes, and legal vulnerability.',
          example: 'Accepting a standard SaaS click-wrap agreement for a core banking system shows very poor contracting capability for enterprise needs.',
          minExplanation: 'Score 1 (Low): Always accepts vendor standard terms without review; no legal negotiation leverage.',
          maxExplanation: 'Score 7 (High): Strong legal team capable of enforcing custom enterprise terms and protective clauses.'
        }
      },
      { 
        key: 'pe3', 
        label: 'Vendor Governance', 
        description: 'Ability to manage and steer the vendor.', 
        maxLabel: 'Better governance',
        details: {
          explanation: 'Measures the organizational maturity in holding regular strategic reviews, managing the vendor relationship, and influencing the vendor roadmap.',
          dimension: 'Procurement & Externalization Capability Score (PECS)',
          whyItMatters: 'Favors externalization. Without governance, external relationships degrade, costs spiral, and alignment is lost over time.',
          example: 'Having a dedicated Vendor Management Office (VMO) that runs quarterly business reviews indicates high governance.',
          minExplanation: 'Score 1 (Low): Vendor is completely unmanaged post-signature; contact only happens when things break.',
          maxExplanation: 'Score 7 (High): Proactive, strategic vendor management with structured reviews and mutual KPIs.'
        }
      },
      { 
        key: 'pe4', 
        label: 'SLA Management', 
        description: 'Ability to manage service quality.', 
        maxLabel: 'External operational mastery',
        details: {
          explanation: 'The ability to quantitatively track vendor uptime, performance metrics, and enforce financial penalties for breached Service Level Agreements (SLAs).',
          dimension: 'Procurement & Externalization Capability Score (PECS)',
          whyItMatters: 'Favors Rent and Buy. If you cannot hold vendors accountable for their uptime, relying on them for critical operations is highly risky.',
          example: 'Automatically tracking API response times from a vendor and applying automated billing credits for breaches.',
          minExplanation: 'Score 1 (Low): No tracking of vendor performance; taking the vendor\'s word for their uptime.',
          maxExplanation: 'Score 7 (High): Rigorous, automated SLA tracking and enforcement with tied financial penalties.'
        }
      },
      { 
        key: 'pe5', 
        label: 'Integration Maturity', 
        description: 'Ability to cleanly integrate a purchased/rented solution.', 
        maxLabel: 'Better integration',
        details: {
          explanation: 'The architectural and engineering capability to connect external tools into the internal IT landscape securely and reliably via APIs or middleware.',
          dimension: 'Procurement & Externalization Capability Score (PECS)',
          whyItMatters: 'Favors Buy/Rent. An off-the-shelf product is useless if your organization cannot integrate it with existing legacy systems.',
          example: 'Having a mature enterprise service bus or API gateway that makes plugging in new SaaS tools trivial.',
          minExplanation: 'Score 1 (Low): Integrations are done via manual CSV exports or fragile point-to-point scripts.',
          maxExplanation: 'Score 7 (High): Mature API-first architecture making secure external integrations seamless.'
        }
      },
      { 
        key: 'pe6', 
        label: 'Exit Management Capability', 
        description: 'Ability to prepare and enforce a vendor exit strategy.', 
        maxLabel: 'Better reversibility',
        details: {
          explanation: 'The ability to plan, contractually mandate, and technically execute a departure from a vendor, ensuring data extraction and minimal business disruption.',
          dimension: 'Procurement & Externalization Capability Score (PECS)',
          whyItMatters: 'Reduces lock-in risk. High exit management makes Renting much less dangerous because the exit cost is controlled.',
          example: 'Contractually requiring a vendor to provide a full SQL dump of your data within 48 hours of termination notice in a standard format.',
          minExplanation: 'Score 1 (Low): No exit plan exists; migrating away from the vendor would cause catastrophic data loss.',
          maxExplanation: 'Score 7 (High): Reversibility is tested regularly and fully guaranteed contractually and technically.'
        }
      }
    ]
  },
  {
    id: 'tmas',
    title: 'Technology Maturity',
    subtitle: 'Assess the maturity of external markets, standards, and ecosystems.',
    metrics: [
      { 
        key: 'tm1', 
        label: 'Standards Maturity', 
        description: 'Existence of stable and widespread standards.', 
        maxLabel: 'More mature',
        details: {
          explanation: 'Evaluates whether the technology relies on open, widely accepted industry standards or proprietary, closed protocols.',
          dimension: 'Technology Maturity & Accessibility Score (TMAS)',
          whyItMatters: 'Higher score makes Buy/Rent more viable. Mature standards prevent lock-in and ensure interoperability.',
          example: 'SQL databases use highly mature standards. A brand new proprietary graph query language does not.',
          minExplanation: 'Score 1 (Low): Completely proprietary, fragmented, and unstable protocols.',
          maxExplanation: 'Score 7 (High): Globally accepted, standardized open protocols (e.g., REST, OAuth2).'
        }
      },
      { 
        key: 'tm2', 
        label: 'Tooling Maturity', 
        description: 'Quality and maturity of the tooling ecosystems.', 
        maxLabel: 'Better industrialization',
        details: {
          explanation: 'The availability of IDE support, CI/CD pipelines, testing frameworks, and deployment automation for this technology.',
          dimension: 'Technology Maturity & Accessibility Score (TMAS)',
          whyItMatters: 'Favors externalization or highly efficient Build. Poor tooling makes Building expensive and prone to failure.',
          example: 'The React.js ecosystem has immense tooling maturity. A niche, newly released programming language does not.',
          minExplanation: 'Score 1 (Low): No debugging tools, no test frameworks; everything must be built from scratch.',
          maxExplanation: 'Score 7 (High): Massive ecosystem of enterprise-grade development and deployment tools.'
        }
      },
      { 
        key: 'tm3', 
        label: 'Talent Availability', 
        description: 'Availability of skills on the market.', 
        maxLabel: 'Easier access',
        details: {
          explanation: 'How easy it is to hire developers, architects, or operators who already know this technology.',
          dimension: 'Technology Maturity & Accessibility Score (TMAS)',
          whyItMatters: 'Favors all options, particularly Build. If you cannot hire people to build or maintain it, you are forced to rely on niche external consultants.',
          example: 'Finding Python developers is easy (High). Finding COBOL or specialized Rust developers is much harder (Low).',
          minExplanation: 'Score 1 (Low): Extremely rare skills; heavily reliant on a few expensive specialists.',
          maxExplanation: 'Score 7 (High): Commoditized skills; thousands of qualified candidates available globally.'
        }
      },
      { 
        key: 'tm4', 
        label: 'Ecosystem Maturity', 
        description: 'Maturity of vendors, integrators, and communities.', 
        maxLabel: 'More stable ecosystem',
        details: {
          explanation: 'The presence of established enterprise vendors, system integrators, and active open-source communities backing the technology.',
          dimension: 'Technology Maturity & Accessibility Score (TMAS)',
          whyItMatters: 'Favors Buy/Rent/Partner. A mature ecosystem means you are not taking a massive risk on an unproven startup or abandoned open-source project.',
          example: 'The ERP market (SAP, Oracle) has a massive, mature ecosystem of integrators. A new AI startup has an immature ecosystem.',
          minExplanation: 'Score 1 (Low): Only supported by a single unproven startup or a tiny inactive community.',
          maxExplanation: 'Score 7 (High): Supported by tech giants, massive communities, and a global network of certified integrators.'
        }
      },
      { 
        key: 'tm5', 
        label: 'Technology Accessibility', 
        description: 'Real ease of access to the technology.', 
        maxLabel: 'High tech accessibility',
        details: {
          explanation: 'How easy it is to actually start using the technology without massive upfront hardware purchases, licenses, or gatekeeping.',
          dimension: 'Technology Maturity & Accessibility Score (TMAS)',
          whyItMatters: 'Higher score reduces exploratory build risk. If you can spin it up in the cloud in 5 minutes, prototyping is safe and cheap.',
          example: 'Cloud-based AI APIs are highly accessible. Proprietary quantum computing hardware is highly inaccessible.',
          minExplanation: 'Score 1 (Low): Requires massive capital expenditure, custom hardware, or exclusive vendor partnerships to even try.',
          maxExplanation: 'Score 7 (High): Available instantly via pay-as-you-go APIs or open-source downloads.'
        }
      }
    ]
  },
  {
    id: 'eas',
    title: 'Economic Attractiveness',
    subtitle: 'Evaluate the economic viability and TCO.',
    metrics: [
      { 
        key: 'ea1', 
        label: 'Initial Cost Attractiveness', 
        description: 'Attractiveness of the upfront initial cost.', 
        maxLabel: 'More attractive',
        details: {
          explanation: 'Evaluates the financial burden required to start the project (CapEx, initial licensing, setup fees, initial build cost).',
          dimension: 'Economic Attractiveness Score (EAS)',
          whyItMatters: 'Favors the most accessible short-term option. High initial costs can kill a project before it starts, often pushing companies toward Renting (SaaS).',
          example: 'SaaS has a very attractive (low) initial cost compared to building a custom on-premise data center.',
          minExplanation: 'Score 1 (Low): Massive upfront capital required to begin.',
          maxExplanation: 'Score 7 (High): Zero or negligible upfront costs.'
        }
      },
      { 
        key: 'ea2', 
        label: '3-Year TCO Attractiveness', 
        description: 'Total Cost of Ownership attractiveness over 3 years.', 
        maxLabel: 'Better economic profile',
        details: {
          explanation: 'The projected cumulative cost over 3 years, including licensing, cloud compute, maintenance, operations, and support.',
          dimension: 'Economic Attractiveness Score (EAS)',
          whyItMatters: 'Structuring variable. Often, Renting is cheap in year 1 but vastly more expensive by year 3 compared to Building.',
          example: 'A SaaS product charging per-user becomes prohibitively expensive as your workforce grows to 10,000 employees over 3 years.',
          minExplanation: 'Score 1 (Low): Horrendous TCO; the solution becomes financially unsustainable over time.',
          maxExplanation: 'Score 7 (High): Excellent TCO; costs scale perfectly with revenue and remain highly competitive.'
        }
      },
      { 
        key: 'ea3', 
        label: 'Cost of Evolution Attractiveness', 
        description: 'Expected cost of future evolutions.', 
        maxLabel: 'Scalable solution with controlled costs',
        details: {
          explanation: 'How much it will cost to add new features, expand capacity, or customize the solution in the future.',
          dimension: 'Economic Attractiveness Score (EAS)',
          whyItMatters: 'Essential for arbitrating Build vs Buy. Buying a rigid product might mean future customizations require expensive professional services.',
          example: 'Customizing a rigid legacy ERP requires millions in consultant fees (Low attractiveness). Expanding a custom microservice is relatively cheap (High attractiveness).',
          minExplanation: 'Score 1 (Low): Any change or custom feature request requires extortionate vendor fees.',
          maxExplanation: 'Score 7 (High): The architecture allows for cheap, rapid, and predictable future evolutions.'
        }
      },
      { 
        key: 'ea4', 
        label: 'Time-to-Value Attractiveness', 
        description: 'Speed at which value is captured.', 
        maxLabel: 'Faster ROI',
        details: {
          explanation: 'How quickly the business can start using the capability and generating revenue or savings from it.',
          dimension: 'Economic Attractiveness Score (EAS)',
          whyItMatters: 'Generally favors Buy/Rent. If the business needs a solution next month to seize a market opportunity, a 2-year Build is disqualified.',
          example: 'Deploying Salesforce takes months (Moderate), building a CRM takes years (Low), using a lightweight SaaS CRM takes days (High).',
          minExplanation: 'Score 1 (Low): Will take years before any business value is realized.',
          maxExplanation: 'Score 7 (High): Can generate tangible business value in days or weeks.'
        }
      }
    ]
  },
  {
    id: 'ccss',
    title: 'Control & Sovereignty',
    subtitle: 'Evaluate requirements for data, regulatory, and roadmap control.',
    metrics: [
      { 
        key: 'cc1', 
        label: 'Data Sensitivity', 
        description: 'Sensitivity of handled data.', 
        maxLabel: 'Increased need for control',
        details: {
          explanation: 'The level of confidentiality and criticality of the data the system will process (e.g., PII, PHI, trade secrets).',
          dimension: 'Control, Compliance & Sovereignty Score (CCSS)',
          whyItMatters: 'Favors Build or highly controlled Buy. Highly sensitive data often precludes using multi-tenant public SaaS (Rent) due to leakage risks.',
          example: 'Top-secret defense schematics require extreme control. Public marketing blog posts require very little control.',
          minExplanation: 'Score 1 (Low): Public or completely anonymized data; no risk if leaked.',
          maxExplanation: 'Score 7 (High): Extremely sensitive, classified, or highly regulated personal data.'
        }
      },
      { 
        key: 'cc2', 
        label: 'Regulatory Burden', 
        description: 'Level of regulatory constraints.', 
        maxLabel: 'Heavy constraint',
        details: {
          explanation: 'The volume and strictness of legal frameworks governing this capability (e.g., GDPR, HIPAA, PCI-DSS, local banking laws).',
          dimension: 'Control, Compliance & Sovereignty Score (CCSS)',
          whyItMatters: 'Reduces latitude for public Rent. High regulatory burden demands strict audit trails and data residency guarantees that many SaaS providers cannot offer.',
          example: 'A core banking ledger is subject to extreme regulatory audits and data residency laws.',
          minExplanation: 'Score 1 (Low): Unregulated environment with no compliance requirements.',
          maxExplanation: 'Score 7 (High): Highly regulated environment with massive legal penalties for non-compliance.'
        }
      },
      { 
        key: 'cc3', 
        label: 'Roadmap Control Need', 
        description: 'Need to control product evolutions.', 
        maxLabel: 'Need for control',
        details: {
          explanation: 'How important it is for your organization to dictate exactly what features are built next and when they are released.',
          dimension: 'Control, Compliance & Sovereignty Score (CCSS)',
          whyItMatters: 'Favors Build. If you Buy/Rent, you are at the mercy of the vendor\'s roadmap. If the feature is critical, you must control the roadmap.',
          example: 'If your entire strategy relies on launching a specific AI feature by Q3, relying on a vendor who "might" release it in Q4 is unacceptable.',
          minExplanation: 'Score 1 (Low): Happy to accept whatever features the vendor releases, whenever they release them.',
          maxExplanation: 'Score 7 (High): Absolute necessity to dictate the exact timing and nature of new features.'
        }
      },
      { 
        key: 'cc4', 
        label: 'Operational Control Need', 
        description: 'Need for operational control.', 
        maxLabel: 'More internalization',
        details: {
          explanation: 'The requirement to control the actual running infrastructure, deployment schedules, maintenance windows, and security patching.',
          dimension: 'Control, Compliance & Sovereignty Score (CCSS)',
          whyItMatters: 'Favors Build or self-hosted Buy. Multi-tenant SaaS forces you into the vendor\'s maintenance windows, which might conflict with your peak business hours.',
          example: 'A hospital emergency system cannot afford a vendor\'s forced Sunday night maintenance downtime.',
          minExplanation: 'Score 1 (Low): Completely fine with the vendor managing all operations and maintenance schedules.',
          maxExplanation: 'Score 7 (High): Require complete control over exactly where, how, and when the software runs.'
        }
      },
      { 
        key: 'cc5', 
        label: 'Sovereignty Requirement', 
        description: 'Need for technological/legal sovereignty.', 
        maxLabel: 'High requirement',
        details: {
          explanation: 'The need to ensure the technology is not subject to foreign extraterritorial laws (like the US CLOUD Act) and relies on sovereign infrastructure.',
          dimension: 'Control, Compliance & Sovereignty Score (CCSS)',
          whyItMatters: 'Unfavorable to foreign Rent/Buy. High sovereignty requirements force the use of local players or complete internal Build.',
          example: 'European government agencies often require data to be hosted by European companies immune to foreign subpoenas.',
          minExplanation: 'Score 1 (Low): No geographical or jurisdictional constraints.',
          maxExplanation: 'Score 7 (High): Absolute legal requirement for domestic data residency and technological independence.'
        }
      }
    ]
  },
  {
    id: 'res',
    title: 'Risk Exposure',
    subtitle: 'Identify specific risks with external dependencies or immaturity.',
    metrics: [
      { 
        key: 're1', 
        label: 'Vendor Fragility Risk', 
        description: 'Risk of vendor financial/operational fragility.', 
        maxLabel: 'Higher risk',
        details: {
          explanation: 'The likelihood that the external vendor might go bankrupt, pivot, or be acquired and shut down the product.',
          dimension: 'Risk Exposure Score (RES)',
          whyItMatters: 'Penalizes Buy/Rent. Relying on an early-stage startup for a critical system introduces massive existential risk to your business.',
          example: 'A 5-person startup offering a great API carries high fragility risk compared to an established giant like Microsoft.',
          minExplanation: 'Score 1 (Low): Established, highly profitable vendor with decades of stability.',
          maxExplanation: 'Score 7 (High): Seed-stage startup burning cash with high risk of bankruptcy.'
        }
      },
      { 
        key: 're2', 
        label: 'Geopolitical Risk', 
        description: 'Geopolitical/jurisdictional exposure.', 
        maxLabel: 'Higher risk',
        details: {
          explanation: 'The risk that international trade wars, sanctions, or diplomatic conflicts could cut off access to the technology.',
          dimension: 'Risk Exposure Score (RES)',
          whyItMatters: 'Penalizes externalization to foreign entities. High geopolitical tension can literally shut off access to critical rented software overnight.',
          example: 'Using software from a vendor located in a country facing imminent international tech sanctions.',
          minExplanation: 'Score 1 (Low): Technology and vendor are fully domestic and insulated from geopolitics.',
          maxExplanation: 'Score 7 (High): Vendor is located in a highly volatile or sanctioned region.'
        }
      },
      { 
        key: 're3', 
        label: 'Security Risk', 
        description: 'Inherent cyber/security risk.', 
        maxLabel: 'Higher risk',
        details: {
          explanation: 'The susceptibility of the specific technology or vendor to cyberattacks, breaches, or supply chain compromises.',
          dimension: 'Risk Exposure Score (RES)',
          whyItMatters: 'Penalizes the concerned option. If a vendor has a history of breaches, Renting from them is extremely dangerous.',
          example: 'A vendor that recently suffered a massive ransomware attack and data leak presents a high security risk.',
          minExplanation: 'Score 1 (Low): Impeccable security track record with military-grade certifications.',
          maxExplanation: 'Score 7 (High): Poor security posture, known vulnerabilities, or past severe breaches.'
        }
      },
      { 
        key: 're4', 
        label: 'Legal/Compliance Risk', 
        description: 'Legal and non-compliance risk.', 
        maxLabel: 'Higher risk',
        details: {
          explanation: 'The risk of lawsuits, fines, or IP infringement resulting from using the technology or vendor.',
          dimension: 'Risk Exposure Score (RES)',
          whyItMatters: 'Penalizes uncontrolled externalization. Using AI models trained on copyrighted data without indemnification carries high legal risk.',
          example: 'A vendor refusing to sign a Data Processing Agreement (DPA) introduces massive GDPR compliance risk.',
          minExplanation: 'Score 1 (Low): Bulletproof legal indemnification and full compliance certifications.',
          maxExplanation: 'Score 7 (High): Murky IP rights, refusal to sign compliance agreements, high risk of litigation.'
        }
      },
      { 
        key: 're5', 
        label: 'Dependency Risk', 
        description: 'Risk of excessive dependency.', 
        maxLabel: 'Higher risk',
        details: {
          explanation: 'The danger of becoming so intertwined with a single vendor\'s ecosystem that you lose all negotiating leverage.',
          dimension: 'Risk Exposure Score (RES)',
          whyItMatters: 'Penalizes Buy/Rent. Deep dependency leads to massive price hikes at renewal time because the vendor knows you cannot leave.',
          example: 'Building your entire application architecture on proprietary AWS services (like DynamoDB and Lambda) creates high dependency risk.',
          minExplanation: 'Score 1 (Low): Completely agnostic; can swap vendors out over the weekend.',
          maxExplanation: 'Score 7 (High): Complete vendor lock-in; exiting would require rewriting the entire system.'
        }
      },
      { 
        key: 're6', 
        label: 'Immaturity/Beta Risk', 
        description: 'Risk linked to technology novelty.', 
        maxLabel: 'Higher risk',
        details: {
          explanation: 'The risk that the technology is too new, contains hidden bugs, or will fundamentally change its architecture and break your systems.',
          dimension: 'Risk Exposure Score (RES)',
          whyItMatters: 'Penalizes immature options. Building on top of an alpha-stage open-source framework can lead to catastrophic rework.',
          example: 'Adopting a frontend framework released two weeks ago presents massive immaturity risk.',
          minExplanation: 'Score 1 (Low): Battle-tested technology running in production for decades.',
          maxExplanation: 'Score 7 (High): Bleeding-edge beta technology with no production track record.'
        }
      }
    ]
  },
  {
    id: 'frs',
    title: 'Flexibility & Reversibility',
    subtitle: 'Determine the required flexibility and ease of exit.',
    metrics: [
      { 
        key: 'fr1', 
        label: 'Ease of Exit', 
        description: 'Ease of exiting the solution.', 
        maxLabel: 'Better reversibility',
        details: {
          explanation: 'How technically and operationally feasible it is to abandon the solution and migrate to an alternative without business disruption.',
          dimension: 'Flexibility & Reversibility Score (FRS)',
          whyItMatters: 'Favors well-designed Rent/Partner. If exit is easy, the risk of externalization drops significantly.',
          example: 'A CRM that allows one-click export of all data to a standard CSV format has high ease of exit.',
          minExplanation: 'Score 1 (Low): Exiting is nearly impossible and guarantees massive data or operational loss.',
          maxExplanation: 'Score 7 (High): Trivial to exit; standardized data formats and open APIs ensure smooth migration.'
        }
      },
      { 
        key: 'fr2', 
        label: 'Portability', 
        description: 'Technical/Data/Process portability.', 
        maxLabel: 'More portable',
        details: {
          explanation: 'The ability to take the workload or data and run it in a completely different environment (e.g., moving from AWS to Azure, or Cloud to On-Prem).',
          dimension: 'Flexibility & Reversibility Score (FRS)',
          whyItMatters: 'Reduces lock-in. Highly portable solutions allow you to leverage market competition to drive down infrastructure costs.',
          example: 'A stateless application packaged in a standard Docker container is highly portable. A proprietary cloud lambda function is not.',
          minExplanation: 'Score 1 (Low): Hardcoded to a specific proprietary environment or hardware.',
          maxExplanation: 'Score 7 (High): Cloud-agnostic and environment-agnostic; runs anywhere.'
        }
      },
      { 
        key: 'fr3', 
        label: 'Modularity', 
        description: 'Degree of solution modularity.', 
        maxLabel: 'More flexible',
        details: {
          explanation: 'Whether the solution is built as a monolith (all-or-nothing) or as interchangeable modules (microservices, composable architecture).',
          dimension: 'Flexibility & Reversibility Score (FRS)',
          whyItMatters: 'Favors Compose, Partner, or modular Build. Modularity allows you to swap out failing components without replacing the whole system.',
          example: 'A headless e-commerce setup where the payment gateway can be swapped independently of the storefront is highly modular.',
          minExplanation: 'Score 1 (Low): Massive monolith; replacing one part requires replacing everything.',
          maxExplanation: 'Score 7 (High): Highly decoupled, composable architecture.'
        }
      },
      { 
        key: 'fr4', 
        label: 'Switching Cost Attractiveness', 
        description: 'Low cost of switching out.',
        minLabel: 'High switching cost', 
        maxLabel: 'Low switching cost',
        details: {
          explanation: 'The financial, temporal, and human effort cost required to switch from this solution to a competitor.',
          dimension: 'Flexibility & Reversibility Score (FRS)',
          whyItMatters: 'Favors reversible options. High switching costs (a low score here) give the vendor pricing power over you.',
          example: 'Switching a video conferencing tool (Zoom to Teams) has a low switching cost. Switching a core ERP has a massive switching cost.',
          minExplanation: 'Score 1 (High switching cost): Migration would cost millions and disrupt the business for years.',
          maxExplanation: 'Score 7 (Low switching cost): Migration costs are negligible and can be done over a weekend.'
        }
      },
      { 
        key: 'fr5', 
        label: 'Scalability Elasticity', 
        description: 'Elasticity capability.', 
        maxLabel: 'Better load flexibility',
        details: {
          explanation: 'The system\'s ability to automatically and instantly scale up to handle traffic spikes, and scale down to save costs.',
          dimension: 'Flexibility & Reversibility Score (FRS)',
          whyItMatters: 'Favors Rent (Cloud SaaS). True elasticity is incredibly difficult to Build and maintain on-premise.',
          example: 'Serverless databases that automatically scale from 0 to 100,000 queries per second have perfect elasticity.',
          minExplanation: 'Score 1 (Low): Fixed capacity; scaling requires physically racking new hardware.',
          maxExplanation: 'Score 7 (High): Infinite, instant, and automated elasticity.'
        }
      },
      { 
        key: 'fr6', 
        label: 'Update Velocity', 
        description: 'Ability to quickly benefit from updates.', 
        maxLabel: 'Rapid innovation',
        details: {
          explanation: 'How fast you can consume new features, security patches, and innovations applied to the underlying technology.',
          dimension: 'Flexibility & Reversibility Score (FRS)',
          whyItMatters: 'Favors Rent (SaaS). In a pure SaaS model, updates are instant and invisible. In Build or On-Prem Buy, updates require expensive manual upgrade projects.',
          example: 'SaaS users get a new AI feature overnight. On-premise users have to wait 12 months for the next major release upgrade.',
          minExplanation: 'Score 1 (Low): Updates require massive, risky, and slow manual migration projects.',
          maxExplanation: 'Score 7 (High): Updates are continuous, instant, and require zero effort.'
        }
      }
    ]
  },
  {
    id: 'ovs',
    title: 'Option Value',
    subtitle: 'Evaluate uncertainty and the value of pivoting.',
    metrics: [
      { 
        key: 'ov1', 
        label: 'Technology Uncertainty', 
        description: 'Uncertainty regarding tech evolution.', 
        maxLabel: 'More uncertainty',
        details: {
          explanation: 'How unclear the future of this specific technological domain is. Are there competing standards? Will AI make it obsolete next year?',
          dimension: 'Option Value Score (OVS)',
          whyItMatters: 'Increases flexibility value. If technology is highly uncertain, committing to a massive 3-year Build is foolish; Renting allows you to pivot when the market settles.',
          example: 'The generative AI landscape is highly uncertain; locking into a massive custom build today is risky.',
          minExplanation: 'Score 1 (Low): Technology is fully stabilized and will not change fundamentally for a decade.',
          maxExplanation: 'Score 7 (High): Extreme volatility; the landscape changes completely every 6 months.'
        }
      },
      { 
        key: 'ov2', 
        label: 'Demand Uncertainty', 
        description: 'Uncertainty regarding future volume/usage.', 
        maxLabel: 'More uncertainty',
        details: {
          explanation: 'How unsure you are about whether customers will actually use this feature, or how much traffic it will receive.',
          dimension: 'Option Value Score (OVS)',
          whyItMatters: 'Favors Rent. If demand is uncertain, it is better to Rent a pay-as-you-go SaaS to test the waters rather than Building expensive infrastructure for a product nobody uses.',
          example: 'Launching a brand new experimental product has high demand uncertainty.',
          minExplanation: 'Score 1 (Low): Demand is highly predictable, steady, and guaranteed.',
          maxExplanation: 'Score 7 (High): Completely unknown if this will have 0 users or 1 million users tomorrow.'
        }
      },
      { 
        key: 'ov3', 
        label: 'Innovation Velocity', 
        description: 'Market/Product evolution speed.', 
        maxLabel: 'Fast moving',
        details: {
          explanation: 'The pace at which competitors and the market are releasing new features and raising the baseline expectations in this domain.',
          dimension: 'Option Value Score (OVS)',
          whyItMatters: 'Favors Rent. If the market is moving at lightspeed, internal Build teams usually cannot keep up with dedicated SaaS companies whose only job is to innovate in that niche.',
          example: 'The CRM space innovates very fast. Building your own CRM means you will perpetually be 5 years behind Salesforce.',
          minExplanation: 'Score 1 (Low): Market is stagnant; the definition of a "good" product hasn\'t changed in years.',
          maxExplanation: 'Score 7 (High): Hyper-competitive market where features become obsolete rapidly.'
        }
      },
      { 
        key: 'ov4', 
        label: 'Exit/Change Value', 
        description: 'Strategic value of pivoting quickly.', 
        maxLabel: 'Strong option value',
        details: {
          explanation: 'The actual business value of preserving the option to change your mind, switch providers, or kill the project entirely without massive sunk costs.',
          dimension: 'Option Value Score (OVS)',
          whyItMatters: 'Favors Rent/Partner. High option value mathematically justifies paying a premium for SaaS flexibility over the rigid sunk costs of Building.',
          example: 'In a highly volatile startup environment, the ability to kill a failing product line with zero penalty has immense strategic value.',
          minExplanation: 'Score 1 (Low): We are 100% committed to this forever; pivoting is not an option.',
          maxExplanation: 'Score 7 (High): Agility is paramount; being able to change course instantly is a massive competitive advantage.'
        }
      }
    ]
  },
  {
    id: 'partner',
    title: 'Collaboration Fit',
    subtitle: 'Assess the potential for strong partnership and co-development.',
    metrics: [
      { 
        key: 'cf1', 
        label: 'Co-development Willingness', 
        description: 'Willingness for co-development.', 
        maxLabel: 'High willingness',
        details: {
          explanation: 'The appetite of both your organization and the external vendor to truly build something together, sharing risks and resources.',
          dimension: 'Collaboration Fit',
          whyItMatters: 'Crucial for the "Partner" strategy. If the vendor just wants to sell licenses and refuses to write custom code with you, a Partnership is impossible.',
          example: 'A boutique AI agency willing to place their engineers inside your teams to build a joint product shows high willingness.',
          minExplanation: 'Score 1 (Low): Pure transactional vendor relationship; no desire to collaborate beyond the contract.',
          maxExplanation: 'Score 7 (High): Deep eagerness to co-invest, share teams, and build a joint solution.'
        }
      },
      { 
        key: 'cf2', 
        label: 'Vendor Strategic Alignment', 
        description: 'Vendor strategic alignment.', 
        maxLabel: 'Highly aligned',
        details: {
          explanation: 'How well the vendor\'s long-term business goals, market vision, and culture align with your own.',
          dimension: 'Collaboration Fit',
          whyItMatters: 'A high score makes Partnership viable. If a vendor views your industry as a side-hustle while you view it as core, the partnership will eventually fail.',
          example: 'Partnering with a fintech startup that shares your exact vision for open banking creates strong alignment.',
          minExplanation: 'Score 1 (Low): Conflicting long-term goals or completely misaligned corporate cultures.',
          maxExplanation: 'Score 7 (High): Perfect synergy in vision, target markets, and cultural values.'
        }
      },
      { 
        key: 'cf3', 
        label: 'Shared Governance', 
        description: 'Shared governance potential.', 
        maxLabel: 'High potential',
        details: {
          explanation: 'The ability to establish joint steering committees, shared backlogs, and equitable decision-making processes over the product roadmap.',
          dimension: 'Collaboration Fit',
          whyItMatters: 'Without shared governance, a "Partnership" quickly devolves into a standard, frustrating vendor-client relationship where you have no real say.',
          example: 'A joint venture where both companies have equal voting rights on the product roadmap indicates high shared governance.',
          minExplanation: 'Score 1 (Low): Vendor retains 100% control over the roadmap; your input is treated as a mere suggestion.',
          maxExplanation: 'Score 7 (High): True joint steering committee with equal power over engineering priorities.'
        }
      },
      { 
        key: 'cf4', 
        label: 'IP Sharing Acceptability', 
        description: 'Acceptable intellectual property sharing.', 
        maxLabel: 'Highly acceptable',
        details: {
          explanation: 'The legal and strategic willingness of both parties to share, co-own, or license the resulting Intellectual Property (IP) created during the partnership.',
          dimension: 'Collaboration Fit',
          whyItMatters: 'Partnerships often die in legal over IP rights. If neither side is willing to share the IP, co-development is impossible.',
          example: 'Agreeing that the vendor owns the core platform IP while your company owns the specific industry-vertical models is a viable IP sharing agreement.',
          minExplanation: 'Score 1 (Low): Absolute refusal to share any IP; must own 100% of everything.',
          maxExplanation: 'Score 7 (High): Comfortable with joint IP ownership or flexible licensing models for mutual benefit.'
        }
      }
    ]
  }
];
