export interface InputVariables {
  // SVS (Strategic Value Score)
  sv1: number; sv2: number; sv3: number; sv4: number;
  // ICS (Internal Capability Score)
  ic1: number; ic2: number; ic3: number; ic4: number; ic5: number;
  // PECS (Procurement & Externalization Capability Score)
  pe1: number; pe2: number; pe3: number; pe4: number; pe5: number; pe6: number;
  // TMAS (Technology Maturity & Accessibility Score)
  tm1: number; tm2: number; tm3: number; tm4: number; tm5: number;
  // EAS (Economic Attractiveness Score)
  ea1: number; ea2: number; ea3: number; ea4: number;
  // CCSS (Control, Compliance & Sovereignty Score)
  cc1: number; cc2: number; cc3: number; cc4: number; cc5: number;
  // RES (Risk Exposure Score)
  re1: number; re2: number; re3: number; re4: number; re5: number; re6: number;
  // FRS (Flexibility & Reversibility Score)
  fr1: number; fr2: number; fr3: number; fr4: number; fr5: number; fr6: number;
  // OVS (Option Value Score)
  ov1: number; ov2: number; ov3: number; ov4: number;
  // Partner (Collaboration Fit)
  cf1: number; cf2: number; cf3: number; cf4: number;

  // Context Variables
  cx1: 'Commodity' | 'Differentiating' | 'Core' | 'Disruptive';
  cx2: 'Disposable' | 'Transitional' | 'Enduring';
  cx3: number; // 0-100 Time Criticality
  cx4: boolean; // Mandatory Sovereignty
  cx5: number; // 0-100 Reuse Availability
  cx6: number; // 0-100 Brand Leverage Potential
  cx7: number; // Review interval (Months)
  cx8: number; // 0-100 Trigger Exposure
}

export const defaultInputs: InputVariables = {
  sv1: 4, sv2: 4, sv3: 4, sv4: 4,
  ic1: 4, ic2: 4, ic3: 4, ic4: 4, ic5: 4,
  pe1: 4, pe2: 4, pe3: 4, pe4: 4, pe5: 4, pe6: 4,
  tm1: 4, tm2: 4, tm3: 4, tm4: 4, tm5: 4,
  ea1: 4, ea2: 4, ea3: 4, ea4: 4,
  cc1: 4, cc2: 4, cc3: 4, cc4: 4, cc5: 4,
  re1: 4, re2: 4, re3: 4, re4: 4, re5: 4, re6: 4,
  fr1: 4, fr2: 4, fr3: 4, fr4: 4, fr5: 4, fr6: 4,
  ov1: 4, ov2: 4, ov3: 4, ov4: 4,
  cf1: 4, cf2: 4, cf3: 4, cf4: 4,
  
  cx1: 'Core', cx2: 'Enduring', cx3: 50, cx4: false, cx5: 50, cx6: 50, cx7: 12, cx8: 50
};

export const normalize = (x: number) => ((x - 1) / 6) * 100;

export interface DecisionResult {
  scores: {
    svs: number;
    ics: number;
    pecs: number;
    tmas: number;
    eas: number;
    ccss: number;
    res: number;
    frs: number;
    ovs: number;
    cf: number;
  };
  utilities: {
    build: number;
    buy: number;
    rent: number;
    partner: number;
  };
  eliminations: {
    build: boolean;
    buy: boolean;
    rent: boolean;
    partner: boolean;
    reasons: string[];
  };
  confidence: number;
  primaryRecommendation: string;
  secondaryRecommendation: string;
  primaryDrivers: { name: string; contribution: number }[];
}

export function computeDecision(inputs: InputVariables): DecisionResult {
  // 1. Calculate Sub-scores
  const svs = (normalize(inputs.sv1) + normalize(inputs.sv2) + normalize(inputs.sv3) + normalize(inputs.sv4)) / 4;
  const ics = (normalize(inputs.ic1) + normalize(inputs.ic2) + normalize(inputs.ic3) + normalize(inputs.ic4) + normalize(inputs.ic5)) / 5;
  const pecs = (normalize(inputs.pe1) + normalize(inputs.pe2) + normalize(inputs.pe3) + normalize(inputs.pe4) + normalize(inputs.pe5) + normalize(inputs.pe6)) / 6;
  const tmas = (normalize(inputs.tm1) + normalize(inputs.tm2) + normalize(inputs.tm3) + normalize(inputs.tm4) + normalize(inputs.tm5)) / 5;
  const eas = (normalize(inputs.ea1) + normalize(inputs.ea2) + normalize(inputs.ea3) + normalize(inputs.ea4)) / 4;
  const ccss = (normalize(inputs.cc1) + normalize(inputs.cc2) + normalize(inputs.cc3) + normalize(inputs.cc4) + normalize(inputs.cc5)) / 5;
  const res = (normalize(inputs.re1) + normalize(inputs.re2) + normalize(inputs.re3) + normalize(inputs.re4) + normalize(inputs.re5) + normalize(inputs.re6)) / 6;
  const frs = (normalize(inputs.fr1) + normalize(inputs.fr2) + normalize(inputs.fr3) + normalize(inputs.fr4) + normalize(inputs.fr5) + normalize(inputs.fr6)) / 6;
  const ovs = (normalize(inputs.ov1) + normalize(inputs.ov2) + normalize(inputs.ov3) + normalize(inputs.ov4)) / 4;
  const cf = (normalize(inputs.cf1) + normalize(inputs.cf2) + normalize(inputs.cf3) + normalize(inputs.cf4)) / 4;

  // 2. Compute Utility Scores
  let u_build = 0.24 * svs + 0.22 * ics + 0.16 * ccss + 0.10 * tmas + 0.08 * frs + 0.10 * (100 - pecs) + 0.10 * (100 - eas);
  let u_buy = 0.18 * (100 - svs) + 0.18 * pecs + 0.15 * tmas + 0.20 * eas + 0.10 * (100 - ccss) + 0.10 * (100 - res) + 0.09 * frs;
  let u_rent = 0.14 * pecs + 0.14 * tmas + 0.16 * eas + 0.18 * frs + 0.18 * ovs + 0.10 * (100 - ccss) + 0.10 * (100 - res);
  let u_partner = 0.20 * svs + 0.10 * ics + 0.18 * pecs + 0.12 * tmas + 0.10 * eas + 0.12 * frs + 0.18 * cf;

  // 3. Apply Elimination Rules
  let eliminateBuild = false;
  let eliminateBuy = false;
  let eliminateRent = false;
  const eliminatePartner = false;
  const reasons: string[] = [];

  // Rule 1
  if (inputs.cx4 && ccss > 85) {
    eliminateRent = true;
    reasons.push("Rent disqualified: Mandatory sovereignty required and Control (CCSS) requirement is very high (> 85).");
  }

  // Rule 2
  if (ics < 30 && inputs.cx3 > 80) {
    eliminateBuild = true;
    reasons.push("Build disqualified: Low internal capabilities (< 30) combined with high time criticality (> 80).");
  }

  // Rule 3 (Simulated as general rule on RES)
  if (res > 80) {
    eliminateBuy = true;
    eliminateRent = true;
    reasons.push("Buy/Rent disqualified: Excessive risk exposure (> 80).");
  }

  // Rule 4
  if (inputs.cx2 === 'Disposable' && svs < 40) {
    u_build -= 20; // Discouraged
    reasons.push("Build discouraged: Lifecycle is disposable and Strategic Value is low (< 40). Penalty applied.");
  }

  // Rule 5
  if (inputs.cx5 > 70) {
    reasons.push("Info: High reuse availability (> 70). Reuse is strongly recommended as the first studied option.");
  }

  // Set disqualified utilities to zero
  if (eliminateBuild) u_build = 0;
  if (eliminateBuy) u_buy = 0;
  if (eliminateRent) u_rent = 0;
  if (eliminatePartner) u_partner = 0;

  // 4. Determine Recommendations
  const alternatives = [
    { name: 'Build', score: u_build },
    { name: 'Buy', score: u_buy },
    { name: 'Rent', score: u_rent },
    { name: 'Partner', score: u_partner }
  ].sort((a, b) => b.score - a.score);

  const primaryRecommendation = alternatives[0].name;
  const secondaryRecommendation = alternatives[1].name;
  
  // Scale the raw difference by a factor of 10 to make it a readable percentage-like score (0-100)
  // Since utility differences are usually very small (1-5 points), this amplifies it for better UX.
  const rawDifference = alternatives[0].score - alternatives[1].score;
  const confidence = Math.min(100, Math.max(0, rawDifference * 10));

  const getDrivers = (recommendation: string) => {
    switch (recommendation) {
      case 'Build':
        return [
          { name: 'Strategic Value (SVS)', contribution: 0.24 * svs },
          { name: 'Internal Capability (ICS)', contribution: 0.22 * ics },
          { name: 'Control & Sovereignty (CCSS)', contribution: 0.16 * ccss },
          { name: 'Technology Maturity (TMAS)', contribution: 0.10 * tmas },
          { name: 'Low Procurement Need (100-PECS)', contribution: 0.10 * (100 - pecs) },
          { name: 'Low Econ Appeal (100-EAS)', contribution: 0.10 * (100 - eas) },
          { name: 'Flexibility (FRS)', contribution: 0.08 * frs }
        ];
      case 'Buy':
        return [
          { name: 'Economic Appeal (EAS)', contribution: 0.20 * eas },
          { name: 'Procurement Capability (PECS)', contribution: 0.18 * pecs },
          { name: 'Low Strategic Value (100-SVS)', contribution: 0.18 * (100 - svs) },
          { name: 'Technology Maturity (TMAS)', contribution: 0.15 * tmas },
          { name: 'Low Control Need (100-CCSS)', contribution: 0.10 * (100 - ccss) },
          { name: 'Low Risk Exposure (100-RES)', contribution: 0.10 * (100 - res) },
          { name: 'Flexibility (FRS)', contribution: 0.09 * frs }
        ];
      case 'Rent':
        return [
          { name: 'Option Value (OVS)', contribution: 0.18 * ovs },
          { name: 'Flexibility (FRS)', contribution: 0.18 * frs },
          { name: 'Economic Appeal (EAS)', contribution: 0.16 * eas },
          { name: 'Procurement Capability (PECS)', contribution: 0.14 * pecs },
          { name: 'Technology Maturity (TMAS)', contribution: 0.14 * tmas },
          { name: 'Low Control Need (100-CCSS)', contribution: 0.10 * (100 - ccss) },
          { name: 'Low Risk Exposure (100-RES)', contribution: 0.10 * (100 - res) }
        ];
      case 'Partner':
        return [
          { name: 'Strategic Value (SVS)', contribution: 0.20 * svs },
          { name: 'Procurement Capability (PECS)', contribution: 0.18 * pecs },
          { name: 'Collaboration Fit (CF)', contribution: 0.18 * cf },
          { name: 'Technology Maturity (TMAS)', contribution: 0.12 * tmas },
          { name: 'Flexibility (FRS)', contribution: 0.12 * frs },
          { name: 'Internal Capability (ICS)', contribution: 0.10 * ics },
          { name: 'Economic Appeal (EAS)', contribution: 0.10 * eas }
        ];
      default:
        return [];
    }
  };

  const primaryDrivers = getDrivers(primaryRecommendation)
    .sort((a, b) => b.contribution - a.contribution)
    .slice(0, 3); // Get top 3 drivers

  return {
    scores: { svs, ics, pecs, tmas, eas, ccss, res, frs, ovs, cf },
    utilities: { build: u_build, buy: u_buy, rent: u_rent, partner: u_partner },
    eliminations: { build: eliminateBuild, buy: eliminateBuy, rent: eliminateRent, partner: eliminatePartner, reasons },
    confidence,
    primaryRecommendation,
    secondaryRecommendation,
    primaryDrivers
  };
}
