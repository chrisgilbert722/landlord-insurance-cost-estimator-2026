import { InsuranceResult } from '../logic/insuranceCalculations';

interface ResultsPanelProps {
    result: InsuranceResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card" style={{ background: 'var(--color-accent)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Monthly Insurance Cost
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                    {formatCurrency(result.monthlyLow)} – {formatCurrency(result.monthlyHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                    Annual: {formatCurrency(result.annualLow)}–{formatCurrency(result.annualHigh)} • Dwelling: {formatCurrency(result.dwellingLow)}–{formatCurrency(result.dwellingHigh)}/yr
                </p>
            </div>
        </div>
    );
}
