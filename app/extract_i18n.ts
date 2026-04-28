import fs from 'fs';
import path from 'path';
import { steps } from './src/data/wizardSteps';
import { DIMENSION_DETAILS } from './src/components/DecisionDiagram';

interface StepObj {
  title: string;
  subtitle: string;
  metrics: Record<string, {
    label: string;
    description: string;
    minLabel: string;
    maxLabel: string;
    explanation: string;
    dimension: string;
    whyItMatters: string;
    example: string;
    minExplanation?: string;
    maxExplanation?: string;
  }>;
}

const en = {
  home: {
    badge: "Decision Intelligence Platform",
    title: "Strategic Tech Investment Engine",
    subtitle: "Evaluate your technology capabilities across 40+ strategic metrics to arrive at a data-driven <1>Build vs Buy vs Rent vs Partner</1> decision with institutional guardrails.",
    startBtn: "Start New Evaluation",
    architecture: "Decision Architecture",
    history: "Decision History",
    noProjects: "No active projects",
    noProjectsDesc: "Your evaluation history will appear here. Start a new evaluation to generate comprehensive project recommendations.",
    table: {
      projectName: "Project Name",
      date: "Evaluation Date",
      recommendation: "Recommendation",
      confidence: "Confidence Score",
      manage: "Manage"
    }
  },
  wizard: {
    stepOf: "Step {{current}} of {{total}}",
    start: "Start Evaluation",
    back: "Back",
    next: "Next",
    complete: "Complete Evaluation",
    context: {
      title: "Project Context",
      subtitle: "Please provide a name and brief context for this evaluation.",
      nameLabel: "Project Name",
      namePlaceholder: "e.g., Core Banking Replacement",
      descLabel: "Strategic Context",
      descPlaceholder: "Why are we evaluating this? What is the primary goal?",
      cancel: "Cancel"
    }
  },
  results: {
    title: "Decision Matrix Result",
    confidence: "Overall Confidence",
    recommendation: "Strategic Recommendation",
    analysisDetails: "Analysis details for {{projectName}}",
    whyTitle: "Why this recommendation?",
    scoreBreakdown: "Score Breakdown",
    riskProfile: "Risk & Complexity Profile",
    warnings: "Warning: Buy constraints exceeded",
    dimensions: {
      "Strategic Value": "Strategic Value",
      "Internal Capability": "Internal Capability",
      "Process Excellence": "Process Excellence",
      "Time to Market": "Time to Market",
      "Ecosystem Alignment": "Ecosystem Alignment",
      "Cost & Complexity": "Cost & Complexity",
      "Regulatory & ESG": "Regulatory & ESG",
      "Future Readiness": "Future Readiness",
      "Operational Viability": "Operational Viability",
      "Partner Dynamics": "Partner Dynamics"
    }
  },
  components: {
    metricSlider: {
      showDetails: "Show Details",
      hideDetails: "Hide Details",
      whyItMatters: "Why it matters",
      example: "Example",
      dimension: "Dimension"
    }
  },
  diagram: {} as Record<string, {
    title: string;
    definition: string;
    whyItMatters: string;
    example: string;
  }>,
  steps: {} as Record<string, StepObj>
};

// Map DIMENSION_DETAILS
type DimensionDetail = (typeof DIMENSION_DETAILS)[keyof typeof DIMENSION_DETAILS];
for (const [key, value] of Object.entries(DIMENSION_DETAILS) as [string, DimensionDetail][]) {
  en.diagram[key] = {
    title: value.title,
    definition: value.definition,
    whyItMatters: value.whyItMatters,
    example: value.example
  };
}

// Map wizardSteps
for (const step of steps) {
  const stepObj: StepObj = {
    title: step.title,
    subtitle: step.subtitle,
    metrics: {}
  };
  
  for (const metric of step.metrics) {
    stepObj.metrics[metric.key] = {
      label: metric.label,
      description: metric.description,
      minLabel: metric.minLabel || "Low",
      maxLabel: metric.maxLabel || "High",
      explanation: metric.details.explanation,
      dimension: metric.details.dimension,
      whyItMatters: metric.details.whyItMatters,
      example: metric.details.example,
      minExplanation: metric.details.minExplanation,
      maxExplanation: metric.details.maxExplanation
    };
  }
  
  en.steps[step.id] = stepObj;
}

const localesDir = path.join(process.cwd(), 'src', 'locales');
if (!fs.existsSync(localesDir)) {
  fs.mkdirSync(localesDir, { recursive: true });
}

fs.writeFileSync(
  path.join(localesDir, 'en.json'),
  JSON.stringify(en, null, 2),
  'utf-8'
);

console.log('Successfully generated src/locales/en.json');
