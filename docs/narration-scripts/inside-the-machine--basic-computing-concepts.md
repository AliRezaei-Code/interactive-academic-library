# Basic Computing Concepts: From Calculator to File Clerk

**Book:** `inside-the-machine`  
**Lecture:** `basic-computing-concepts`  
**Chapter:** `basic-computing-concepts`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 1886 · **Estimated narration time:** 13 min at 150 wpm

> A lecture on the first principles of computing from Inside the Machine: the calculator and file-clerk models, the stored-program fetch-execute cycle, register files, RAM, effective addresses, and why computers need a memory hierarchy.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From calculator to file clerk  
`opening` · 152 words · est. 61 s
*Concepts:* calculator-model, file-clerk-model
*Interactive visual:* `InteractiveEquation`

How does a machine built from arithmetic circuits become a general-purpose computer? A pocket calculator performs arithmetic on numbers that a person enters, one operation at a time. The person remembers intermediate results and decides which button to press next. A computer does something qualitatively different. It stores a program in its own memory, fetches instructions one after another, and keeps intermediate values in a few fast registers while consulting a large memory for everything else. In this lecture we build two mental models from Chapter One of Jon Stokes's Inside the Machine, the calculator model and the file-clerk model. The first shows us the arithmetic unit. The second adds the control unit, the program counter, the register file, and random-access memory. By the end you will be able to trace a simple program through fetch, decode, execute, and write back, and explain why computers need more than one kind of memory.

- **Why does this work?:** The calculator model explains arithmetic, while the file-clerk model explains automatic sequencing and memory. Together they describe how a stored-program computer turns a static collection of bits into a running process.

## [01:00] A clerk, a desk, and a filing cabinet  
`intuition` · 162 words · est. 65 s
*Concepts:* file-clerk-model, stored-program

Picture an office clerk with a small desk and a large filing cabinet across the room. On the desk is a scratch pad that holds only a handful of numbers at once. In the cabinet are many numbered folders. Some folders contain data, and some contain instruction slips that describe a single operation. A bookmark tells the clerk which slip comes next. At every step the clerk walks to the cabinet if needed, reads the slip named by the bookmark, reads or writes a few numbers on the scratch pad, and moves the bookmark forward. Sometimes a slip tells the clerk to jump to a different bookmark, which is how a program repeats a loop or takes a branch. The desk is the register file, the cabinet is RAM, the bookmark is the program counter, and the clerk is the control unit. The crucial idea is that instruction slips and data folders live in the same cabinet. That is the stored-program concept.

- **Example:** The clerk's bookmark marks the next instruction slip. The scratch pad holds a few current values. The filing cabinet holds both instructions and data in numbered folders.

## [02:05] The fetch-decode-execute loop  
`rigor` · 182 words · est. 73 s
*Concepts:* file-clerk-model, stored-program
*Visual equation:* `\mathrm{PC} \leftarrow \mathrm{PC} + 4`

Let us state the cycle precisely. A simple machine has three pieces of state: the program counter, the register file, and memory. At the start of a cycle, the control unit fetches the instruction stored at the address in the program counter. For fixed-width 32-bit instructions, the program counter then increments by four bytes, so it points at the next sequential instruction. The decoder examines the opcode to learn which operation is requested and reads the register fields or immediate offset. In the execute phase, the arithmetic logic unit either computes a result from register operands or adds a base register to an offset to form a memory address. In the write-back phase, a result is stored in a destination register or in memory. A taken branch overwrites the program counter with a target address instead of using the sequential value. Nothing in the stored bits labels a word as instruction or data. A word is an instruction when it travels through the fetch path into the decoder, and it is data when a load or store path reads or writes it.

- **Proof:** A stored-program machine is a state machine over the program counter, the register file, and memory. Each instruction cycle reads the instruction at the address in the program counter, decodes its fields, executes an operation, and writes back a result or updates the program counter.

## [03:18] Register files and the cost of a name  
`rigor` · 175 words · est. 70 s
*Concepts:* register-file
*Visual equation:* `W = o + 3r, \qquad N_{\text{reg}} = 2^r`
*Interactive visual:* `InteractiveEquation`

The register file is the clerk's scratch pad. It is a small array of registers inside the processor, each holding a machine word. Arithmetic instructions name registers directly rather than reaching into RAM. Suppose each register name in an instruction is an r-bit field. Then the field has two to the r possible bit patterns, so the file can contain at most two to the r registers. Five bits name thirty-two registers. Six bits name sixty-four. But every register name costs bits in the instruction. A typical arithmetic instruction has an opcode and three register fields, two sources and one destination, so its total width is the opcode width plus three times r. With a fixed instruction size, widening the register fields steals bits from the opcode or from immediate values. That is the fundamental trade-off between having more registers and keeping instructions compact. The register file also needs multiple read ports and at least one write port so that an arithmetic operation can read two operands and write a result in the same cycle.

- **Notation:** A register field of r bits can name 2 to the r registers. An instruction with an o-bit opcode and three register fields has width o plus 3r bits.

## [04:28] Decoding a 32-bit instruction format  
`example` · 137 words · est. 55 s
*Concepts:* register-file
*Visual equation:* `\frac{32 - 8}{3} = 8 \text{ bits per field}, \qquad 2^8 = 256 \text{ registers}`

Here is a quick worked example. Imagine a 32-bit instruction format with an 8-bit opcode followed by three equal-width register fields. Subtract the opcode: 32 minus 8 leaves 24 bits. Divide those 24 bits equally among the three fields, and each register name gets 8 bits. An 8-bit field has two to the eighth, or 256, distinct patterns, so this format can address 256 registers. If we instead reduced each field to 5 bits, the three fields would need only 15 bits, and the instruction could fit inside a 16-bit word with a 6-bit opcode. The price would be losing the ability to name more than 32 registers. Real instruction sets choose a point on this frontier based on how many values compilers need to keep live and how much room the opcode and immediate fields require.

- **Example:** A 32-bit instruction with an 8-bit opcode leaves 24 bits for three register fields. Each field is 8 bits wide, which can name 256 registers.

## [05:23] RAM and effective addresses  
`rigor` · 164 words · est. 66 s
*Concepts:* random-access-memory, effective-address
*Visual equation:* `\mathrm{EA} = B + \text{offset}`

Registers are fast but tiny. A program and its data live in random-access memory, a large array of words indexed by address. Random access means any word can be read or written in roughly the same time, not that accesses occur in random order. RAM is far larger than the register file, and every access is much slower. A load or store instruction must say which location to use. Putting a full memory address inside every instruction would consume the whole instruction word, so load-store architectures use register-relative addressing. The instruction carries a small offset, and an address adder computes the effective address as the base register value plus that offset. For a byte-addressed machine with 32-bit words, the word containing the effective address is the floor of the address divided by four, and the byte inside that word is the address modulo four. When that remainder is zero the access is aligned. Otherwise a 32-bit access straddles two words and needs special handling.

- **Notation:** Random access means any word can be read or written in roughly the same time regardless of its address. Register-relative addressing adds the value of a base register to an immediate offset encoded in the instruction.

## [06:28] Adding two numbers from memory  
`example` · 162 words · est. 65 s
*Concepts:* register-file, random-access-memory, effective-address
*Visual equation:* `M[108] = 17 + 25 = 42`

Let us trace a complete program. Suppose register zero contains zero, memory at byte address 100 holds 17, memory at 104 holds 25, and memory at 108 holds zero. The program starts at byte address 2000 and has four 32-bit instructions. First, load register one from base register zero plus offset 100. The effective address is 100, and 17 moves into register one. Next, load register two with base zero plus offset 104, bringing in 25. Third, add register one and register two into register three. Both operands are already in the register file, so no memory access occurs; the arithmetic unit computes 42. Fourth, store register three to base zero plus offset 108, writing 42 into memory. After four instructions the program counter has moved from 2000 to 2016, because each fixed-width instruction occupies four bytes. That small loop of fetch, decode, execute, and write back is the whole foundation on which pipeline stages and superscalar execution will later be built.

- **Example:** Memory at address 100 holds 17 and memory at 104 holds 25. Two loads bring them into registers, an add combines them, and a store writes 42 to address 108.

## [07:33] Two myths about memory and instructions  
`misconception` · 180 words · est. 72 s
*Concepts:* random-access-memory, stored-program

Two misconceptions are worth clearing up. The first says that because instructions and data share RAM, the processor cannot tell them apart and treats every word as an instruction. That is not how the paths work. A word becomes an instruction when it is fetched from the address in the program counter and sent to the decoder. A word becomes data when a load computes an effective address and moves it into a register, or when a store writes a register value to memory. The bits can be reinterpreted, which is why a wild branch into data produces nonsense instructions, but normal execution follows the fetch path for instructions and the load-store path for data. The second misconception is that the register file could replace RAM if we simply made registers larger. Thirty-two registers of 32 bits hold only 128 bytes. A single array of one thousand 32-bit integers needs four thousand bytes, more than thirty-one times as much. Fixed-width instruction fields also limit how many registers can be named. Registers are a working set, not a replacement for memory.

- **Why does this work?:** Shared memory does not mean instructions and data are interchangeable in use. The fetch path and program counter interpret instructions; load and store paths read and write data. And registers alone cannot replace RAM because 32 registers hold only 128 bytes.

## [08:45] Caches, register files, and the memory wall  
`research` · 142 words · est. 57 s
*Concepts:* register-file, random-access-memory, effective-address
*Visual equation:* `T_{\text{avg}} = t_{\text{hit}} + m \, t_{\text{miss}}`

The desk-and-filing-cabinet picture explains modern microarchitecture. If a fast memory catches most accesses, the average access time is the hit time plus the miss rate times the miss penalty. That simple formula describes caches, which automatically keep recently used data and instructions in small fast SRAM near the processor. Out-of-order processors add a large physical register file and rename architectural registers so that dependent instructions can be scheduled efficiently. Graphics processors and machine-learning accelerators take the idea further with huge register files and scratchpad memories managed by software. The gap between fast processor clocks and slow DRAM latency is often called the memory wall, and it drives prefetching, deep cache hierarchies, high-bandwidth memory stacks, and near-memory computing. The load-store instruction format from this chapter, with fixed-width instructions and explicit memory operations, is the template behind ARM, RISC-V, and similar modern instruction sets.

- **AI / research connection:** Modern machine-learning accelerators use very large register files and software-managed scratchpad memories so that matrix tiles stay close to hundreds or thousands of arithmetic lanes, for the same locality reasons that motivate caches in general-purpose processors.

## [09:42] Active recall: calculator versus file clerk  
`recall` · 23 words · est. 9 s
*Concepts:* calculator-model, file-clerk-model

**Question:** Active recall. What does the calculator model capture, what does it leave out, and how does the file-clerk model supply the missing pieces?

*Model answer (revealed after the thinking pause):* The calculator model captures arithmetic on explicitly supplied operands, but a human must remember intermediate values and choose every next operation. The file-clerk model adds a stored program in memory, a program counter, a control unit that fetches and decodes instructions, and a register file that holds operands close to the arithmetic unit.

## [09:51] Answer: arithmetic versus automatic sequencing  
`recall` · 111 words · est. 44 s
*Concepts:* file-clerk-model, stored-program

The calculator model captures arithmetic operations on operands and a result. It leaves out automatic sequencing, stored instructions, and a place to keep intermediate values without human action. The file-clerk model supplies those missing pieces. Instructions and data share one addressable memory. A program counter holds the address of the next instruction. A control unit fetches that instruction, decodes its opcode and fields, and directs the arithmetic unit or a memory access. A register file holds a small working set of operands and results close to the arithmetic unit. After each instruction the program counter advances, or a branch replaces it, so the machine runs without a person choosing each step.

## [10:36] Active recall: register fields and effective addresses  
`recall` · 28 words · est. 11 s
*Concepts:* register-file, effective-address

**Question:** Active recall. Why must instructions use register-relative addressing to reach memory, and why can a 32-bit register address far more memory than a register field can name registers?

*Model answer (revealed after the thinking pause):* A full memory address would not fit in an instruction, so a load or store gives a base register plus a small offset, and the effective address is their sum. A register field of r bits has only enough patterns to name two to the r registers, while the full value stored in a register can hold an address with thirty-two bits and therefore point to billions of bytes.

## [10:47] Answer: base plus offset, and widths differ  
`recall` · 104 words · est. 42 s
*Concepts:* random-access-memory, effective-address

An instruction is too narrow to contain a full memory address, so register-relative addressing encodes a small offset and adds it to a base address held in a register. That gives the effective address. Register names do not need wide fields because a small set of working values is enough, so five or six bits per field names thirty-two or sixty-four registers. But a register itself holds a full machine word, which can contain a thirty-two-bit or sixty-four-bit byte address. That word points to a memory space of billions or quintillions of bytes even though the instruction names registers with only a few bits.

## [11:28] Synthesis: from two models to one machine  
`synthesis` · 164 words · est. 66 s
*Concepts:* calculator-model, file-clerk-model, stored-program, register-file, random-access-memory
*Visual equation:* `\mathrm{PC} \leftarrow \mathrm{PC}+4, \quad W = o + 3r, \quad \mathrm{EA} = B + \text{offset}`

Let us bring the lecture together. The calculator model isolates arithmetic on operands, and the file-clerk model adds automatic sequencing and storage. In the stored-program computer, instructions and data share one addressable RAM, while a program counter tells the control unit which instruction to fetch next. The register file is the small fast scratch pad named by bit fields in each instruction. Its size follows two to the r for r bits per field, and the instruction width grows with the opcode plus three register fields. RAM is the large slow array of addressed words, reached through load and store instructions that form an effective address from a base register plus offset. Because registers are small and fast while RAM is large and slow, real machines layer the hierarchy further with caches, keeping the average access time close to the fast level. With this cycle in hand, you are ready to see how pipelines, superscalar execution, and caches make the simple clerk astonishingly fast.

- **Prerequisites:** Before moving on, make sure you can trace fetch, decode, execute, and write back on a short program and can compute an instruction width from an opcode and register field width. The next chapters refine this loop with pipelining.
