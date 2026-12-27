# Systems Overview: How Memory Forensics Reads a Running Machine

**Book:** `art-of-memory-forensics`  
**Lecture:** `systems-overview-memory`  
**Chapter:** `systems-overview-memory`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2762 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on Chapter 1 of The Art of Memory Forensics: why volatile memory matters, how PC architecture and operating systems organize memory, virtual-to-physical address translation, file caches and I/O, and the discipline of acquiring fragile evidence.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] A disk records what was saved; memory records what was running  
`opening` · 154 words · est. 62 s

A disk image records what a computer saved. A memory image records what the computer was doing. Running processes, open files, network connections, encryption keys, command histories, injected code, and recently typed input exist in volatile memory, often nowhere else. In Chapter 1 of The Art of Memory Forensics, the authors pause before any forensic tooling to survey the machine itself. They examine the digital environment, PC architecture, operating systems, process management, memory management, file systems, and the input-output subsystem. That survey is not background filler. Every artifact an analyst later recovers from a dump is a range of bytes whose meaning depends on hardware address translation and on kernel data structures. In this lecture we follow the same plan. You will learn what a physical memory dump contains, how a virtual address is translated into a physical address, which operating-system structures reveal processes and files, and how the order of volatility shapes acquisition.

## [01:01] Photographing a busy railway station  
`intuition` · 190 words · est. 76 s

Picture a busy railway station at rush hour. A photograph captures who is on which platform, which trains are boarding, and what the departure board says at that instant. A minute later the crowd has moved. A memory dump is that photograph for a computer. It freezes the moment, including half-finished tasks that never reached the timetable. The operating system's data structures are the station signage. Without reading the signs, a pile of anonymous bytes tells you very little. A computer is layered. Hardware sits at the bottom: processors, memory modules, buses, and devices. Firmware starts the machine, the operating system manages hardware and programs, and applications run on top. These layers interact constantly. A process name is a kernel object, a file is both a disk structure and an open object in kernel memory, and a network connection is a socket structure with buffers in memory. If you drop any layer from the explanation, the artifact becomes impossible to interpret. Memory evidence is also perishable. Shutting down a machine, and sometimes even running a capture tool on it, destroys or alters exactly the state an investigator wants to preserve.

- **Example:** A running laptop may have a browser with ten open tabs, an encrypted disk mounted, and an active remote session. None of that is fully present on disk while it runs; a memory capture freezes it.
- **Why does this work?:** Raw bytes have no labels. Meaning comes from the operating system structures that say which bytes belong to which process, file, or network connection.

## [02:17] What the hardware contributes to a dump  
`rigor` · 244 words · est. 98 s

A physical memory dump is a sequence of bytes indexed by physical addresses. That simple description hides architecture the analyst must remember. The processor executes instructions and keeps registers: an instruction pointer, a stack pointer, general registers, flags, and control registers. On x86 processors, control register CR3 holds the physical address of the current process top-level page table. When the operating system switches processes, it updates CR3 so that virtual addresses refer to the new address space. Hardware also has small fast caches between the processor and main memory. Cache contents are usually not part of a normal RAM dump, and they are lost quickly. Main memory stores instructions and data for running code. Devices can write to memory directly using direct memory access, or DMA, bypassing the processor. That is why a running machine is never perfectly still: a network card or storage controller can modify memory while an acquisition tool copies it. The result is a snapshot with a small unknown amount of timing skew. Firmware such as UEFI sets up the machine and describes physical memory ranges, some of which are reserved for firmware or memory-mapped devices rather than ordinary RAM. Thirty-two-bit systems give a process at most four gibibytes of virtual address space, while sixty-four-bit systems use much wider virtual and physical addresses and typically four-level page tables on x86-64. Most consumer machines are little-endian, so multi-byte integers are stored least significant byte first, which matters when decoding raw structures.

- **Notation:** A physical address identifies a byte in the machine physical memory space. A virtual address is what a process or the kernel uses, and hardware translates it through page tables.
- **Example:** On x86 systems, control register CR3 holds the physical address of the current process top-level page table. A context switch updates CR3.

## [03:55] Processes, threads, and kernel objects  
`rigor` · 240 words · est. 96 s

The operating system shares finite hardware safely among many programs. Its kernel runs in privileged mode, while applications run in user mode and enter the kernel through system calls, interrupts, and exceptions. That boundary keeps a faulty or malicious application from directly editing kernel memory, and it also shapes where evidence lives. A process is an executing program with its own virtual address space and resources. A thread is a schedulable execution context inside a process, with its own registers and stack but a shared address space. The kernel keeps a process control block for each process. On Windows this is the executive process structure, usually called EPROCESS. On Linux it is task_struct. It records identifiers, parent and child relationships, creation and exit times, the page-table root, a list of threads, a handle table, and a security token or credentials. Processes are linked into lists so the scheduler and tools can enumerate them. Threads share their process address space, handles, and credentials. Processes are isolated from each other by their page tables except where the kernel maps shared libraries, shared memory, or copy-on-write pages. Each open file, registry key, or other resource is reached through a handle on Windows or a file descriptor on Unix-like systems, granting specific access rights. When a process ends, the kernel frees its objects, but the bytes can linger until the allocator reuses them. That delay is a source of both evidence and false leads.

- **Notation:** On Windows the kernel process object is usually called EPROCESS. On Linux it is task_struct. It holds identifiers, parent links, page-table root, threads, handles or credentials, and timing fields.

## [05:31] Virtual pages, physical frames, and page tables  
`rigor` · 247 words · est. 99 s
*Visual equation:* `\mathrm{VA} = \mathrm{VPN}\cdot 2^{p} + \mathrm{offset}`

The most important systems knowledge for memory forensics is virtual memory. A processor running a program emits virtual addresses. The operating system assigns each process a virtual address space and maintains page tables that map virtual pages onto physical frames. A page and a frame have the same size, typically 4096 bytes on x86 systems, though larger pages exist. The memory management unit translates each access on the fly, and a small hardware cache called the translation lookaside buffer stores recent translations so most accesses avoid reading the page tables again. The translation is elementary arithmetic. If pages hold two to the p bytes, divide the virtual address by two to the p. The quotient is the virtual page number, which indexes the page table. The remainder is the offset inside the page, and it ranges from zero to two to the p minus one. In binary, the quotient is the high bits of the address and the remainder is the low p bits. The page-table entry for that virtual page gives a physical frame number and flags. Frame f begins at physical address f times two to the p. Because pages and frames have the same size, the byte offset passes through unchanged. Add the offset to the frame base and you have the physical address. Each process has its own page-table root, so the same virtual address in two processes can map to different frames, and a shared frame can appear in several address spaces.

- **Proof:** The page size is a power of two, so splitting an address by the page size is just dividing by that power of two: the quotient is the virtual page number and the remainder is the byte offset within the page.
- **Notation:** A page-table entry maps a virtual page number to a physical frame number plus flags for present, writable, user-accessible, and executable.

## [07:10] Why the TLB matters for speed  
`rigor` · 212 words · est. 85 s
*Visual equation:* `\mathbb{E}[N] = 1 + (1-h)d`

Suppose a page table has d levels, with four levels typical on x86-64 using 4 kilobyte pages. On a translation lookaside buffer hit, the processor performs one memory access for the data. On a miss, it must read d page-table entries along the walk and then read the data byte, for d plus one accesses, ignoring paging-structure caches. If the hit rate is h, the expected number of memory accesses per reference is h times one, plus one minus h times d plus one. That simplifies to one plus one minus h times d. At a hit rate of ninety-five percent and four levels, the expectation is one point two accesses per reference. This is why the translation lookaside buffer is so effective and why a pure tree walk without caching would be slow. For forensics the equation is also a reminder that page tables are real memory structures that hardware reads. An analyst who knows the top-level table address and the entry layout can replay the same walk on a dump. Kernel memory uses the same translation machinery with its own page tables. Operating systems usually split the address space so user programs cannot touch kernel mappings, and modern systems randomize kernel structure locations, so fixed addresses rarely suffice across boots.

- **Example:** With a hit rate of ninety-five percent and four page-table levels, the expected number of memory accesses per reference is one plus zero point zero five times four, which is one point two.

## [08:34] Worked example: translating 0x00403A2B  
`example` · 193 words · est. 77 s
*Visual equation:* `\mathrm{PA} = \mathrm{PFN}\cdot 2^{p} + (\mathrm{VA} \bmod 2^{p})`
*Interactive visual:* `CalculatorWorkbench`

A thirty-two-bit process uses 4 kilobyte pages, so p equals twelve. It accesses virtual address 0x00403A2B, and the page-table entry for the relevant page gives frame number 0x2F. Let us translate. First, decode: 0x00403A2B equals four million two hundred nine thousand one hundred ninety-five in decimal. The page size is 4096. Next, split the address. Since twelve bits are three hexadecimal digits, the low three digits 0xA2B are the offset, which is 2603. The remaining digits 0x403 give the virtual page number, which is 1027. Check: 1027 times 4096 is 4,206,592, and adding 2603 returns 4,209,195. The page-table entry says frame 0x2F, which is 47. A frame has 4096 bytes, so the frame begins at 47 times 4096, or 192,512, which is 0x2F000. Add the unchanged offset 2603 to get 195,115, or 0x2FA2B. The low twelve bits 0xA2B match the virtual offset, as the derivation predicts. Notice what this calculation does and does not tell us. It translates a virtual address for one process. To attribute the physical byte to a process in a dump, the analyst repeats the walk using that process's page-table root. The raw dump alone records only physical bytes.

- **Example:** With 4 kilobyte pages, the low three hexadecimal digits of an address are the offset because twelve bits equal three hex digits. The remaining digits are the virtual page number.

## [09:52] How fast does volatile evidence fade?  
`example` · 203 words · est. 81 s
*Visual equation:* `S(t) = e^{-t/\tau}`
*Interactive visual:* `DistributionExplorer`

Why does the order of volatility matter so much? We can build a deliberately simple model. Suppose a fragile in-memory artifact survives for t minutes with probability S of t equals e to the minus t over tau, where tau is a mean lifetime parameter. This is an exponential survival curve, not a universal law; different artifacts are overwritten or released at very different rates. Still, the arithmetic is instructive. If tau is fifteen minutes and thirty minutes have passed since the event, then t over tau is two, and e to the minus two is zero point one three five. Only about thirteen point five percent of such artifacts are modelled to survive. Wait an hour, and e to the minus four is about zero point zero one eight, so roughly one point eight percent remain. The half-life is tau times the natural log of two, about ten point four minutes for tau equal to fifteen. The time to reach one percent survival is tau times the natural log of one hundred, about sixty-nine minutes. The lesson is practical rather than mathematical: capture early, record how long the delay was, and state the limitation honestly. A disk image can wait; memory cannot.

- **Example:** With a lifetime parameter of fifteen minutes and a capture delay of thirty minutes, the survival probability is e to the minus two, about thirteen point five percent. Waiting sixty minutes drops it to about one point eight percent.

## [11:13] File caches, memory-mapped files, and network buffers  
`intuition` · 213 words · est. 85 s

File systems and the input-output subsystem explain why so much data sits in memory. NTFS stores much of its metadata in the master file table; Unix-like file systems use inodes and directory entries. Disk forensics studies those structures directly, while memory forensics meets them indirectly because the operating system caches metadata and file content in RAM. When a process opens a file, the kernel creates a file object and returns a handle or descriptor that records the access mode, current offset, and a reference to the underlying file. Cached pages can outlive the process that read them, and they can contain data from a file deleted from disk while still cached or open. Memory-mapped files go further: their pages are mapped into the process address space, so reading the process memory reveals file content that a conventional file read might miss. The input-output subsystem is where devices meet memory. Drivers translate operating-system requests into hardware commands, and the kernel tracks pending requests in request structures, such as I/O request packets on Windows. Network stacks keep socket objects, connection state, address tables, and packet buffers in memory. That is why live network connections, listening ports, and recently received data can often be recovered from a RAM image even when no packet capture was running.

- **Why does this work?:** Cached pages can contain data from a closed or deleted file, and memory-mapped file pages can appear directly in a process address space. The file object shows what was open; the cached pages show content.

## [12:38] A dump is not one flat address space  
`misconception` · 212 words · est. 85 s
*Visual equation:* `\mathrm{VA} \xrightarrow{\text{process page tables}} \mathrm{PA}`

A common misconception is that a memory dump is one flat address space, so a virtual address printed by a debugger is the same offset in the dump file. It is not. Each process has its own page tables and therefore its own virtual-to-physical mapping. The same virtual address in two processes usually refers to different physical frames, and the same physical frame can appear in several address spaces when a shared library or copy-on-write page is mapped. Kernel mappings live in a separate region with their own constraints. Some dump formats store raw physical pages, while crash dumps or other formats may store virtual ranges or compressed streams. The analyst must reconstruct mappings from each process page-table root in the image and read bytes through the translated physical address. A related trap is trusting a single string match. Finding the name of an administration tool in raw bytes proves only that those bytes exist. They could come from a running process, a process that terminated minutes ago with an unreused pool block, a command-line history buffer, cached file data, or malware disguised with a legitimate name. Cross-check allocated process objects by pool tag, follow thread and handle references, inspect the page tables and executable pages, and compare creation and exit times.

- **Why does this work?:** Each process has its own page tables, so the same virtual address can mean different physical frames. Shared libraries and copy-on-write pages let one frame appear in multiple address spaces.

## [14:03] From systems overview to Volatility and modern introspection  
`research` · 174 words · est. 70 s

The Volatility framework, covered in Chapter 3 of the book, is a direct application of this systems overview. A profile encodes a specific operating system version's symbol addresses and structure layouts. Plugins then walk process lists, scan pool tags, translate per-process address spaces, and enumerate handles, network sockets, and loaded modules. Chapters 5 through 11 apply the method to Windows objects, processes, process memory, malware hunting, event logs, the registry, and networking, and later parts repeat it for Linux and macOS. Contemporary practice adds virtualization-based memory introspection, where a monitor outside the guest reads memory with less perturbation, and cloud snapshot acquisition. Modern challenges include large sixty-four-bit address spaces, kernel address randomization, encrypted or confidential memory, direct memory access, and adversaries who tamper with kernel structures or try to live only in memory. The common foundation is unchanged: know the architecture, know the operating system's structures, translate before you interpret, and preserve integrity. When a tool reports an artifact, the analyst should be able to explain which structure in the image supports that claim.

- **AI / research connection:** Volatility plugins use profile-provided symbol addresses and structure layouts to walk lists, scan pool tags, translate address spaces, and enumerate handles, sockets, and loaded modules.

## [15:12] Active recall: virtual address translation  
`recall` · 21 words · est. 8 s

**Question:** Active recall. With 4 kilobyte pages, how do you translate a virtual address using its page-table entry? Walk through the arithmetic.

*Model answer (revealed after the thinking pause):* Write the page size as two to the p, with p equal to twelve for 4096 bytes. Divide the virtual address by 4096: the quotient is the virtual page number and the remainder is the offset. Look up the page-table entry for that page to get the physical frame number. Multiply the frame number by 4096 to get the frame base, then add the offset. The low twelve bits of the address do not change.

- **Prerequisites:** Recall the page size is a power of two, the quotient gives the virtual page number, the remainder gives the offset, and the offset is unchanged in translation.

## [15:21] Answer: quotient, remainder, frame base, offset  
`recall` · 127 words · est. 51 s

For 4 kilobyte pages, p is twelve. Divide the virtual address by 4096. The quotient is the virtual page number, which indexes the page table, and the remainder is the byte offset inside the page, between zero and 4095. The page-table entry gives the physical frame number and flags. Frames have the same size as pages, so frame f starts at f times 4096. Because the offset is identical in the virtual page and the physical frame, the physical address is frame number times 4096 plus the remainder. Equivalently, in binary, keep the low twelve bits and replace the high bits with the frame number. Each process has its own page tables, so you must use the page-table root of the process whose address you are translating.

## [16:12] Active recall: why structure beats string scanning  
`recall` · 27 words · est. 11 s

**Question:** Active recall. Why is a string match in a memory dump not enough to prove that a process was running, and what should an analyst check instead?

*Model answer (revealed after the thinking pause):* A string can sit in freed pool memory, a command buffer, cached file data, or a disguised binary. The analyst should validate allocated process objects by headers or pool tags, cross-check process lists, follow thread and handle references, and inspect that process page tables and executable pages.

## [16:22] Answer: tie every claim to kernel structures  
`recall` · 134 words · est. 54 s

A raw string match proves only that some bytes equal a pattern. The bytes might belong to a process that already exited whose pool allocation has not been reused, to a command line or cached file path, or to a live program using a misleading name. An attacker can also unlink a process from the operating system list while its process object, threads, and mapped memory remain allocated. So the analyst validates objects structurally. Walk the process lists and scan allocated pool memory for process objects using headers or pool tags. For each candidate, follow pointers to threads, check creation and exit times, inspect the handle table and token, and read the page-table root to examine loaded modules and executable pages. The claim is defensible only when these independent views agree at capture time.

## [17:16] Synthesis: systems knowledge is forensic method  
`synthesis` · 171 words · est. 68 s
*Visual equation:* `\mathrm{PA} = \mathrm{PFN}\cdot 2^{p} + (\mathrm{VA} \bmod 2^{p})`

Let us bring the lecture together. Memory forensics stands on a systems overview. Hardware defines what a dump is: physical bytes from RAM, shaped by addressing width, reserved ranges, and possible skew from direct memory access during capture. The operating system gives those bytes structure. Page tables translate each process's virtual addresses into physical frames. Process control blocks, threads, handles, tokens, file objects, and socket structures record what the machine was doing. Page tables and kernel pools also explain why objects can be shared, cached, freed, and stale, so an analyst must separate live evidence from residue. File systems and the input-output subsystem explain why file content and network data appear in RAM at all. Finally, volatility and integrity requirements determine how evidence is acquired. Follow the order of volatility, record the method and the time, hash the image, and document any perturbation or delay. In the next chapters of the book, these ideas become concrete tools: basic data types and structure decoding, then the Volatility framework with its profile-driven plugins.

- **Prerequisites:** Be able to explain why the order of volatility puts RAM before disk, what a page-table walk does, and why a physical dump needs per-process page tables to be interpreted.
