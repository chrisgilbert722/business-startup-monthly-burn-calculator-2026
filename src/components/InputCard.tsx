import { BurnInput } from '../logic/burnCalculations';

interface InputCardProps { inputs: BurnInput; setInputs: React.Dispatch<React.SetStateAction<BurnInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Monthly Payroll ($)</label><input type="number" min="0" step="1000" value={inputs.monthlyPayroll} onChange={e => setInputs(prev => ({ ...prev, monthlyPayroll: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Fixed Operating Expenses ($)</label><input type="number" min="0" step="500" value={inputs.fixedExpenses} onChange={e => setInputs(prev => ({ ...prev, fixedExpenses: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Variable Expenses ($)</label><input type="number" min="0" step="500" value={inputs.variableExpenses} onChange={e => setInputs(prev => ({ ...prev, variableExpenses: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Marketing Spend ($)</label><input type="number" min="0" step="500" value={inputs.marketingSpend} onChange={e => setInputs(prev => ({ ...prev, marketingSpend: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Contingency Buffer</label>
                    <select value={inputs.contingencyPct} onChange={e => setInputs(prev => ({ ...prev, contingencyPct: Number(e.target.value) }))}>
                        <option value="5">5%</option>
                        <option value="10">10%</option>
                        <option value="15">15%</option>
                        <option value="20">20%</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
