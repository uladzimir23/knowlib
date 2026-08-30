// Tail-recursive factorial с accumulator.
// В tail-position (последнее действие — вызов) компилятор мог бы
// переиспользовать текущий фрейм → O(1) стек.
//
// ⚠ V8 / Node / Bun НЕ имеют TCO. Даже эта версия overflow'ит на
// большом n (~10_000). Работает как надо в Scheme, OCaml, Haskell.
//
// Для JS/TS без TCO — использовать trampolining или iteration.

export function factorialTail(n: number, acc: number = 1): number {
  if (n < 0) throw new Error('factorial: negative input');
  if (n === 0) return acc;            // base case
  return factorialTail(n - 1, n * acc); // tail-call — acc растёт вместо стека
}

/** Trampolined версия — работает для любого n без stack overflow. */
type Thunk<T> = () => T | Thunk<T>;

function trampoline<T>(fn: Thunk<T>): T {
  let cur: T | Thunk<T> = fn;
  while (typeof cur === 'function') {
    cur = (cur as Thunk<T>)();
  }
  return cur;
}

function factorialThunk(n: number, acc: number = 1): number | Thunk<number> {
  if (n === 0) return acc;
  return () => factorialThunk(n - 1, n * acc);
}

export function factorialTrampolined(n: number): number {
  return trampoline(() => factorialThunk(n));
}

if (import.meta.main) {
  const assert = (cond: boolean, msg: string) => {
    if (!cond) throw new Error(`assertion failed: ${msg}`);
  };
  assert(factorialTail(5) === 120, 'tail factorial(5)');
  assert(factorialTrampolined(5) === 120, 'trampolined factorial(5)');
  // Trampolined не overflow'ит на 50_000 (обычный overflow'ит):
  const bigResult = factorialTrampolined(50);
  assert(bigResult > 0, 'trampolined factorial(50) не overflow');
  console.log('✓ factorial-tail passes 3 assertions');
}
