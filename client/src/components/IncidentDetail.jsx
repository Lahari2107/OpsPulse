import { useState } from 'react';
import { TRANSITIONS } from '../constants';
import { changeStatus, deleteIncident, updateIncident, getErrorMessage } from '../api/incidents';
import IncidentForm from './IncidentForm';
import { isOverdue } from '../constants';
export default function IncidentDetail({ incident, onUpdated, onDeleted, onClose }) {
  const [note, setNote] = useState('');
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  const nextStatuses = TRANSITIONS[incident.status];

  const handleStatus = async (status) => {
    try {
      setError('');
      const updated = await changeStatus(incident._id, status, note);
      setNote('');
      onUpdated(updated);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleEdit = async (values) => {
    const updated = await updateIncident(incident._id, values); // errors go to the form
    setEditing(false);
    onUpdated(updated);
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this incident permanently?')) return;
    try {
      await deleteIncident(incident._id);
      onDeleted();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const { title, description, service, severity, reporter } = incident;

  return (
    <aside className='detail'>
      <div className='row between'>
        <h2>{incident.title}</h2>
        <button className='secondary' onClick={onClose}>Close</button>
      </div>
      <div className='card-top'>
        <span className={`badge sev-${incident.severity}`}>{incident.severity}</span>
        <span className={`badge status-${incident.status}`}>{incident.status}</span>

            {isOverdue(incident) && (
                <span className='badge overdue'>Overdue</span>
            )}
        </div>
      {error && <p className='error'>{error}</p>}

      {editing ? (
        <IncidentForm
          initialValues={{ title, description, service, severity, reporter }}
          submitLabel='Save changes'
          onSubmit={handleEdit}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <>
          <p>{incident.description || 'No description.'}</p>
          <p className='meta'>{incident.service} · reported by {incident.reporter}</p>
        </>
      )}

      <h3>Move status</h3>
      {nextStatuses.length === 0 ? (
        <p className='meta'>This incident is closed and read-only.</p>
      ) : (
        <>
          <input placeholder='Note (optional)' value={note} onChange={(e) => setNote(e.target.value)} />
          <div className='row'>
            {nextStatuses.map((s) => (
              <button key={s} onClick={() => handleStatus(s)}>Move to {s}</button>
            ))}
          </div>
        </>
      )}

      <h3>Timeline</h3>
      <ul className='timeline'>
        {incident.timeline.map((t, idx) => (
          <li key={idx}>
            <strong>{t.from ? `${t.from} → ${t.to}` : t.to}</strong>
            <span className='meta'> {new Date(t.at).toLocaleString()}</span>
            {t.note && <div>{t.note}</div>}
          </li>
        ))}
      </ul>

      <div className='row'>
        {!editing && incident.status !== 'closed' && (
          <button className='secondary' onClick={() => setEditing(true)}>Edit</button>
        )}
        <button className='danger' onClick={handleDelete}>Delete</button>
      </div>
    </aside>
  );
}