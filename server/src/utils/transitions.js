const { ALLOWED_TRANSITIONS } = require('./constants');

const canTransition = (from, to) => (ALLOWED_TRANSITIONS[from] || []).includes(to);

module.exports = { canTransition };