const { canTransition } = require('../src/utils/transitions');

describe('canTransition', () => {
  test('allows the normal lifecycle', () => {
    expect(canTransition('open', 'investigating')).toBe(true);
    expect(canTransition('investigating', 'resolved')).toBe(true);
    expect(canTransition('resolved', 'closed')).toBe(true);
  });

  test('allows reopening a resolved incident', () => {
    expect(canTransition('resolved', 'investigating')).toBe(true);
  });

  test('rejects skipping steps', () => {
    expect(canTransition('open', 'closed')).toBe(false);
    expect(canTransition('open', 'resolved')).toBe(false);
  });

  test('closed is final', () => {
    expect(canTransition('closed', 'open')).toBe(false);
    expect(canTransition('closed', 'investigating')).toBe(false);
  });

  test('unknown status is rejected', () => {
    expect(canTransition('banana', 'open')).toBe(false);
  });
});