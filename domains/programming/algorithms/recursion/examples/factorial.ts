// Classic recursive factorial.
// n! = n × (n-1) × ... × 1;  0! = 1 by convention.
//
// Base case: n === 0 → 1
// Recursive step: n × factorial(n - 1)
//
// Stack depth: O(n). Time: O(n). Space: O(n).
// For n > ~10_000 will hit RangeError in V8/Bun.

export function factorial(n: number): number {
  if (n < 0) throw new Error('factorial: negative input');
  if (n === 0) return 1;              // base case
  return n * factorial(n - 1);        // recursive step
}

if (import.meta.main) {
  // Inline assertions — validation runs in CI via `bun run examples/factorial.ts`.
  const assert = (cond: boolean, msg: string) => {
    if (!cond) throw new Error(`assertion failed: ${msg}`);
  };
  assert(factorial(0) === 1, 'factorial(0) === 1');
  assert(factorial(1) === 1, 'factorial(1) === 1');
  assert(factorial(5) === 120, 'factorial(5) === 120');
  assert(factorial(10) === 3628800, 'factorial(10) === 3628800');
  console.log('✓ factorial passes 4 assertions');
}
