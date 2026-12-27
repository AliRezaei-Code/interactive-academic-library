# Boolean Logic from the Ground Up: Formulae, Structural Induction, and the First Proofs

**Book:** `mathematical-logic-tourlakis`  
**Lecture:** `boolean-logic-beginnings`  
**Chapter:** `boolean-logic-beginnings`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1414 · **Estimated narration time:** 9 min at 150 wpm

> A lecture on the opening section of Tourlakis's Boolean Logic: strict formula syntax, complexity and structural induction, unique readability, recursive definitions on formulae, and the first Hilbert-style proofs with Leibniz and Equanimity.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Before truth comes syntax  
`opening` · 116 words · est. 46 s
*Interactive visual:* `InteractiveEquation`

Boolean logic usually begins with truth tables, but formal logic begins earlier, with the question of which strings of symbols are formulas at all. In this lecture we follow the opening section of Tourlakis's Mathematical Logic. We build the Boolean language from its alphabet, define well formed formulas by an inductive construction, measure their complexity, and prove properties of every formula by structural induction. Then we step into the proof calculus, where lines of a proof are justified by syntactic rules rather than by appeals to meaning. By the end you should be able to parse a formula, count its symbols and connectives, explain why its decomposition is unique, and distinguish a theorem from a metatheorem.

## [00:46] Formulas are strict recipes  
`intuition` · 125 words · est. 50 s

Picture a very strict kitchen notation. An atom, such as p, q, the constant top, or the constant bot, is a finished ingredient. From one finished formula A we may form the negation wrapper open parenthesis, not, A, close parenthesis. From two finished formulas A and B we may form a binary compound by placing an opening parenthesis, A, one of the four binary connectives, B, and a closing parenthesis. Nothing else counts as a formula. Every compound formula therefore carries its own pair of outer parentheses, and the reason is simple: those parentheses record where the recipe for that formula begins and ends. If we drop them, the string can be read in more than one way, and a formal language cannot tolerate that.

## [01:36] Complexity and structural induction  
`rigor` · 119 words · est. 48 s
*Visual equation:* `c(p)=0,\quad c((\neg B))=c(B)+1,\quad c((B\circ C))=c(B)+c(C)+1`

Define the complexity of a well formed formula recursively. Atoms have complexity zero. A negation adds one to the complexity of its subformula, and a binary compound adds one plus the complexities of both subformulas. Because the immediate subformulas always have strictly smaller complexity, we may prove a property of every formula by structural induction. There are three things to check. First, the property holds for every atomic formula. Second, whenever the property holds for B, it holds for the negation of B. Third, whenever the property holds for both B and C, it holds for the compound formed from B, a binary connective, and C. If those three checks succeed, the property holds for every well formed formula.

- **Notation:** The complexity c(A) is the number of connective occurrences in A. Atoms have complexity zero, a negation adds one, and a binary connective adds one plus the complexities of its two subformulas.
- **Proof:** Structural induction has three obligations: prove the property for every atom, prove it is preserved by the negation step, and prove it is preserved by each binary step from the property for both immediate subformulas.

## [02:24] Bracket balance and unique readability  
`rigor` · 135 words · est. 54 s
*Visual equation:* `d(A)=\#_L(A)-\#_R(A)=0`

A first application of structural induction proves bracket balance. Let d of A be the number of left parentheses minus the number of right parentheses in A. Atoms contain no parentheses, so d is zero. Wrapping a formula in a negation adds one left and one right parenthesis, so the difference is unchanged. A binary compound also adds one left and one right parenthesis around its two subformulas, so again the difference is the sum of two zeros. Hence every formula is balanced. A slightly stronger claim says that every proper nonempty prefix has strictly more left parentheses than right ones. That excess is what proves unique readability: a formula can never be a proper prefix of another formula, so comparing symbols from the left recovers the main connective and both subformulas without any ambiguity.

- **Proof:** For an atom both bracket counts are zero. For a negation, one left and one right parenthesis are added around B. For a binary compound, one left and one right parenthesis are added around B, the connective, and C. Each case reduces to the induction hypothesis.
- **Why does this work?:** Beyond balance, every proper nonempty prefix of a formula has strictly more left than right parentheses. That excess prevents one formula from being a proper prefix of another, which forces a unique main connective and unique immediate subformulas.

## [03:18] Two rules and a proof sequence  
`rigor` · 136 words · est. 54 s
*Visual equation:* `\dfrac{A\equiv B}{C[p:=A]\equiv C[p:=B]} \qquad \dfrac{A \quad A\equiv B}{B}`

Now we add proofs. The calculus has axiom schemata, which are patterns that become axioms whenever formulas are substituted for their metavariables, and exactly two inference rules. The Leibniz rule says that from an equivalence between A and B, you may write down an equivalence between C with p replaced by A and C with p replaced by B, for any formula C and any variable p. The Equanimity rule says that from A and from A equivalent to B, you may write down B. A proof from a set Gamma of hypotheses is a finite sequence of formulas in which every line is an axiom instance, a member of Gamma, or a consequence of earlier lines by one of these two rules. A theorem from Gamma is any formula that appears in such a proof.

- **Proof:** A proof from a set Gamma of hypotheses is a finite sequence of formulas. Each line is either an axiom instance from the schemata, a hypothesis from Gamma, or a line obtained from earlier lines by Leibniz or by Equanimity.
- **Notation:** The turnstile is not a Boolean connective. The expression Gamma proves A is a metatheorem stating that some finite Gamma-proof contains A.

## [04:12] Parsing and checking a formula  
`example` · 138 words · est. 55 s
*Visual equation:* `L=4b+3n+1, \qquad c(A)=b+n, \qquad a=b+1`
*Interactive visual:* `InteractiveEquation`

Let us work through a concrete formula. Take A equal to the string open parenthesis, open parenthesis, p implies open parenthesis not q close parenthesis, close parenthesis, or, open parenthesis, r equivalent bot, close parenthesis, close parenthesis. The outermost connective is or, so the two immediate subformulas are p implies not q, and r equivalent bot. There are three binary connectives and one negation, so the complexity is four. There are four atoms, namely p, q, r, and bot. Each compound formula contributes one pair of parentheses, so there are four pairs. Counting four atoms, four connectives, and eight parenthesis symbols gives sixteen symbols in total. The general shortcut is that with b binary connectives and n negations, a formula has b plus one atoms, complexity b plus n, and length four b plus three n plus one.

- **Example:** Take A = ((p implies (not q)) or (r equivalent bot)). It has three binary connectives, one negation, four atoms, complexity four, four pairs of parentheses, and sixteen symbols in total.

## [05:07] Theorems are not metatheorems  
`misconception` · 127 words · est. 51 s

A common confusion is to treat proof and truth table as two notations for the same calculation, and to treat the turnstile as just another connective. That cannot be right. Truth values live outside the Boolean language, and the turnstile is not one of the symbols of the alphabet. In a statement that Gamma proves A, the theorem is A itself; the whole statement is a metatheorem, a claim about the existence of a finite proof. At this stage no truth table has justified any line of a proof. Later, soundness will show that every provable formula is true in every state, and Post's completeness theorem will show that every tautology is provable. Those are deep results connecting two independently defined worlds, not definitions that identify them.

- **Why does this work?:** Truth tables are semantic calculations in the metatheory. A proof is a syntactic sequence. Soundness and completeness are the separate theorems that connect the two.
- **Notation:** A formula, a theorem, and a metatheorem are three different kinds of object. The theorem is the formula near the end of a proof; the metatheorem is the claim that such a proof exists.

## [05:58] Why proof checkers care about syntax  
`research` · 115 words · est. 46 s

These ideas are not museum pieces. Modern proof assistants such as Coq, Isabelle, and Lean are built around inductive syntax, recursive definitions on that syntax, and induction principles that mirror structural induction. The kernel of such a system checks only rule applications; it never asks whether a step seems reasonable. Every parser and type checker depends on unique readability, because if a string had two parses, accepting it would depend on an invisible choice. Automated reasoning uses the same architecture at a different scale. Resolution and SAT solvers transform Boolean formulas into syntactic normal forms, and the soundness and completeness theorems are what let engineers trust a machine-generated refutation as a conclusion about truth assignments.

- **AI / research connection:** Proof assistants such as Coq, Isabelle, and Lean represent syntax as inductive data types and metatheorems as recursive proofs. Unique readability and structural recursion are the core of every parser and type checker.
- **Proof:** Resolution and SAT solvers manipulate syntactic clause forms. Their usefulness rests on soundness and completeness results showing that a syntactic refutation matches a semantic fact about truth assignments.

## [06:44] Active recall: why unique readability matters  
`recall` · 26 words · est. 10 s

**Question:** Why is unique readability needed before we can define a function on well formed formulas by recursion on their structure?

*Model answer (revealed after the thinking pause):* Each compound formula must have exactly one top-level decomposition so that there is one case to apply and unique immediate subformulas whose function values are well defined; otherwise different parses could assign different values to the same string.

## [06:54] Answer: one decomposition, one value  
`recall` · 117 words · est. 47 s

A recursive definition on formulas works by specifying the value on atoms and then giving one rule for a negation and one rule for each binary connective. If a string could be decomposed in two different ways, the clauses might produce two different values for the same formula, so the purported function would not be well defined. Unique readability rules that out. It says every compound formula has exactly one main connective and unique immediate subformulas. Because those subformulas have smaller complexity, the recursion terminates and yields a single value. That is precisely what happens when we define substitution, when we collect the variables of a formula, and when we compute a truth value under a state.

## [07:41] Active recall: theorem or metatheorem  
`recall` · 26 words · est. 10 s

**Question:** In the statement that Gamma proves A, which object is the theorem, and what kind of claim is the whole statement?

*Model answer (revealed after the thinking pause):* The formula A is the theorem because it appears in a finite Gamma-proof; the whole statement that Gamma proves A is a metatheorem in the metalanguage, not a formula of Boolean logic.

## [07:52] Answer: A is the theorem, the claim is a metatheorem  
`recall` · 108 words · est. 43 s

The theorem is the formula A, because being a Gamma-theorem means occurring somewhere in a finite Gamma-proof. The expression Gamma proves A is a metatheorem. It speaks about the proof system and asserts that a finite sequence of formula lines exists in which every line is an axiom instance, a hypothesis from Gamma, or a result of applying Leibniz or Equanimity to earlier lines. The turnstile is a metalinguistic symbol, not a Boolean connective, so the whole expression is not a well formed formula. Confusing the two levels leads to circular arguments, because a proof must be accepted on its syntax alone until soundness and completeness are proved.

## [08:35] Synthesis: three layers of Boolean logic  
`synthesis` · 126 words · est. 50 s
*Visual equation:* `A ::= p \mid \bot \mid \top \mid (\neg B) \mid (B\circ C), \qquad \Gamma\vdash A \text{ is a metatheorem about WFFs}`

Let us gather the three layers. The syntactic layer supplies the alphabet and the inductive clauses that generate well formed formulas. The structural layer supplies complexity, induction on complexity, and unique readability, which together justify recursive definitions such as substitution and truth evaluation. The proof layer supplies axiom schemata plus Leibniz and Equanimity, together with finite annotated proof sequences and the relation between hypotheses and theorems. Keep syntax and semantics separate: the constants top and bot sit inside formulas, while truth values live in the metatheory; the turnstile expresses provability and is never a connective. In the next sections of the chapter these foundations support equational proof layouts, derived rules, the deduction theorem, soundness, and Post's completeness theorem, where the syntactic and semantic pictures finally meet.

- **notes:** Syntax gives the strings, complexity and unique readability justify reasoning about all strings, and the calculus defines proof independently of truth. Soundness and completeness are the later bridge between the syntactic and semantic sides.
