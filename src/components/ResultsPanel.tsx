import { BurnResult } from '../logic/burnCalculations';
interface ResultsPanelProps { result: BurnResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Monthly Burn Rate</h2>
            <div className="hero-number">{fmt(result.totalBurnLow)} – {fmt(result.totalBurnHigh)}</div>
            <div className="hero-label">Monthly burn rate estimate</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{result.runwayMonthsLow.toFixed(1)} – {result.runwayMonthsHigh.toFixed(1)}</div><div className="stat-label">Runway (mo. per $500K)</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.annualBurnLow)}</div><div className="stat-label">Annual Burn (Low)</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.annualBurnHigh)}</div><div className="stat-label">Annual Burn (High)</div></div>
            </div>
        </div>
    );
}
