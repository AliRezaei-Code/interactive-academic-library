# Iterative Algorithms, Measures of Progress, and Loop Invariants

**Book:** `how-to-think-about-algorithms`  
**Lecture:** `loop-invariants`  
**Chapter:** `loop-invariants`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1920 · **Estimated narration time:** 13 min at 150 wpm

> A lecture on the central proof method for iterative algorithms: loop invariants describe what remains true at every loop header, measures of progress guarantee termination, and four proof obligations establish total correctness for prefix sums, insertion sort and binary search.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Stop simulating loops and start asserting  
`opening` · 121 words · est. 48 s
*Concepts:* loop-invariant, measure-of-progress
*Interactive visual:* `InteractiveEquation`

Most people read a loop by simulating it step by step. That works for small inputs and fails for large ones. This lecture teaches a better method: stop simulating and start asserting. At every trip around a loop we ask what is guaranteed to be true about the variables, and what quantity is moving steadily toward completion. The first is a loop invariant, an assertion that holds at the loop header before each test of the condition. The second is a measure of progress, a countdown that strictly decreases and cannot go below zero. Together they prove that an iterative algorithm terminates and computes the right answer. We will see the same pattern in prefix sums, insertion sort and binary search.

- **Prerequisites:** You need comfortable familiarity with arrays, indexing, sums, and basic logic such as implication and negation. Mathematical induction is helpful because the preservation step is an induction on the number of iterations.

## [00:48] Checkpoints and a countdown on the trail  
`intuition` · 130 words · est. 52 s
*Concepts:* loop-invariant, measure-of-progress
*Visual equation:* `\text{invariant} = \text{staying on the trail}, \qquad \mu = \text{remaining posts}`

Imagine walking a mountain trail with numbered posts. The loop invariant is like the statement that you have stayed on the trail and every post behind you has been checked. It does not tell you how far remains, but it rules out shortcuts and getting lost. The measure of progress is the countdown on your watch: the number of remaining posts. Every step decreases the countdown by one, and because it is a nonnegative integer it cannot decrease forever. When the countdown reaches zero the walk stops. Notice two different jobs. The invariant guarantees that the partial work is correct. The measure guarantees that the work finishes. A correct proof needs both, and a useful invariant is evaluated at the loop header, not in the middle of the loop body.

- **Notation:** The guard is the condition the loop tests, such as k is less than n. It decides whether another iteration happens; it is not the invariant. The invariant describes what is true at every loop header, both before and after the guard fails.
- **Example:** A mountain trail has numbered posts. The invariant says you have stayed on the trail and checked every post behind you. The measure counts remaining posts. Every step lowers the countdown by one, and the trail is finished when it reaches zero.

## [01:40] The four proof obligations for total correctness  
`rigor` · 149 words · est. 60 s
*Concepts:* pre-postconditions, loop-invariant, measure-of-progress, partial-total-correctness
*Visual equation:* `\{P\}\,\text{init}\,\{I\},\quad \{I \land G\}\,B\,\{I\},\quad \mu(s') \lt \mu(s),\quad I \land \neg G \Rightarrow Q`

Let us state the proof obligations precisely. A precondition P describes the legal input state, and a postcondition Q describes the required final state. An invariant I is an assertion about the program state at the loop header. The first obligation is initialization: starting from the precondition, the setup code must establish I. The second is preservation: assuming I and the guard G at the header, one complete execution of the body B must restore I. The third is progress: a measure mu taking values in a well-ordered set, usually the nonnegative integers, must strictly decrease on every iteration and stay bounded below. The fourth is exit: when the guard is false, the invariant together with the negation of the guard must imply Q. Initialization, preservation and exit prove partial correctness: if the loop stops, the answer is right. Progress proves that the loop actually stops, giving total correctness.

- **Proof:** Initialization establishes the invariant. Preservation shows the loop body restores the invariant whenever the guard is true. Progress shows a well-founded measure decreases each iteration. Exit combines the invariant with the negated guard to imply the postcondition.
- **Notation:** P is the precondition, Q the postcondition, I the invariant, G the guard, B the body and mu the measure. The first, second and fourth obligations give partial correctness; progress turns it into total correctness.

## [02:40] Prefix sums: growing a processed prefix  
`example` · 246 words · est. 98 s
*Concepts:* loop-invariant, measure-of-progress, more-of-the-input-output
*Visual equation:* `I(k):\ s = \sum_{i=0}^{k-1} a_i,\qquad \mu(k) = n - k`
*Interactive visual:* `InteractiveEquation`

Consider the task of summing an array. The postcondition says that s equals the sum of all n elements. During the loop only a prefix has been read, so we weaken the postcondition by introducing a boundary variable k. The invariant says that s equals the sum of the first k elements, and that k lies between 0 and n. The guard is that k is less than n. The body adds the next element to s and then increments k. The measure is n minus k, the number of elements still unprocessed. Check the obligations. Initialization sets k and s to zero, and the empty sum is zero. Preservation uses the identity that the sum of the first k plus one elements equals the sum of the first k elements plus element k. Progress holds because k increases by one, so the measure drops by one. At exit, the guard fails, so k is at least n; the invariant says k is at most n, so k equals n, and s is the sum of all n elements. Take n = 8, k = 3 and terms 1, 3, 5, 7 and so on. The first three terms sum to 9, the measure is 5, and the next term is 7. Be careful about order: the body adds element k before incrementing k. Between those two assignments the invariant is temporarily false, which is allowed because the invariant is only required at the loop header.

- **Example:** For n = 8, k = 3 and terms 1, 3, 5, 7 and so on, the first three terms sum to 9, the measure is 8 minus 3 = 5, and the next term is a sub 3 = 7. At k = 8 the measure is zero and the loop exits with the full sum.
- **Why does this work?:** The terms are a sub i = 1 + i times d, so the sum of the first k terms is k times the quantity 2 + (k - 1)d, all divided by 2. Try changing k and watching the measure fall one step at a time.

## [04:18] Narrowing the search space in binary search  
`rigor` · 216 words · est. 86 s
*Concepts:* loop-invariant, measure-of-progress, more-of-the-input-output
*Visual equation:* `L_t \le \left\lfloor \frac{n}{2^t} \right\rfloor,\qquad T(n) = \lfloor \log_2 n \rfloor + 1`
*Interactive visual:* `InteractiveEquation`

Not every invariant grows a prefix. Binary search uses a narrowing invariant. Maintain two indices, lo and hi, marking an inclusive candidate interval. The invariant says two things: the indices stay within legal bounds, with an empty interval allowed when hi is lo minus one; and if the target occurs anywhere in the sorted array, at least one occurrence lies inside the current interval. The measure is the interval size, L equals hi minus lo plus one. Compute the midpoint. If the midpoint value is less than the target, no element at or before the midpoint can equal the target because the array is sorted, so set lo to midpoint plus one. If the midpoint value is greater than the target, set hi to midpoint minus one. If they are equal, return the index. Each comparison replaces an interval of size L by one of size at most floor of L over 2. Repeating this gives that after t comparisons at most floor of n over 2 to the t candidates remain. The worst-case comparison count is floor of log base two of n, plus one. At n = 100 that is 7 comparisons. When the guard lo is at most hi fails, the interval is empty, and the invariant certifies that the target is absent.

- **Example:** On a sorted array of length 8, the worst case is 4 comparisons: interval sizes go 8, then 4, then 2, then 1. On length 100 the bound gives 7 comparisons, while a linear scan may need 100.
- **Proof:** The invariant says that if the target occurs anywhere, an occurrence lies inside the current interval from lo to hi. Sortedness justifies discarding one side of the midpoint. The measure is the interval size, which at least halves each comparison.

## [05:44] Worked trace: searching for 37 in eight elements  
`example` · 227 words · est. 91 s
*Concepts:* loop-invariant, measure-of-progress
*Visual equation:* `L:\ 8 \to 4 \to 2 \to 1,\qquad T(8) = 4`

Let us trace the sorted array with elements 3, 7, 11, 15, 19, 23, 31 and 37, searching for the target 37. The length is 8, so the worst-case bound is floor of log base two of 8 plus one, which is 3 plus 1, or 4 comparisons. Start with lo equal to 0 and hi equal to 7. The invariant holds because the whole array is the candidate interval, and the measure is 8. First midpoint: floor of 0 plus 7 over 2, which is 3, holding 15. Since 15 is less than 37, discard indices 0 through 3 and set lo to 4. The interval from 4 to 7 has size 4, and the invariant is restored because any occurrence must lie to the right of index 3. Second midpoint: floor of 4 plus 7 over 2, which is 5, holding 23. It is less than 37, so set lo to 6. The interval from 6 to 7 has size 2. Third midpoint: floor of 6 plus 7 over 2, which is 6, holding 31. It is less than 37, so set lo to 7. The interval from 7 to 7 has size 1. Fourth midpoint is index 7, which holds 37, so return 7. The interval sizes went 8, then 4, then 2, then 1, and the comparison count is 4, exactly the bound.

- **Example:** Search for 37 in the sorted array 3, 7, 11, 15, 19, 23, 31, 37. The midpoints tested are 15, 23, 31 and then 37, found at index 7 in exactly 4 comparisons.
- **Why does this work?:** If the target were absent, the fourth comparison would shrink the interval to size zero, the guard would fail, and the invariant would certify absence.

## [07:15] A decreasing real measure that never terminates  
`misconception` · 198 words · est. 79 s
*Concepts:* measure-of-progress, partial-total-correctness

Here is a subtle error. Many people say a loop terminates because some quantity strictly decreases and stays positive. That is not enough unless the quantity lives in a well-ordered set. Consider a loop that starts with x equal to 1 and repeatedly replaces x by x divided by 2 while x is greater than 0. In exact real arithmetic, x is strictly decreasing and bounded below by zero, yet the loop never terminates. After t iterations x equals 2 to the power minus t, which is positive for every finite t. There is an infinite descending chain of real numbers with no bottom reached in finite time. A real computer might stop at zero because of floating-point underflow, but that is rounding luck, not a termination proof. The measure must take values in a well-ordered set such as the nonnegative integers, and the loop must be forced to reach its exit threshold. The same subtlety explains why a weak invariant can pass preservation yet fail correctness. A loop that computes the minimum while claiming merely that the stored value is one of the elements stays invariant but does not achieve the maximum it was supposed to return.

- **Why does this work?:** A strictly decreasing measure bounded below is not enough unless its values live in a well-ordered set, such as the nonnegative integers, and the loop is guaranteed to reach the exit threshold in finitely many steps.
- **Example:** Start x at 1 and repeat x equals x divided by 2 while x is positive. After t steps x is 2 to the minus t, which is positive for every finite t in exact arithmetic, so the loop never reaches zero.

## [08:34] From textbook proofs to verified software  
`research` · 159 words · est. 64 s
*Concepts:* loop-invariant, measure-of-progress
*Visual equation:* `\{P\}\,S\,\{Q\} \quad \text{checked by SMT solvers}`

Loop invariants are not just an academic ritual. They are the practical core of software verification. A verification tool takes a program annotated with preconditions, postconditions and invariants, encodes the proof obligations as logical formulas, and asks an SMT solver whether each one holds. Tools such as Dafny, Why3 and SPARK for Ada follow this pattern. When a check fails, either there is a bug or the invariant is too weak, and the solver gives a counterexample path through the loop. Termination analysis searches for ranking functions over natural numbers or lexicographic tuples. In concurrent and distributed systems, safety properties are invariants that always hold and liveness properties are progress measures that rule out infinite stalling. Machine-learning and constraint-based methods now propose candidate invariants from program executions or program text, but their output still has to pass a sound checker. Smart-contract audits rely on the same discipline, where a missed invariant on balances or permissions can become an exploit.

- **Why does this work?:** Tools such as Dafny, Why3 and SPARK ask programmers for invariants and generate proof obligations that are discharged by solvers. Termination analysers search for ranking functions, and concurrent systems separate safety invariants from liveness progress measures.

## [09:38] Active recall: the four proof obligations  
`recall` · 21 words · est. 8 s
*Concepts:* loop-invariant, measure-of-progress, partial-total-correctness

**Question:** State the four proof obligations that establish total correctness of an iterative algorithm, and say which obligation supplies termination.

*Model answer (revealed after the thinking pause):* Initialization establishes the invariant from the precondition. Preservation shows the body restores the invariant whenever the guard holds. Exit shows the invariant together with the negated guard implies the postcondition. Progress exhibits a well-founded measure that strictly decreases on every iteration; this is the obligation that proves termination and upgrades partial correctness to total correctness.

## [09:46] Answer: initialization, preservation, exit, progress  
`recall` · 109 words · est. 44 s
*Concepts:* loop-invariant, measure-of-progress

The four obligations are initialization, preservation, progress and exit. Initialization: the setup code establishes the invariant I from the precondition P. Preservation: if I and the guard G hold at the loop header, then after one complete execution of the body I holds again. Exit: when the guard is false, I together with the negation of G implies the postcondition Q. These three give partial correctness. Progress: a measure mu with values in a well-ordered set, usually the nonnegative integers, satisfies mu greater than or equal to zero and strictly decreases on each iteration. That rules out an infinite run and supplies termination, so partial correctness becomes total correctness.

## [10:30] Active recall: invariant and measure for prefix sums  
`recall` · 24 words · est. 10 s
*Concepts:* loop-invariant, measure-of-progress

**Question:** For the iterative prefix-sum loop, what are the invariant and the measure, and why does the loop exit with the full sum?

*Model answer (revealed after the thinking pause):* The invariant says that s equals the sum of the first k elements and that k lies between 0 and n. The measure is n minus k. The guard is k less than n. When the guard fails, k is at least n, and the invariant bounds k above by n, so k equals n and s equals the sum of all n elements.

## [10:40] Answer: sum of a prefix, countdown of remaining terms  
`recall` · 151 words · est. 60 s
*Concepts:* loop-invariant, measure-of-progress

Initialize s and k to zero. The invariant says s equals the sum of elements from index zero through k minus one, and k lies between zero and n. The measure is n minus k. The body adds element k to s and then increments k. Initialization holds because the empty sum is zero. Preservation holds by splitting the last term from the sum. Each iteration lowers the measure by one, so the loop terminates after at most n iterations. When the guard k less than n fails, k is at least n; the invariant gives k at most n; hence k equals n. Substituting k equals n into the invariant gives that s is the sum of all n elements. Note that the body order matters: add the element first, then increment the boundary, so the invariant is temporarily false between the two statements but restored at the next header.

## [11:40] Synthesis: assertions at loop checkpoints  
`synthesis` · 169 words · est. 68 s
*Concepts:* loop-invariant, measure-of-progress, pre-postconditions, partial-total-correctness, more-of-the-input-output
*Visual equation:* `I \land \neg G \Rightarrow Q,\qquad \mu \downarrow,\quad \mu \ge 0`

Let us bring the lecture together. Correctness of an iterative algorithm is proved at loop checkpoints, not by mentally running the loop. A loop invariant records what is true at every header: what part of the task is complete and what remains untouched. A measure of progress is a countdown in a well-ordered set that decreases every iteration and cannot fall forever. Four obligations connect them to the specification: initialization establishes the invariant, preservation restores it through each iteration, progress guarantees termination, and the exit condition combines the invariant with the failed guard to yield the postcondition. Prefix sums use a more-of-the-input invariant with measure n minus k. Insertion sort uses a more-of-the-output invariant describing a sorted prefix that is a permutation of the original input. Binary search uses a narrowing invariant with candidate interval size that halves each comparison, giving a worst-case bound of floor of log base two of n plus one comparisons. The same invariant-plus-measure schema reappears in recursion, dynamic programming, termination analysis and formal verification.

- **Prerequisites:** Before moving on, make sure you can write the four obligations for a simple loop and distinguish a more-of-the-input invariant from a narrowing invariant and a more-of-the-output invariant.
