import { useState } from 'react';
import { SEVERITIES } from '../constants';
import { getErrorMessage } from '../api/incidents';

const EMPTY = { title: '', description: '', service: '', severity: 'SEV3', reporter: '' };

export default function IncidentForm({ initialValues = EMPTY, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the browser's full-page form submit
    setSaving(true);
    setError('');
    try {
      await onSubmit(values);
      setValues(initialValues);
    } catch (err) {
      setError(getErrorMessage(err)); // show the server's validation message
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className='form' onSubmit={handleSubmit}>
      {error && <p className='error'>{error}</p>}
      <input name='title' placeholder='Title' value={values.title} onChange={handleChange} required />
      <input name='service' placeholder='Service (e.g. payments-api)' value={values.service} onChange={handleChange} required />
      <input name='reporter' placeholder='Reporter' value={values.reporter} onChange={handleChange} required />
      <select name='severity' value={values.severity} onChange={handleChange}>
        {SEVERITIES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <textarea name='description' placeholder='Description (optional)' value={values.description} onChange={handleChange} rows={3} />
      <div className='row'>
        <button type='submit' disabled={saving}>{saving ? 'Saving...' : submitLabel}</button>
        {onCancel && <button type='button' className='secondary' onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}