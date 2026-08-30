---
concept: recursion
domain: programming/algorithms
version: 0.1.0
difficulty: foundational
curator: uladzimir23
lastReviewed: 2026-08-30
aliases:
  - recursive functions
  - self-reference
prereqs:
  - programming/languages/typescript/functions
  - programming/algorithms/functions
related:
  - programming/algorithms/iteration
  - programming/algorithms/divide-and-conquer
  - programming/paradigms/functional
crossDomain:
  - math/discrete/induction
  - math/discrete/proof-techniques
examples:
  - title: Factorial (classic)
    lang: typescript
    file: examples/factorial.ts
    note: Базовый случай (n=0) + рекурсивный вызов. Растёт стек O(n).
  - title: Tree traversal
    lang: typescript
    file: examples/tree-traversal.ts
    note: Естественная рекурсия для structured data (tree = self-similar).
  - title: Tail-call factorial
    lang: typescript
    file: examples/factorial-tail.ts
    note: Accumulator-pattern — потенциально O(1) стек с TCO (не в V8).
sources:
  - title: Introduction to Algorithms
    author: Cormen, Leiserson, Rivest, Stein
    year: 2022
    ref: ISBN 9780262046305
    where: Chapter 4 "Divide-and-Conquer" §4.1
  - title: Structure and Interpretation of Computer Programs
    author: Abelson, Sussman
    year: 1996
    ref: MIT Press
    where: Section 1.2 "Procedures and the Processes They Generate"
  - title: The C Programming Language
    author: Kernighan, Ritchie
    year: 1988
    ref: ISBN 9780131103627
    where: Section 4.10 "Recursion"
---

# Recursion

**Функция, которая вызывает саму себя** — самая базовая техника
описания задач, естественно разлагаемых на under-задачи той же формы
(факториал через факториал, дерево через поддеревья, обход графа через
обход соседей).

## Intuition

Многие задачи имеют структуру "решение большой задачи = маленький шаг +
решение немного меньшей задачи того же вида". Ты можешь описать это
двумя способами:

1. **Итеративно** — цикл, накопитель, каждую итерацию делаешь шаг
2. **Рекурсивно** — функция вызывает саму себя с уменьшенным аргументом

Для одних задач (циклы по массиву, суммирование) итерация естественнее.
Для других (обход дерева, парсинг вложенных структур, divide-and-conquer
алгоритмы) рекурсия читается проще — потому что структура **сама по себе
self-similar** (tree = value + list<tree>).

## Definition

Функция `f` называется **рекурсивной**, если её тело содержит хотя бы
один вызов `f` (прямая рекурсия) или другую функцию `g`, которая
в свою очередь вызывает `f` (взаимная рекурсия).

Корректная рекурсивная функция обязана иметь:

1. **Базовый случай** (base case) — условие, при котором функция
   **возвращает результат без рекурсивного вызова**. Иначе — infinite
   recursion → stack overflow.
2. **Рекурсивный шаг** (recursive case) — вызов с "меньшим" аргументом
   (в некотором well-defined порядке — обычно строго убывающая метрика).
3. **Progress toward base case** — каждый рекурсивный вызов должен
   приближать аргумент к базовому случаю.

```
f(n) = { base_value          if n satisfies base-condition
       { combine(n, f(smaller(n)))  otherwise
```

## How it works (machine level)

Каждый вызов функции — фрейм на **call stack**. При `f(3)` → `f(2)` →
`f(1)` → `f(0)` (базовый case), стек растёт до глубины `n+1` фреймов.
Когда базовый case возвращает, фреймы "разворачиваются" — верхний
получает результат, комбинирует с своим локальным state, возвращает
свой результат ниже.

Practical constraint: стек ограничен (обычно ~1 MB → десятки тысяч
фреймов max). Глубокая рекурсия на больших входах → **RangeError:
Maximum call stack size exceeded**. Решения:

- **Tail-call optimization (TCO)** — компилятор превращает tail-recursive
  функцию в цикл (константный стек). Есть в Scheme, OCaml, Haskell.
  **Нет в V8/Node/Bun** — TS не спасает от stack overflow.
- **Trampolining** — вручную возвращать функцию-thunk, вызывать в цикле.
- **Ручной стек** — переписать итеративно с explicit `Array<Frame>`.

## When to use

- **Структурно-рекурсивные данные** — деревья, JSON, AST, файловая
  система, вложенные списки
- **Divide-and-conquer** — quicksort, mergesort, binary search
- **Combinatorics** — permutations, subset generation, N-queens
- **Backtracking** — sudoku, path-finding с откатами
- **Функциональные языки** — часто идиоматично (нет циклов вообще)

## When NOT to use

- **Простые линейные проходы** — циклы понятнее и без stack risk
  → [iteration](../iteration/)
- **Оптимизация подзадач с overlap** — recursive + memo = OK,
  но обычно чище через DP
  → [dynamic-programming](../dynamic-programming/)
- **Deep large inputs без TCO** — превентивно переписывай на iteration

## Common pitfalls

| Ошибка | Симптом | Fix |
|---|---|---|
| Забыл base case | Infinite recursion, stack overflow | Всегда пиши base case первым, до recursive-step |
| Base case unreachable | То же | Проверь что recursive-step **уменьшает** аргумент monotonically |
| Пересчёт одного и того же | Экспоненциальное время (fibonacci naive) | Memoization / DP |
| Изменяемый shared state | Race conditions, невоспроизводимые баги | Возвращай new immutable value, не мутируй параметры |
| Not tail-position, но думаешь что TCO спасёт | Stack overflow в JS/V8 | Проверь: тело функции обычно НЕ tail-call. Trampolining или переписать |

## Related concepts

- **[iteration](../iteration/)** — альтернатива через циклы. Обычно
  быстрее (нет overhead call frame), но менее выразительно для tree-like
  данных.
- **[divide-and-conquer](../divide-and-conquer/)** — паттерн, использующий
  рекурсию для разбиения задачи пополам (mergesort, quicksort, FFT).
- **[induction (math)](../../../math/discrete/induction/)** — proof
  technique изоморфная рекурсии. Если можешь доказать invariant по индукции,
  можешь написать рекурсивную функцию с тем же invariant'ом.

## Further reading

- Douglas Hofstadter — *Gödel, Escher, Bach* (глубоко про self-reference)
- Robert Sedgewick — Coursera "Algorithms" (визуализации рекурсии)
- Interactive: [Python Tutor](https://pythontutor.com/) — пошаговая
  визуализация стека
