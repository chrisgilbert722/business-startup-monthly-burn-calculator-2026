export interface BurnInput {
  monthlyPayroll: number;
  fixedExpenses: number;
  variableExpenses: number;
  marketingSpend: number;
  contingencyPct: number;
}

export interface BurnResult {
  totalBurnLow: number;
  totalBurnHigh: number;
  runwayMonthsLow: number;
  runwayMonthsHigh: number;
  annualBurnLow: number;
  annualBurnHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

export function calculateBurn(input: BurnInput): BurnResult {
  const payrollLow = input.monthlyPayroll * 0.95;
  const payrollHigh = input.monthlyPayroll * 1.05;
  const fixedLow = input.fixedExpenses * 0.97;
  const fixedHigh = input.fixedExpenses * 1.03;
  const variableLow = input.variableExpenses * 0.85;
  const variableHigh = input.variableExpenses * 1.15;
  const marketingLow = input.marketingSpend * 0.90;
  const marketingHigh = input.marketingSpend * 1.10;

  const subtotalLow = payrollLow + fixedLow + variableLow + marketingLow;
  const subtotalHigh = payrollHigh + fixedHigh + variableHigh + marketingHigh;

  const contingencyMultLow = 1 + (input.contingencyPct / 100) * 0.8;
  const contingencyMultHigh = 1 + (input.contingencyPct / 100) * 1.2;

  const totalBurnLow = subtotalLow * contingencyMultLow;
  const totalBurnHigh = subtotalHigh * contingencyMultHigh;

  const seedCash = 500000;
  const runwayMonthsHigh = totalBurnLow > 0 ? seedCash / totalBurnLow : 0;
  const runwayMonthsLow = totalBurnHigh > 0 ? seedCash / totalBurnHigh : 0;

  const annualBurnLow = totalBurnLow * 12;
  const annualBurnHigh = totalBurnHigh * 12;

  const breakdown: BurnResult['breakdown'] = [
    { label: 'Payroll', valueLow: fmt(payrollLow), valueHigh: fmt(payrollHigh) },
    { label: 'Fixed Operating Expenses', valueLow: fmt(fixedLow), valueHigh: fmt(fixedHigh) },
    { label: 'Variable Expenses', valueLow: fmt(variableLow), valueHigh: fmt(variableHigh) },
    { label: 'Marketing Spend', valueLow: fmt(marketingLow), valueHigh: fmt(marketingHigh) },
    { label: 'Subtotal (before contingency)', valueLow: fmt(subtotalLow), valueHigh: fmt(subtotalHigh) },
    { label: `Contingency Buffer (${input.contingencyPct}%)`, valueLow: fmt(subtotalLow * (contingencyMultLow - 1)), valueHigh: fmt(subtotalHigh * (contingencyMultHigh - 1)) },
    { label: 'Total Monthly Burn', valueLow: fmt(totalBurnLow), valueHigh: fmt(totalBurnHigh) },
  ];

  return { totalBurnLow, totalBurnHigh, runwayMonthsLow, runwayMonthsHigh, annualBurnLow, annualBurnHigh, breakdown };
}

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
