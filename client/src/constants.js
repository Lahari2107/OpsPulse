
export const SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];

export const STATUSES = ['open', 'investigating', 'resolved', 'closed'];

export const TRANSITIONS = {
  open: ['investigating'],
  investigating: ['resolved'],
  resolved: ['investigating', 'closed'],
  closed: [],
};
