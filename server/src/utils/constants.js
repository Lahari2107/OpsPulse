
const SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];

const STATUSES = ['open', 'investigating', 'resolved', 'closed'];

const ALLOWED_TRANSITIONS = {
  open: ['investigating'],
  investigating: ['resolved'],
  resolved: ['investigating', 'closed'],
  closed: [],
};

module.exports = { SEVERITIES, STATUSES, ALLOWED_TRANSITIONS };
