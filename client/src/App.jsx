
import { useCallback, useEffect, useState } from 'react';
import { getIncidents, createIncident, getErrorMessage } from './api/incidents';
import IncidentFilters from './components/IncidentFilters';
import IncidentList from './components/IncidentList';
import IncidentForm from './components/IncidentForm';
import IncidentDetail from './components/IncidentDetail';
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

      <h2>Report an incident</h2>
      <IncidentForm
        submitLabel='Report incident'
        onSubmit={handleCreate}
      />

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
