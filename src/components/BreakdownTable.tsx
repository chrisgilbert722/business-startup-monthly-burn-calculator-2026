import { BurnResult } from '../logic/burnCalculations';
interface BreakdownTableProps { result: BurnResult; }
export default function BreakdownTable({ result }: BreakdownTableProps) {
    return (
        <div className="card">
            <h3 style={{ margin: '0 0 1rem' }}>Expense Category Breakdown</h3>
            <table><thead><tr><th>Category</th><th>Low</th><th>High</th></tr></thead>
                <tbody>{result.breakdown.map((row, i) => (<tr key={i}><td>{row.label}</td><td>{row.valueLow}</td><td>{row.valueHigh}</td></tr>))}</tbody>
            </table>
        </div>
    );
}
