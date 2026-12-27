# Memeticism, Memæsis, and Soul Fragments: Identity in the Information Age

**Book:** `introduction-to-memeticism`  
**Lecture:** `memetics-and-identity`  
**Chapter:** `memetics-and-identity`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1528 · **Estimated narration time:** 10 min at 150 wpm

> A critical lecture on the first three sections of Introduction to Memeticism: memeticism as a practice of identity formation, the philosopher's meme, memæsis as transformative imitation, and soul fragments as a speculative picture of the composite self.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] A speculative philosophy of identity and memes  
`opening` · 121 words · est. 48 s
*Visual equation:* `\text{memeticism} \Rightarrow \text{identity work}`
*Interactive visual:* `InteractiveEquation`

Introduction to Memeticism is a short, self-published essay that treats memes not just as internet jokes but as active materials out of which people build their identities. Its first three sections introduce memeticism, the philosopher's meme, memæsis, and soul fragments. The essay is evocative and deliberately esoteric. It is not a peer-reviewed empirical study, and its central terms are proposals rather than settled science. In this lecture we reconstruct those ideas charitably, give them precise mathematical models where we can, and then ask where the metaphor outruns the evidence. Our goal is neither devotion nor dismissal. A speculative system can contain real insight about how selves are assembled from borrowed culture while still failing as an explanation of culture or consciousness.

- **Prerequisites:** We use only ratios, expected values, and geometric series, all derived here. Keep two questions in mind throughout: what is being claimed descriptively, and what is being claimed metaphorically or metaphysically?

## [00:48] Memeticism versus the science of memetics  
`intuition` · 150 words · est. 60 s
*Visual equation:* `\text{meme}: \text{replicator} \longrightarrow \text{material for self-formation}`

Start with the word meme. Richard Dawkins coined it in 1976 for a unit of cultural transmission, analogous to a gene: a tune, an idea, a phrase or a fashion that copies itself from mind to mind. The analogy is powerful, but even its defenders disagree about what a meme is and how faithfully it copies. We can separate three claims. First, cultural items spread, vary and are selected: that is well supported. Second, they behave enough like genes to justify a general science of memetics: that is contested. Third, one can deliberately use memes as tools for self-transformation and for propagating a philosophy. That third claim is the essay's distinctive move, which we call memeticism. Picture a mind as a workshop rather than a warehouse: cultural material arrives, gets taken apart with the tools already present, is rebuilt, and may be passed on for someone else to rebuild again.

- **Notation:** A meme in the replicator sense is any cultural element whose variants differ in how readily they are copied, remembered, enacted and passed on. Memetics is the contested research programme that studies such items by analogy with genes.
- **Why does this work?:** Memeticism shifts from explanation to practice: work with memes to become who you want to be. That is a normative stance, not an experimental finding.

## [01:48] The philosopher's meme as a compressed catalyst  
`rigor` · 129 words · est. 52 s
*Visual equation:* `m^{*}: \text{compression} + \text{generativity} + \text{transformation} + \text{propagation}`

The first section is titled Memetic Philosopher's Stone, Philosopher's Meme. The alchemical image is deliberate: a compact cultural object transmutes ordinary attention into a transformed outlook. We can identify four traits the idea needs. Compression: a complex orientation condensed into a memorable carrier. Generativity: the recipient can generate new judgments and actions in unfamiliar situations. Transformation: the carrier changes self-understanding or way of life, not just the stock of trivia. Propagation: it travels without coercive institutions to keep it alive. The hard question is what makes it philosophical rather than propagandistic. A cult slogan can transform a person dramatically. A better criterion is that a philosopher's meme invites the recipient to re-derive, test and criticise the stance it carries, rather than merely mimicking the emotional posture of its originator.

- **Example:** A slogan, an argument, and a philosopher's meme differ in how they balance compression, generative power and openness to criticism. A slogan mobilises; an argument justifies; the ideal philosopher's meme seeds reasoning.
- **Why does this work?:** The alchemical image of a philosopher's stone is illuminating as a metaphor and misleading as a mechanism. A compact carrier does not contain the transformation; it triggers work in a prepared recipient.

## [02:40] Memæsis: imitation that reconstructs  
`rigor` · 124 words · est. 50 s
*Visual equation:* `\text{memæsis}: \text{exposure} \to \text{attention} \to \text{interpretation} \to \text{adoption} \to \text{re-expression}`
*Interactive visual:* `InteractiveEquation`

The second section introduces memæsis, a blend of meme and the Greek word mimesis, meaning imitation, with an archaic ligature that gives it an alchemical flavour. The term names the full cycle through which cultural material passes: exposure, attention, interpretation, adoption into the self, re-expression, and retransmission. Unlike the strict replicator picture, memæsis stresses that the recipient reconstructs what arrives rather than making a photocopy. At every stage something is gained and something is lost. This matches the cognitive-anthropological idea that cultural stability comes from minds being disposed to reinvent similar forms, not from flawless copying. Read charitably, memæsis is a poetic name for that constructive cycle. Read uncharitably, it is a new word for ordinary learning, imitation and internalisation, dressed in deeper-sounding clothing.

- **Notation:** Memæsis is the essay's coinage from meme and the Greek mimesis, imitation. Unlike a strict replicator picture, it treats the receiver as actively re-performing and transforming what is received.
- **Proof:** In cognitive anthropology, cultural transmission is often modelled as an attraction to psychologically appealing forms rather than exact copying. People reinvent a nearby version each time they remember, retell or enact an idea.

## [03:29] The reproduction number of a meme  
`rigor` · 142 words · est. 57 s
*Visual equation:* `R_0 = n \cdot a \cdot s, \qquad S = \frac{1}{1-R_0} \text{ for } R_0 < 1`

To reason about memæsis we need a model simple enough to compute with. Suppose one host produces n exposures to other minds. Each exposure is adopted with probability a and, conditional on adoption, re-shared with probability s. Then the basic reproduction number, R zero, is n times a times s: the expected number of secondary hosts from one host. In the simplest branching approximation, the expected number of hosts in generation g is R zero raised to g. Summing over all generations gives one plus R zero plus R zero squared and so on. Below threshold that geometric series equals one over one minus R zero. Above threshold the expected total grows without bound in an unlimited population. The critical value is R zero equals 1. Keep in mind what the model leaves out: finite populations, network clustering, competition and platform algorithms.

- **Notation:** n is the number of exposures per host, a is the probability an exposure is adopted, and s is the probability an adopter re-transmits. R zero is the expected number of secondary hosts from one host.
- **Proof:** In the independent branching approximation, expected hosts in generation g equal R zero to the g. Summing over all generations gives a geometric series, which equals 1 over 1 minus R zero when R zero is below 1, and diverges at or above 1.

## [04:26] Worked example: the catchy slogan and the demanding idea  
`example` · 156 words · est. 62 s
*Visual equation:* `R_{0,A} = 20 \times 0.5 \times 0.2 = 2.0, \qquad R_{0,B} = 20 \times 0.6 \times 0.05 = 0.6`

Let us compare two variants. Variant A is a catchy, shallow slogan. It gets 20 exposures per host, is adopted with probability 0.5, and is shared with probability 0.2. Multiplying, 20 times 0.5 is 10, and 10 times 0.2 is 2. So R zero for A is 2, above the threshold: expected generation sizes grow while susceptible hosts remain. Variant B is a demanding philosophical formulation. It also gets 20 exposures, and is adopted even more readily, with probability 0.6. But it is shared only with probability 0.05. Multiplying, 20 times 0.6 is 12, and 12 times 0.05 is 0.6. Below threshold, the expected total number of hosts including the first is one over one minus 0.6, or 2.5. B is adopted more readily per exposure, yet spreads far less because adoption without re-expression is a private conviction, not a cultural lineage. Remember too that finite networks and feedback from algorithms can overturn this simple arithmetic.

- **Example:** Variant A has 20 exposures, adoption 0.5, sharing 0.2, so R zero is 2. Variant B has 20 exposures, adoption 0.6, sharing 0.05, so R zero is 0.6 and the expected total hosts is 1 over 1 minus 0.6, which is 2.5.
- **Why does this work?:** Adoption is higher for B, but retransmission is four times lower. Memæsis is bottlenecked by every stage, and transmission fitness is not the same as quality or truth.

## [05:28] Soul fragments and the composite self  
`misconception` · 163 words · est. 65 s
*Visual equation:* `N_{\mathrm{eff}} = \frac{1}{\sum_i w_i^2}`

The third section turns to the receiver. If memes enter minds and are transformed, what do they leave behind? The essay answers with soul fragments: internalised cultural material carrying a trace of its origin and a felt place in one's identity. The phrase can be read in three registers. Metaphysically, it suggests a literal piece of another soul transmitted through a meme; that has no agreed mechanism and no empirical support. Psychologically, it points to an internalised value, story or schema with affective weight, which is a tractable research question. Rhetorically, it names a real experience, like hearing a parent's judgement in your own inner voice. We can model composition with weights on fragments. A standard diversity measure is the effective number of fragments: one divided by the sum of squared weights. It equals the number of fragments when all are equal and approaches one when a single fragment dominates. That model describes salience; it does not prove there is any soul substance.

- **Why does this work?:** A soul fragment is best read psychologically as internalised cultural material with affective weight and a perceived origin. Read literally as a piece of another person's soul, it has no empirical support and no testable mechanism.
- **Example:** With five fragments, a dominant weight of 0.6 and the rest split equally at 0.1 each, the sum of squared weights is 0.40 and the effective number of fragments is 2.5.

## [06:33] What empirical research actually studies  
`research` · 134 words · est. 54 s
*Visual equation:* `\text{cultural evolution} \;\neq\; \text{soul metaphysics}`

Academic research studies pieces of this picture without the metaphysical vocabulary. Cultural evolution and dual-inheritance theory model biased copying, conformity, prestige and ecological factors, and test predictions against cross-cultural data. Cognitive anthropology studies how psychological attraction shapes which representations survive. Network science distinguishes simple contagion, where one exposure may suffice, from complex contagion, where repeated reinforcement is needed. On the identity side, psychology studies narrative identity, self-concept clarity and the difference between introjected regulation, where I adopt a value under pressure, and integrated regulation, where I have reflected on it and made it my own. Philosophers and sociologists from Ricoeur to Mead and Bourdieu describe the self as assembled through language, stories and internalised others. These programmes are contestable, but each offers mechanisms, measures and falsifiable predictions. Soul fragments as literal essence offer none.

- **AI / research connection:** Digital trace data and large language models now let researchers observe how memes and framings mutate across platforms at scale, while raising ethical questions about manipulation and measurement validity.
- **Prerequisites:** Adjacent research programmes include cultural evolution and dual-inheritance theory, Sperber's epidemiology of representations, network models of simple and complex contagion, and psychological work on narrative identity and value internalisation.

## [07:27] Active recall: the transmission threshold  
`recall` · 32 words · est. 13 s

**Question:** A meme variant gets 30 exposures per host, is adopted with probability 0.2, and is shared with probability 0.25. What is its reproduction number, and what does that value mean?

*Model answer (revealed after the thinking pause):* The reproduction number is 30 times 0.2 times 0.25, which equals 1.5. Because it exceeds 1, the simplified branching model puts the variant in the supercritical regime: expected generation sizes grow while susceptible hosts remain, although a real finite network may still contain it.

- **Example:** Multiply exposures, adoption probability and share probability: 30 times 0.2 is 6, and 6 times 0.25 is 1.5.

## [07:40] Answer: one and a half secondary hosts  
`recall` · 96 words · est. 38 s

The reproduction number is 1.5. Thirty exposures times 0.2 adoption gives 6 adopters per host, and 6 times 0.25 sharing gives 1.5 secondary hosts. Because 1.5 is above 1, each host replaces itself more than once on average, so expected generation sizes grow in an unlimited population. The common mistakes are to report 6, forgetting the sharing step, or to multiply only the two probabilities and get 0.05. Remember the interpretation is limited: R zero is a model summary under assumptions of independence and unlimited susceptible hosts, not a guarantee that any particular outbreak will succeed.

- **Why does this work?:** The threshold R zero equals 1 separates subcritical chains, whose expected total in the simple model is finite, from supercritical regimes of expected growth.

## [08:18] Active recall: effective number of fragments  
`recall` · 31 words · est. 12 s

**Question:** In the weighted-fragment model, if there are five fragments and the dominant fragment carries share 0.6 with the rest split equally, what is the effective number of fragments?

*Model answer (revealed after the thinking pause):* The four smaller fragments each carry 0.1. The sum of squared weights is 0.36 plus four times 0.01, which is 0.40. The effective number is one divided by 0.40, or 2.5.

- **Notation:** The effective number is the reciprocal of the sum of squared weights. Equal weights over five fragments would give 5; concentration lowers the effective number.

## [08:31] Answer: two and a half effective fragments  
`recall` · 96 words · est. 38 s

The remaining weight is 0.4, divided equally among four smaller fragments gives 0.1 each. Squaring and summing gives 0.6 squared, which is 0.36, plus four times 0.1 squared, which is 0.04, for a total of 0.40. One divided by 0.40 is 2.5. So although five fragments are present, the composition behaves like two and a half equally weighted fragments because one dominates. Reporting 5 assumes equal weights; reporting the reciprocal of the dominant share, about 1.67, ignores the smaller fragments. Remember that this is a toy summary of salience, not a measurement of any soul substance.

## [09:09] Synthesis: insight and overreach in memeticism  
`synthesis` · 154 words · est. 62 s
*Visual equation:* `R_0 = n a s, \qquad N_{\mathrm{eff}} = \frac{1}{\sum_i w_i^2}`

Let us bring the lecture together. The essay's first three sections offer a vocabulary for something real: selves are partly assembled from cultural material that is borrowed, transformed and weighted differently over time. Memeticism turns that observation into a practice. The philosopher's meme names the aspiration that a compact carrier can transmit a whole orientation, judged along independent axes of transmissibility, generativity, fidelity and normative quality. Memæsis names the constructive cycle of uptake and re-expression, captured by a reproduction number of exposures times adoption times sharing, with a critical threshold at one. Soul fragments name the internalised pieces that feel like parts of the self, summarised by an effective-number index. The insight is phenomenological and practical. The overreach is to treat vivid names as a validated metaphysics, to conflate spread with truth, or to suppose that a model verifies soul fragments. The right posture is appreciative of the questions and sceptical of the ontology.

- **Prerequisites:** Be able to distinguish descriptive cultural transmission, the essay's practical identity work, and its metaphysical soul vocabulary. Only the first two connect cleanly to testable questions.
- **Why does this work?:** The models show what a speculative vocabulary would need in order to become empirical: operational definitions, explicit mechanisms, and predictions that could fail.
