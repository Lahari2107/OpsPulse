
import { STATUSES, SEVERITIES } from '../constants';

export default function IncidentFilters({ filters, onChange }) {
  const handleChange = (e) =>
    onChange({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className='filters'>
      <input
        name='search'
        placeholder='Search title or service'
        value={filters.search}
        onChange={handleChange}
      />

      <select name='status' value={filters.status} onChange={handleChange}>
        <option value=''>All statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <select name='severity' value={filters.severity} onChange={handleChange}>
        <option value=''>All severities</option>
        {SEVERITIES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    </div>
  );
}
