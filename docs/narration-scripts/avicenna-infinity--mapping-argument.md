# Avicenna's Mapping Argument and the Logic of Infinite Collections

**Book:** `avicenna-infinity`  
**Lecture:** `mapping-argument`  
**Chapter:** `mapping-argument`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1679 · **Estimated narration time:** 11 min at 150 wpm

> A lecture on Mohammad Saleh Zarepour's study of Avicenna's mathematical finitism: potential versus actual infinity, the Collimation and Ladder arguments, and the Mapping Argument's anticipation of one-to-one correspondence and the Dedekind property.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Can mathematical infinity be actual?  
`opening` · 141 words · est. 56 s
*Concepts:* actual-infinity, potential-infinity
*Interactive visual:* `CorrespondenceExplorer`

Can a mathematical infinity exist as a completed whole? In the eleventh century, Avicenna, Ibn Sina, argued that it cannot. This lecture follows Mohammad Saleh Zarepour's article Avicenna on Mathematical Infinity. Avicenna accepts what Aristotle called potential infinity. You can always add one more natural number; you can always divide a line segment further. A magnitude can always be extended, and a number can always be increased. But Avicenna denies actual infinity: there is no completed infinite magnitude, no infinite number, and no actually infinite ordered collection of numbered things existing all at once. His most important argument for this is the Mapping Argument, sometimes called the Correspondence Argument. It is not a vague appeal to mystery. It uses a precise method for comparing sizes by one-to-one pairing, a method that modern mathematics turned into the definition of equinumerosity and cardinality.

## [00:56] Infinity by addition and division  
`intuition` · 131 words · est. 52 s
*Concepts:* potential-infinity, actual-infinity, mathematical-finitism

Let us set up the distinction carefully. In the Aristotelian tradition, infinity by addition is the property of a quantity that can always be increased: after any number there is another, beyond any length you can add more. Infinity by division is the property of a continuous magnitude that can always be divided further, with no smallest piece. Avicenna accepts that both forms of infinity exist potentially. Potential infinity is a never-ending process or capacity, not a finished object. Actual infinity would be a completed infinite totality, all of whose elements or parts exist together at the same time. Avicenna's claim is that actual infinity cannot exist for magnitudes, numbers, or ordered collections of numbered things. His argument is meant to apply directly to mathematical objects, not only to physical bodies.

- **Notation:** Infinity by addition applies to numbers and lengths that can always be enlarged; infinity by division applies to a continuum that can always be subdivided.
- **Example:** The sequence 1, 2, 3, and so on is potentially infinite: after any number there is a larger one. Asking whether the set of all natural numbers exists as a completed whole is asking about actual infinity.

## [01:48] The Collimation and Ladder arguments  
`misconception` · 207 words · est. 83 s
*Concepts:* actual-infinity

Before the Mapping Argument, Avicenna offers two other arguments. In the Collimation Argument, a finite circle rotates around its center, carrying an infinite line L that crosses a fixed parallel infinite line L prime. At first they are parallel; later they intersect. So there should be a first moment and a first point of intersection. But before any proposed point on L prime there are infinitely many points already crossed. Since circular motion is possible, Avicenna concludes infinite lines cannot exist. Zarepour points out the flaw: the argument assumes that the set of intersection times has a least element. In the real numbers, an open interval has no least element; there need be no first moment. A repaired version could appeal to the Aristotelian principle that an infinite length cannot be traversed in finite time, but then the argument is physical rather than purely mathematical. The Ladder Argument uses two infinite rays forming an angle and parallel chords between them whose lengths increase by a fixed increment. Avicenna argues that there must be an interval between the rays containing all infinitely many increments, which would be both bounded and infinite. Zarepour also finds this argument controversial. So the Mapping Argument is the one that deserves our attention.

- **Proof:** Collimation: rotating an infinite line across a parallel infinite line would require a first intersection point; the Ladder: infinitely many parallel chords of increasing length between two rays would be contained in a bounded interval. Both arguments have controversial premises.
- **Why does this work?:** Zarepour reviews them to show why Avicenna needed a third, mathematically sharper argument: the Mapping Argument.

## [03:11] Mapping a part onto the whole  
`rigor` · 194 words · est. 78 s
*Concepts:* bijection, whole-part-inequality, actual-infinity
*Visual equation:* `\text{whole } AB \quad\longleftrightarrow\quad \text{proper part } CB`
*Interactive visual:* `CorrespondenceExplorer`

The Mapping Argument works like this. Take an interval AB, starting at A and extending infinitely toward B. Cut off a finite initial piece AC. The remainder, CB, is a proper part of the whole AB. We cannot count or measure an infinite magnitude, so Avicenna borrows Euclid's idea of correspondence. Make a copy of CB, call it C-star B-star, and map it onto AB so that C-star coincides with A. Now there are only two possibilities. First, the copy extends indefinitely just like AB, covering every point of AB. Then the proper part CB corresponds one-to-one with the whole AB. Second, the copy falls short of B by a finite remainder. Then CB is finite, and AB is the finite piece AC plus the finite piece CB, so AB is finite. But AB was assumed infinite. The argument also works for ordered numbers. Arrange an infinite ordered list along the ray; remove a finite initial block; pair the remaining elements in order with the whole list. If the list is truly infinite, the pairing never runs out and covers every element. That gives a one-to-one correspondence between the whole and a proper part.

- **Notation:** A correspondence or mapping pairs each element of one collection with exactly one element of another. If every element is used on both sides, it is a bijection.
- **Example:** Pair each natural number n with 2n. Every left element has a partner and every right element is hit; the evens form a proper part of the naturals, yet the pairing is one-to-one. That is the situation Avicenna treats as impossible for an actual infinity.

## [04:29] Why Avicenna rejects a whole equinumerous with its part  
`misconception` · 181 words · est. 72 s
*Concepts:* whole-part-inequality, bijection

The decisive premise is the whole-part axiom: an actually existent whole is greater than each of its proper parts. For finite sets this is a theorem: a proper subset of a finite set has strictly fewer elements. Avicenna treats it as self-evident for material and mathematical wholes. Zarepour stresses that this is not arbitrary: Avicenna has a literalist ontology of mathematics, according to which mathematical objects are properties of physical or imagined magnitudes. For such objects, a part being equal to the whole is unintelligible. But here is the modern twist. Dedekind defined an infinite set as one that can be put in one-to-one correspondence with a proper subset of itself. Hilbert's hotel illustrates it: a hotel with infinitely many rooms, all occupied, can make room for a new guest by moving the guest in room 1 to room 2, room 2 to room 3, and so on. Every guest still has a room, and room 1 is free. Avicenna would call that a contradiction. Modern mathematics calls it the definition of infinity. The disagreement is over which principle to revise.

- **Why does this work?:** For material and mathematical wholes, Avicenna takes it as self-evident that the whole is greater than each proper part. Zarepour argues this is grounded in Avicenna's literalist ontology: mathematical objects are properties abstracted from material or imagined magnitudes.
- **Proof:** In modern set theory, Dedekind defines an infinite set as one that can be put in bijection with a proper subset. Hilbert's hotel shows the hotel with rooms 1, 2, 3, ... can accommodate a new guest by shifting everyone up one room.

## [05:41] Ordering, wholeness, and immaterial infinities  
`rigor` · 145 words · est. 58 s
*Concepts:* mathematical-finitism, actual-infinity

Zarepour highlights two conditions for the Mapping Argument. The wholeness condition says the elements must all exist together at the same time; it makes no sense to compare the sizes of things that do not exist. The ordering condition says that for discrete collections, the elements must have an order, natural or conventional, so they can be lined up and paired. Magnitudes work differently: they are compared by continuity and coverage, projecting one onto another, not by ordering points. Avicenna's finitism is therefore not a blanket rejection of all actual infinity. He explicitly allows the possibility of an actually infinite multiplicity of immaterial objects with no order, such as angels or separated souls, because the mapping technique does not apply to them. But such a multiplicity would not be mathematical; it belongs to metaphysics. For mathematical magnitudes, numbers, and ordered collections, actual infinity is impossible.

- **Why does this work?:** Two conditions govern the Mapping Argument: the wholeness condition (elements exist all together) and the ordering condition (for discrete collections, elements are ordered so they can be aligned).
- **Example:** Avicenna allows that a non-ordered collection of immaterial objects, such as separated souls or angels, might be actually infinite, because the mapping technique cannot be applied and the material whole-part axiom may not hold.

## [06:39] The two horns on the natural numbers  
`example` · 177 words · est. 71 s
*Concepts:* actual-infinity, bijection, whole-part-inequality
*Visual equation:* `n \mapsto n+1: \quad \mathbb{N} \leftrightarrow \mathbb{N}\setminus\{1\}`
*Interactive visual:* `CorrespondenceExplorer`

Let us make the argument concrete on the positive integers. Imagine the list 1, 2, 3, and so on laid along the infinite ray. Remove the first element, 1. The remainder is 2, 3, 4, and so on, a proper part of the whole. Pair each remaining number n with n minus 1 in the whole list. Number 2 pairs with 1, number 3 with 2, and so on. Is this one-to-one? Yes, distinct remaining numbers get distinct partners. Is it onto the whole? Yes, every positive integer m is paired with m plus 1, which is in the remainder. So the proper part and the whole are in exact one-to-one correspondence. Avicenna says: horn one, the correspondence never runs out, so the whole is equal to a proper part, contradicting the whole-part axiom. Horn two, if we insist the correspondence must stop, then some number has no successor beyond it, which is absurd. Modern set theory accepts the bijection and treats the whole-part axiom as false for infinite sets. That is the precise point of divergence.

- **Example:** Pair each natural number n in the whole set with n plus 1 in the proper part, or pair the remainder plus 1, 2, 3, ... with the whole. Every element has a unique partner.
- **Why does this work?:** Horn one: the correspondence never runs out, so the whole corresponds to a proper part, contradicting the whole-part axiom. Horn two: if the correspondence stopped, some largest number would exist, which is false.

## [07:50] Why the argument still matters  
`research` · 150 words · est. 60 s
*Concepts:* bijection, mathematical-finitism

Why should a modern mathematician or computer scientist care about a medieval argument? First, because it isolates the concept of one-to-one correspondence as the criterion for comparing infinite sizes. Cantor built his theory of transfinite cardinals on that concept, and Dedekind defined infinite sets by corresponding with a proper subset. Second, because it shows the whole-part principle is not a harmless tautology; it is a substantive axiom that fails for infinite collections. Debates in mereology and philosophy of mathematics about parts, wholes, and infinity continue today. Third, the tools Avicenna used are everywhere in modern computation. Pairing functions encode pairs of natural numbers as single natural numbers; Gödel numbering encodes programs as integers; Cantor's diagonal argument shows that the real numbers cannot be enumerated, which underpins computability theory and the existence of non-computable numbers. Understanding exactly which step Avicenna rejects clarifies what is at stake in choosing axioms for infinity.

- **AI / research connection:** Bijections are foundational in computer science: Gödel encodings pair programs with integers, pairing functions show pairs of integers are countable, and Cantor's diagonal argument proves the reals are uncountable, a result with consequences for computability and randomness.

## [08:50] Active recall: the two horns  
`recall` · 16 words · est. 6 s
*Concepts:* actual-infinity, whole-part-inequality

**Question:** Active recall. State the two horns of Avicenna's Mapping Argument and the premise each horn contradicts.

*Model answer (revealed after the thinking pause):* Remove a finite part from an actually infinite collection and map a copy of the remainder onto the whole. If the copy extends infinitely, the proper part corresponds one-to-one with the whole, contradicting the whole-part axiom. If the copy falls short by a finite amount, the whole is finite, contradicting the assumption of actual infinity.

## [08:56] Answer: part equals whole, or whole is finite  
`recall` · 124 words · est. 50 s
*Concepts:* actual-infinity

Take an actually infinite interval or ordered collection AB and remove a finite initial part AC. The remainder CB is a proper part. Make a copy of CB and map it from A onto AB. If the copy extends indefinitely, it covers the whole AB, giving a one-to-one correspondence between the whole and a proper part. That contradicts the whole-part axiom, the whole is greater than its proper part. If instead the copy stops after a finite amount, then CB is finite; together with the finite AC, the whole AB is finite, contradicting the assumption that AB is actually infinite. Since one of these two cases must hold, actual mathematical infinity is impossible. Modern set theory rejects the first horn's axiom for infinite sets.

## [09:46] Active recall: What is Avicenna’s whole–part axiom, and why does he acc  
`recall` · 14 words · est. 6 s

**Question:** What is Avicenna’s whole–part axiom, and why does he accept it for mathematical objects?

*Model answer (revealed after the thinking pause):* A whole is greater than each of its proper parts. Zarepour argues Avicenna grounds this in a literalist ontology: mathematical objects are properties of material or imagined magnitudes, and for such wholes a part being equal to the whole is unintelligible. Modern set theory abandons this axiom for infinite sets.

## [09:52] Answer: What is Avicenna’s whole–part axiom, and why does he accep  
`recall` · 35 words · est. 14 s

Recall: the whole is greater than its proper part — and Avicenna thinks mathematical objects inherit that feature from the magnitudes they are abstracted from. Modern set theory drops the axiom for infinite sets instead.

## [10:06] Synthesis: correspondence before Cantor  
`synthesis` · 164 words · est. 66 s
*Concepts:* actual-infinity, potential-infinity, bijection, whole-part-inequality, mathematical-finitism
*Visual equation:* `\mathbb{N} \leftrightarrow 2\mathbb{N}, \qquad \mathbb{N} \leftrightarrow \mathbb{N}\setminus\{1\}`

Let us bring the lecture together. Avicenna accepts potential infinity: numbers can always be increased and magnitudes extended or divided; but he rejects actual infinity for magnitudes, numbers, and ordered collections. His main argument, the Mapping Argument, uses one-to-one correspondence, borrowed from Euclid, to compare sizes that cannot be counted or measured. Removing a finite initial piece from an infinite whole leaves a proper part; mapping a copy of that part onto the whole yields a dilemma: either the part corresponds to the whole, violating the whole-part axiom, or the copy stops after finitely many steps, making the whole finite. Both alternatives contradict a premise, so actual infinity is impossible. Zarepour shows that Avicenna anticipates the Dedekind property of infinite sets and uses correspondence as a size criterion, but combines it with an ontology and whole-part principle that modern set theory abandons. The argument remains a sharp lens on the difference between potential and actual infinity, and on the surprising power of one-to-one pairing.

- **Prerequisites:** Make sure you can explain what a bijection is and why the evens can be paired with all natural numbers. Then the argument is easy to reconstruct.
