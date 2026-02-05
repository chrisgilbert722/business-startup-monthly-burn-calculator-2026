import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import AdContainer from './components/AdContainer';
import Footer from './components/Footer';
import { calculateBurn, BurnInput } from './logic/burnCalculations';

export default function App() {
    const [inputs, setInputs] = useState<BurnInput>({ monthlyPayroll: 25000, fixedExpenses: 8000, variableExpenses: 5000, marketingSpend: 3000, contingencyPct: 10 });
    const result = calculateBurn(inputs);
    return (
        <div className="container">
            <Header /><AdContainer slot="top-banner" format="horizontal" /><ResultsPanel result={result} /><InputCard inputs={inputs} setInputs={setInputs} /><BreakdownTable result={result} /><AdContainer slot="mid-content" format="rectangle" /><SEOText /><Footer /><AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
