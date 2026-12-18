
import { useCallback, useEffect, useState } from 'react';
import {
  getIncidents,
  getStats,
  createIncident,
  getErrorMessage,
} from './api/incidents';

import IncidentFilters from './components/IncidentFilters';
import IncidentList from './components/IncidentList';
import IncidentForm from './components/IncidentForm';
import IncidentDetail from './components/IncidentDetail';
import StatsBar from './components/StatsBar';

import useDebounce from './hooks/useDebounce';

import './index.css';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    severity: '',
    search: '',
  });
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const debouncedFilters = useDebounce(filters, 300);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const params = Object.fromEntries(
        Object.entries(debouncedFilters).filter(([, v]) => v)
      );

      const [list, statsData] = await Promise.all([
        getIncidents(params),
        getStats(),
      ]);

      setIncidents(list);
      setStats(statsData);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [debouncedFilters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreate = async (values) => {
    await createIncident(values);
    await loadData();
  };

  const handleUpdated = (updated) => {
    setSelected(updated);
    loadData();
  };

  const handleDeleted = () => {
    setSelected(null);
    loadData();
  };

  return (
    <div className='app'>
      <h1>OpsPulse</h1>

      <StatsBar stats={stats} />

      <h2>Report an incident</h2>

      <IncidentForm
        submitLabel='Report incident'
        onSubmit={handleCreate}
      />

      {error && <p className='error'>{error}</p>}

      <IncidentFilters filters={filters} onChange={setFilters} />

      {loading && incidents.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <IncidentList
          incidents={incidents}
          selectedId={selected && selected._id}
          onSelect={setSelected}
        />
      )}

      {selected && (
        <IncidentDetail
          key={selected._id}
          incident={selected}
          onUpdated={handleUpdated}
          onDeleted={handleDeleted}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
