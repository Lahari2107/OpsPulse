
export const SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];

export const STATUSES = ['open', 'investigating', 'resolved', 'closed'];

export const TRANSITIONS = {
  open: ['investigating'],
  investigating: ['resolved'],
  resolved: ['investigating', 'closed'],
  closed: [],
};

// Assumed resolution targets in hours
export const SLA_HOURS = {
  SEV1: 1,
  SEV2: 4,
  SEV3: 24,
  SEV4: 72,
};


export const isOverdue = (incident) => {
  if (!incident) return false;

  if (!STATUSES.includes(incident.status)) return false;

  if (
    incident.status === 'resolved' ||
    incident.status === 'closed'
  ) return false;

  const limit = SLA_HOURS[incident.severity];
  if (limit === undefined) return false;

  const createdAt = new Date(incident.createdAt).getTime();

  if (Number.isNaN(createdAt) || createdAt > Date.now()) {
    return false;
  }

  const ageHours = (Date.now() - createdAt) / 3600000;

  return ageHours > limit;
};
