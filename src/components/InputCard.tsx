import { InsuranceInput } from '../logic/insuranceCalculations';

interface InputCardProps {
    values: InsuranceInput;
    onChange: (values: InsuranceInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    const update = (field: keyof InsuranceInput, value: string | number | boolean) => {
        onChange({ ...values, [field]: value });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="propertyType">Property Type</label>
                <select
                    id="propertyType"
                    value={values.propertyType}
                    onChange={(e) => update('propertyType', e.target.value)}
                >
                    <option value="single">Single-Family Rental</option>
                    <option value="smallMulti">Small Multifamily (2–4 units)</option>
                    <option value="largeMulti">Large Multifamily (5+ units)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="propertyValue">Property Value ($)</label>
                <input
                    id="propertyValue"
                    type="number"
                    min="50000"
                    max="5000000"
                    step="10000"
                    value={values.propertyValue}
                    onChange={(e) => update('propertyValue', Number(e.target.value))}
                />
            </div>

            <div className="form-group">
                <label htmlFor="monthlyRent">Monthly Rent ($)</label>
                <input
                    id="monthlyRent"
                    type="number"
                    min="500"
                    max="20000"
                    step="100"
                    value={values.monthlyRent}
                    onChange={(e) => update('monthlyRent', Number(e.target.value))}
                />
            </div>

            <div className="form-group">
                <label htmlFor="location">Location Risk Level</label>
                <select
                    id="location"
                    value={values.location}
                    onChange={(e) => update('location', e.target.value)}
                >
                    <option value="low">Low-Risk Area</option>
                    <option value="average">Average Risk</option>
                    <option value="high">High-Risk / Disaster-Prone</option>
                </select>
            </div>

            <div className="form-group">
                <label>Coverage Options</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 'normal', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={values.liability}
                            onChange={(e) => update('liability', e.target.checked)}
                            style={{ width: 'auto' }}
                        />
                        Liability Coverage (+$150–400/yr)
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 'normal', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={values.lossOfRent}
                            onChange={(e) => update('lossOfRent', e.target.checked)}
                            style={{ width: 'auto' }}
                        />
                        Loss of Rental Income (+$100–300/yr)
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 'normal', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={values.vandalism}
                            onChange={(e) => update('vandalism', e.target.checked)}
                            style={{ width: 'auto' }}
                        />
                        Vandalism / Tenant Damage (+$75–200/yr)
                    </label>
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="deductible">Deductible Level</label>
                <select
                    id="deductible"
                    value={values.deductible}
                    onChange={(e) => update('deductible', e.target.value)}
                >
                    <option value="low">Low Deductible ($500) – Higher Premium</option>
                    <option value="medium">Medium Deductible ($1,000) – Standard</option>
                    <option value="high">High Deductible ($2,500) – Lower Premium</option>
                </select>
            </div>
        </div>
    );
}
