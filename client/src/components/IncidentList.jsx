import { isOverdue } from '../constants';
export default function IncidentList({ incidents, selectedId, onSelect }) {
  if (incidents.length === 0) {
    return <p className='empty'>No incidents found.</p>;
  }

  return (
    <ul className='incident-list'>
      {incidents.map((i, idx) => (
        <li
          key={i._id}
          style={{ animationDelay: `${Math.min(idx, 10) * 40}ms` }}
          className={`card ${selectedId === i._id ? 'selected' : ''}`}
          onClick={() => onSelect(i)}
        >
          <div className='card-top'>
            <span className={`badge sev-${i.severity}`}>
              {i.severity}
            </span>
            <span className={`badge status-${i.status}`}>
              {i.status}
            </span>
            {isOverdue(i) && (
                <span className='badge overdue'>Overdue</span>
            )}
          </div>

          <strong>{i.title}</strong>

          <span className='meta'>
            {i.service} · {i.reporter} · {new Date(i.createdAt).toLocaleString()}
          </span>
        </li>
      ))}
    </ul>
  );
}
