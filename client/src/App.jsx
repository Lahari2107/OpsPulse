
import { useCallback, useEffect, useState } from 'react';
import { getIncidents, getErrorMessage } from './api/incidents';
import IncidentFilters from './components/IncidentFilters';
import IncidentList from './components/IncidentList';
import './index.css';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [filters, setFilters] = useState({ status: '', severity: '' });
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      // Drop empty filters so we don't send ?status=
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v)
      );

      setIncidents(await getIncidents(params));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className='app'>
      <h1>OpsPulse</h1>

      {error && <p className='error'>{error}</p>}

      <IncidentFilters filters={filters} onChange={setFilters} />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <IncidentList
          incidents={incidents}
          selectedId={selected && selected._id}
          onSelect={setSelected}
        />
      )}
    </div>
  );
}
