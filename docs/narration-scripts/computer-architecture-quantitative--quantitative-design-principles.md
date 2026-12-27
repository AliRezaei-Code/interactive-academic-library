# Quantitative Principles of Computer Design

**Book:** `computer-architecture-quantitative`  
**Lecture:** `quantitative-design-principles`  
**Chapter:** `quantitative-design-principles`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1526 · **Estimated narration time:** 10 min at 150 wpm

> A lecture on the quantitative foundations of computer architecture: CPU time as instructions times CPI divided by clock frequency, Amdahl's law and its ceiling, dynamic power and voltage scaling, and the traps of MIPS and careless averaging.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why architecture needs arithmetic  
`opening` · 124 words · est. 50 s
*Concepts:* cpu-time, performance-metric
*Interactive visual:* `InteractiveEquation`

Computer architecture is often described as the art of compromise, but a compromise only becomes engineering when the trade-offs can be measured. Every design choice spends a finite budget of time, silicon area, and electrical power. In this lecture we build the measuring instruments that Chapter One of Hennessy and Patterson's Computer Architecture, A Quantitative Approach supplies. We will ask three questions. How long does a program actually take? How much faster can it become if only one part of the system is improved? And what does that speed cost in power? Along the way we will meet a simple identity for execution time, a famous ceiling called Amdahl's law, the equation for dynamic power, and several benchmark traps that mislead even experienced engineers.

- **Why does this work?:** Architecture is a quantitative discipline because every design choice spends a finite budget of time, silicon area, and electrical power. The formulas in this lecture turn vague claims about being faster into checkable statements about execution time and cost.

## [00:49] Three factors multiply into time  
`intuition` · 143 words · est. 57 s
*Concepts:* cpu-time, cpi
*Visual equation:* `T_{\text{CPU}} = IC \times CPI \times T_{\text{clk}}`

Think about what happens while a processor runs a program. The program executes some number of instructions. Each instruction takes some number of clock cycles on average. And each clock cycle lasts a certain amount of time, the reciprocal of the clock frequency. Multiply instructions by cycles per instruction and you get total cycles. Multiply total cycles by seconds per cycle and the cycle unit cancels, leaving seconds. So execution time equals instruction count times cycles per instruction divided by clock frequency. The beauty of this decomposition is that each factor belongs to a different part of the design. The algorithm and compiler influence how many instructions run. The microarchitecture and the instruction mix determine cycles per instruction. The circuit technology and pipeline depth determine the clock frequency. If you change only the clock, you have changed only one factor out of three.

- **Example:** A program executes two billion instructions at an average of one and a half cycles per instruction on a three gigahertz clock. That is three billion cycles, and dividing by three billion cycles per second gives exactly one second.

## [01:46] Deriving the CPU-time identity and averaging CPI  
`rigor` · 161 words · est. 64 s
*Concepts:* cpu-time, cpi
*Visual equation:* `T_{\text{CPU}} = \frac{IC \times CPI}{f}, \qquad CPI = \sum_i f_i \, CPI_i`

Let us state the derivation precisely. Let f be the clock frequency in cycles per second, and let the clock period be one divided by f. Suppose the program executes IC instructions, and let CPI be the average number of clock cycles per instruction. Total cycles equal IC times CPI. Multiplying by the clock period gives execution time equal to IC times CPI divided by f. This identity is exact because CPI is defined as total cycles divided by instruction count. The useful interpretation comes when we write CPI as a weighted average over instruction classes. If fraction f sub i of executed instructions belong to class i, and each class costs CPI sub i cycles, then the average CPI is the sum of f sub i times CPI sub i. An optimization that speeds up a rare instruction class barely moves this average. The factor that matters is the frequency with which the expensive class actually occurs in dynamic execution.

- **Proof:** The clock period is one over the frequency, so multiplying a cycle count by the clock period converts cycles to seconds. The identity is exact once CPI is defined as total cycles divided by instruction count.

## [02:51] A 2 gigahertz design beats a 3 gigahertz design  
`example` · 153 words · est. 61 s
*Concepts:* cpu-time, performance-metric
*Visual equation:* `T_A = \frac{3.0 \times 10^9 \times 1.2}{2.0 \times 10^9} = 1.8\ \text{s}`

Here is a worked comparison. Two designs execute the same three billion instructions. Design A runs at two gigahertz with an average CPI of one point two. Multiplying three billion by one point two gives three point six billion cycles, and dividing by two billion cycles per second gives one point eight seconds. Design B runs at three gigahertz with an average CPI of two point zero, because its deeper pipeline suffers more stalls. Three billion times two is six billion cycles, and dividing by three billion cycles per second gives two seconds. Design A wins. Design B has a fifty percent higher clock rate, but it needs sixty-seven percent more cycles, and that outweighs the clock advantage. The speedup of A over B is two divided by one point eight, about one point one one, or roughly eleven percent. Never compare clock rates without checking what happens to CPI and instruction count.

- **Example:** Design A runs at 2.0 gigahertz with CPI 1.2. Design B runs at 3.0 gigahertz with CPI 2.0. Both execute 3.0 billion instructions. A finishes in 1.8 seconds; B finishes in 2.0 seconds.

## [03:52] Amdahl's law and the untouched remainder  
`rigor` · 175 words · est. 70 s
*Concepts:* amdahls-law
*Visual equation:* `S_{\text{overall}} = \frac{1}{(1-p) + p/s}`
*Interactive visual:* `InteractiveEquation`

Now suppose only one part of the program is improved. Let p be the fraction of the original execution time spent in that part, and let s be the local speedup of that part alone. Split the original time T into an untouched part, one minus p times T, and an enhanced part, p times T. After the improvement, the enhanced part takes p times T divided by s, while the untouched part still takes one minus p times T. Add them and divide the original time by the new time. The original time cancels, leaving overall speedup equal to one divided by the quantity one minus p plus p divided by s. This is Amdahl's law. As s grows without bound, p divided by s tends to zero, so the speedup approaches one divided by one minus p. That finite ceiling is set entirely by the untouched remainder. If eighty percent of the time is accelerated, then even an infinitely fast accelerator leaves twenty percent untouched, and the overall speedup can never exceed five.

- **Notation:** The fraction p is the share of the original execution time spent in the part being improved. It is a time fraction, not a fraction of source lines. The symbol s is how many times faster that part becomes.

## [05:02] MIPS and clock rate are not speed  
`misconception` · 144 words · est. 58 s
*Concepts:* performance-metric
*Visual equation:* `\text{MIPS} = \frac{f}{CPI \times 10^6}`

A common misconception is that a higher clock rate, or a higher MIPS rating, always means a faster machine. Consider two machines running the same workload. Machine A executes one billion instructions at CPI one on a one gigahertz clock, finishing in one second and reporting one thousand MIPS. Machine B executes ten billion instructions at CPI one half on a two gigahertz clock. It finishes in two and a half seconds, yet its MIPS rating is four thousand. Machine B advertises four times the MIPS and is two and a half times slower. MIPS rewards instruction-set inflation and ignores how many instructions a task needs. Clock rate has a similar problem: it measures cycles per second, while execution time depends on how many cycles the program needs. A performance claim is meaningful only when tied to a workload, a metric, and a baseline.

- **Why does this work?:** MIPS counts instructions per second, not work per second. A machine with a simpler instruction set executes more instructions for the same task, so higher MIPS can go with slower programs.

## [06:00] Power and the end of free frequency scaling  
`research` · 140 words · est. 56 s
*Concepts:* dynamic-power
*Visual equation:* `P_{\text{dyn}} = \alpha C V^2 f`

Power is the constraint that reshaped modern architecture. Dynamic power equals alpha times capacitance times supply voltage squared times clock frequency. Each switching event charges and discharges circuit capacitance, and the energy is proportional to voltage squared. Increasing the frequency performs those switching events more often each second. Lowering voltage saves power quadratically, which is why voltage scaling drove decades of progress. But lowering voltage eventually makes transistors leak and switch unreliably. When leakage and heat extraction made further voltage scaling impractical, engineers could no longer simply raise frequency every generation. That slowdown is often called the end of Dennard scaling. The response was to add cores, widen vectors, and build specialized processors, all aiming at more performance per watt rather than raw clock speed. Amdahl's law still applies to those parallel designs, because any serial fraction remains a ceiling.

- **AI / research connection:** Modern accelerators for machine learning are shaped by this arithmetic. Lowering numerical precision saves energy per operation, and specialized datapaths trade flexibility for throughput within a fixed power budget specified as performance per watt.

## [06:56] Voltage halved, frequency doubled  
`example` · 139 words · est. 56 s
*Concepts:* dynamic-power
*Visual equation:* `P' = \alpha C \left(\frac{V}{2}\right)^2 (2f) = \frac{1}{2} P`

Let us check a concrete power calculation. Suppose the activity factor is zero point two, the switched capacitance is two nanofarads, the supply voltage is one volt, and the clock frequency is two gigahertz. Dynamic power is zero point two times two times ten to the minus nine farads times one volt squared times two times ten to the ninth cycles per second, which equals zero point eight watts. Now halve the supply voltage and double the frequency. The voltage squared factor falls to one quarter, while frequency doubles, so the net factor is one half. The new dynamic power is zero point four watts. The quadratic voltage term wins over the linear frequency gain. This is why architects chase lower voltage and lower switched capacitance, and why they treat frequency increases as expensive once voltage cannot drop proportionally.

- **Example:** With activity factor 0.2, capacitance 2 nanofarads, voltage 1 volt, and frequency 2 gigahertz, dynamic power is 0.8 watts. Halving voltage to 0.5 volts while doubling frequency to 4 gigahertz gives 0.4 watts.

## [07:51] Active recall: the CPU-time decomposition  
`recall` · 19 words · est. 8 s
*Concepts:* cpu-time, cpi

**Question:** Active recall. Write the CPU-time identity and explain which part of the system influences each of its three factors.

*Model answer (revealed after the thinking pause):* Execution time equals instruction count times cycles per instruction divided by clock frequency. Instruction count comes from the algorithm, compiler, and instruction set. Cycles per instruction comes from the microarchitecture and instruction mix. Clock frequency comes from circuit technology and pipeline design. Because the factors multiply, improving one does not guarantee proportional improvement in time.

## [07:59] Answer: instructions, cycles per instruction, frequency  
`recall` · 78 words · est. 31 s
*Concepts:* cpu-time

The identity is execution time equals instruction count times cycles per instruction divided by clock frequency. Instruction count is shaped by the algorithm, compiler, and instruction set. Cycles per instruction is the average over the instruction mix and reflects the microarchitecture, pipeline depth, and memory stalls. Clock frequency reflects circuit technology and pipeline design. Because the three factors multiply, a higher clock can be undone by a higher CPI, and a simpler instruction set can raise instruction count.

## [08:30] Active recall: Amdahl's law for eighty percent  
`recall` · 28 words · est. 11 s
*Concepts:* amdahls-law

**Question:** Active recall. State Amdahl's law, then compute the overall speedup when eighty percent of execution time is sped up by a factor of eight, and state the ceiling.

*Model answer (revealed after the thinking pause):* Overall speedup equals one divided by the quantity one minus p plus p divided by s. With p equal to 0.8 and s equal to 8, the new time fraction is 0.2 plus 0.1, which is 0.3, so the overall speedup is one over 0.3, about 3.33. The ceiling as s goes to infinity is one over 0.2, which is 5.

## [08:41] Answer: 3.33 times faster with a ceiling of 5  
`recall` · 93 words · est. 37 s
*Concepts:* amdahls-law

Amdahl's law says overall speedup equals one divided by the quantity one minus p plus p divided by s. With p equal to 0.8 and s equal to 8, the untouched fraction is 0.2 and the improved fraction takes 0.8 divided by 8, which is 0.1. The new time is 0.3 of the original, so the speedup is one divided by 0.3, about 3.33. As s goes to infinity, the improved fraction shrinks to zero and the denominator approaches 0.2, so the speedup approaches 5. No finite local speedup can exceed that ceiling.

## [09:18] Synthesis: time, ceiling, power, and metrics  
`synthesis` · 129 words · est. 52 s
*Concepts:* cpu-time, amdahls-law, dynamic-power, performance-metric
*Visual equation:* `T_{\text{CPU}} = \frac{IC \times CPI}{f}, \quad S = \frac{1}{(1-p)+p/s}, \quad P_{\text{dyn}} = \alpha C V^2 f`

Let us bring the lecture together. Execution time decomposes into instruction count times cycles per instruction divided by clock frequency, so every optimization must be traced through those three factors. Amdahl's law turns a local improvement into an overall speedup and exposes the untouched serial fraction as a hard ceiling. Dynamic power equals activity factor times capacitance times voltage squared times frequency, which explains both why voltage scaling was powerful and why it eventually stalled, pushing architecture toward parallelism and specialization. Metrics sit on top of all three principles. Report execution time on a stated workload, use the geometric mean for normalized ratios, and distrust MIPS or clock rate as standalone measures. With these instruments in hand, you are ready to analyze memory hierarchies, pipelining, and parallel execution quantitatively.

- **Prerequisites:** Make sure you can compute execution time from instruction count, CPI, and frequency, and can evaluate Amdahl's law for given values of p and s. Then the trade-offs in later chapters on caches, pipelines, and parallelism will read as applications of the same arithmetic.
