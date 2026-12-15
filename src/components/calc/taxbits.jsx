// Shared inputs for the tax and payroll calculators.
import { Seg, SelectField, Field, Fields, n } from './ui.jsx';

export const PERIOD_OPTS = [['Year', 'year'], ['Month', 'month'], ['Week', 'week']];
export const LOAN_OPTS = [['None', ''], ['Plan 1', 'plan1'], ['Plan 2', 'plan2'], ['Plan 4 (Scotland)', 'plan4'], ['Plan 5', 'plan5']];
export const NI_OPTS = [['A – standard', 'A'], ['M – under 21', 'M'], ['H – apprentice under 25', 'H'], ['C – over State Pension age', 'C'], ['B – married women’s reduced rate', 'B']];

export function RegionSeg({ value, onChange }) {
  return <Seg label="Where do they live?" options={[['England, Wales or NI', 'ruk', 'England, Wales or Northern Ireland'], ['Scotland', 'scot']]} value={value} onChange={onChange} />;
}

/** Advanced tax options: tax code, NI category, student loan, postgraduate loan. */
export function TaxOptions({ s, set, loans = true }) {
  return (
    <>
      <Fields>
        <Field label="Tax code" sub="Leave blank for 1257L" mode="text" value={s.code} onInput={(v) => set({ code: v.toUpperCase() })} placeholder="1257L" width="90px" />
        <SelectField label="NI category" value={s.cat} onChange={(v) => set({ cat: v })} options={NI_OPTS} />
      </Fields>
      {loans && (
        <Fields>
          <SelectField label="Student loan" value={s.plan} onChange={(v) => set({ plan: v })} options={LOAN_OPTS} />
          <SelectField label="Postgraduate loan" value={s.pgl ? 'y' : ''} onChange={(v) => set({ pgl: v === 'y' })} options={[['No', ''], ['Yes', 'y']]} />
        </Fields>
      )}
    </>
  );
}

/** Pension inputs: employee %, method and basis. */
export function PensionFields({ s, set, employer = false }) {
  return (
    <>
      <Fields>
        <Field label="Pension you pay" value={s.pen} onInput={(v) => set({ pen: v })} placeholder="0" suffix="%" width="50px" />
        {employer && <Field label="Employer pays" value={s.er} onInput={(v) => set({ er: v })} placeholder="3" suffix="%" width="50px" />}
      </Fields>
      {n(s.pen) > 0 && (
        <Fields>
          <SelectField label="How it’s paid" value={s.pmethod} onChange={(v) => set({ pmethod: v })} options={[['Net pay (before tax)', 'net'], ['Relief at source', 'ras'], ['Salary sacrifice', 'sacrifice']]} />
          <SelectField label="Worked out on" value={s.pbasis} onChange={(v) => set({ pbasis: v })} options={[['Qualifying earnings', 'qualifying'], ['All pay', 'total']]} />
        </Fields>
      )}
    </>
  );
}

export const pensionArg = (s) => (n(s.pen) > 0 ? { percent: n(s.pen), method: s.pmethod, basis: s.pbasis, employerPercent: n(s.er) ?? 0 } : null);
export const TAX_DEFAULTS = { region: 'ruk', code: '', cat: 'A', plan: '', pgl: false, pen: '', er: '', pmethod: 'net', pbasis: 'qualifying' };
