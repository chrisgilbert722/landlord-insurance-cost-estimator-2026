import { InsuranceResult } from '../logic/insuranceCalculations';

interface BreakdownTableProps {
    result: InsuranceResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Annual Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Coverage</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Dwelling Coverage</td>
                        <td>{formatCurrency(result.dwellingLow)}</td>
                        <td>{formatCurrency(result.dwellingHigh)}</td>
                    </tr>
                    {(result.liabilityLow > 0 || result.liabilityHigh > 0) && (
                        <tr>
                            <td>Liability Coverage</td>
                            <td>{formatCurrency(result.liabilityLow)}</td>
                            <td>{formatCurrency(result.liabilityHigh)}</td>
                        </tr>
                    )}
                    {(result.ridersLow > 0 || result.ridersHigh > 0) && (
                        <tr>
                            <td>Optional Riders</td>
                            <td>{formatCurrency(result.ridersLow)}</td>
                            <td>{formatCurrency(result.ridersHigh)}</td>
                        </tr>
                    )}
                    {result.deductibleAdjustment !== 0 && (
                        <tr>
                            <td>Deductible Adjustment</td>
                            <td colSpan={2} style={{ textAlign: 'center' }}>
                                {result.deductibleAdjustment > 0 ? '+' : ''}{result.deductibleAdjustment}%
                            </td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Annual Premium</td>
                        <td>{formatCurrency(result.annualLow)}</td>
                        <td>{formatCurrency(result.annualHigh)}</td>
                    </tr>
                    <tr style={{ fontWeight: 600 }}>
                        <td>Monthly Cost</td>
                        <td>{formatCurrency(result.monthlyLow)}</td>
                        <td>{formatCurrency(result.monthlyHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
