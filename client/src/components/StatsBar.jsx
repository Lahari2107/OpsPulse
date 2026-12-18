
export default function StatsBar({ stats }) {
  if (!stats) return null;

  return (
    <section className='stats'>
      <div className='stat'>
        <span>{stats.total}</span>
        Total
      </div>

      {Object.entries(stats.byStatus).map(([key, count]) => (
        <div key={key} className='stat'>
          <span>{count}</span>
          {key}
        </div>
      ))}

      {Object.entries(stats.bySeverity).map(([key, count]) => (
        <div key={key} className='stat'>
          <span>{count}</span>
          {key}
        </div>
      ))}

      <div className='stat'>
        <span>
          {stats.avgResolutionMinutes === null
            ? '—'
            : stats.avgResolutionMinutes}
        </span>
        Avg resolution (min)
      </div>
    </section>
  );
}
