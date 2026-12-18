
require('dotenv').config();
const mongoose = require('mongoose');
const Incident = require('./models/Incident');

const hoursAgo = (h) => new Date(Date.now() - h * 3600 * 1000);

// history = [status, hoursAgo, note], in chronological order
const seedData = [
  {
    title: 'Checkout API latency spike',
    service: 'payments-api',
    severity: 'SEV2',
    reporter: 'Lahari',
    description: 'p95 latency above 2s since the last deploy.',
    history: [
      ['open', 30, 'Incident created'],
      ['investigating', 29.5, 'Checking DB connection pool'],
      ['resolved', 27, 'Pool size raised, latency back to normal'],
    ],
  },
  {
    title: 'Login service returning 502',
    service: 'auth-service',
    severity: 'SEV1',
    reporter: 'Ravi',
    description: 'Users cannot sign in. Gateway shows upstream errors.',
    history: [
      ['open', 50, 'Incident created'],
      ['investigating', 49.8, 'Pods crash-looping'],
      ['resolved', 47, 'Memory limit increased'],
      ['investigating', 44, 'Reopened: errors returned after traffic peak'],
      ['resolved', 41, 'Fixed a memory leak in session cache'],
      ['closed', 30, 'Postmortem written'],
    ],
  },
  {
    title: 'Nightly backup job failed',
    service: 'db-backups',
    severity: 'SEV3',
    reporter: 'Anita',
    description: 'Backup exited with a disk space error.',
    history: [
      ['open', 30, 'Incident created'],
      ['investigating', 28, 'Disk at 98 percent'],
    ],
  },
  {
    title: 'Email notifications delayed',
    service: 'notification-worker',
    severity: 'SEV3',
    reporter: 'Kiran',
    description: 'Queue depth growing, emails arriving 20 minutes late.',
    history: [['open', 8, 'Incident created']],
  },
  {
    title: 'CDN cache serving stale assets',
    service: 'web-frontend',
    severity: 'SEV4',
    reporter: 'Meera',
    description: 'Old JS bundle served to some users after release.',
    history: [
      ['open', 70, 'Incident created'],
      ['investigating', 69, 'Purging cache'],
      ['resolved', 68, 'Cache purged'],
      ['closed', 60, 'No further reports'],
    ],
  },
  {
    title: 'Search results empty for some queries',
    service: 'search-api',
    severity: 'SEV2',
    reporter: 'Ravi',
    description: 'Index appears out of sync after migration.',
    history: [
      ['open', 12, 'Incident created'],
      ['investigating', 11, 'Re-indexing in progress'],
    ],
  },
  {
    title: 'Kubernetes node out of memory',
    service: 'cluster-prod',
    severity: 'SEV2',
    reporter: 'Anita',
    description: 'Node evicted several pods during a traffic burst.',
    history: [
      ['open', 96, 'Incident created'],
      ['investigating', 95, 'Scaling node pool'],
      ['resolved', 92, 'Added autoscaling rule'],
      ['closed', 80, 'Closed after 48h stable'],
    ],
  },
  {
    title: 'TLS certificate expiring soon',
    service: 'api-gateway',
    severity: 'SEV4',
    reporter: 'Kiran',
    description: 'Certificate expires in 5 days, auto-renew not triggered.',
    history: [
      ['open', 5, 'Incident created'],
      ['investigating', 4, 'Checking renewal config'],
      ['resolved', 2, 'Renewed manually'],
    ],
  },
  {
    title: 'Payment webhook signature errors',
    service: 'payments-api',
    severity: 'SEV1',
    reporter: 'Lahari',
    description: 'Provider webhooks rejected after secret rotation.',
    history: [
      ['open', 40, 'Incident created'],
      ['investigating', 39.5, 'Comparing secrets'],
      ['resolved', 38, 'Updated secret in all environments'],
      ['closed', 30, 'Verified with provider'],
    ],
  },
];

// Turns one history list into a full document, so status, timeline,
// createdAt and resolvedAt can never contradict each other
function build({ history, ...fields }) {
  const timeline = history.map(([to, h, note], i) => ({
    from: i === 0 ? undefined : history[i - 1][0],
    to,
    note,
    at: hoursAgo(h),
  }));

  const current = history[history.length - 1][0];
  const lastResolved = [...history]
    .reverse()
    .find(([status]) => status === 'resolved');
  const isDone = current === 'resolved' || current === 'closed';

  return {
    ...fields,
    status: current,
    timeline,
    createdAt: hoursAgo(history[0][1]),
    resolvedAt: isDone && lastResolved ? hoursAgo(lastResolved[1]) : undefined,
  };
}

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log(`Seeding database: ${mongoose.connection.name}`);
  await Incident.deleteMany({}); // WARNING: wipes every incident in this database
  await Incident.insertMany(seedData.map(build));
  console.log(`Seeded ${seedData.length} incidents`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
