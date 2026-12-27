# Character Strings, Overflow Errors, and String Mitigations in C and C++

**Book:** `secure-coding-c-cpp`  
**Lecture:** `secure-coding-strings`  
**Chapter:** `secure-coding-strings`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 12 · **Words:** 1467 · **Estimated narration time:** 10 min at 150 wpm

> A lecture on Chapter 2 of Seacord's Secure Coding in C and C++ through sections 2.1 to 2.4: how C stores null-terminated strings, which manipulation errors cause overflows, how stack smashing and arc injection work, and which coding practices and runtime defences reduce the risk.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why null-terminated strings are dangerous  
`opening` · 128 words · est. 51 s
*Visual equation:* `\text{bytes written} = L + 1`
*Interactive visual:* `InteractiveEquation`

Most security bugs in C and C++ programs begin with a very simple abstraction: a string stored as a row of characters ended by a zero byte. This design has no place to record the size of the buffer. Every string routine has to find the end by scanning until it meets that zero. In this lecture we follow the first four sections of chapter two of Seacord's Secure Coding in C and C++. We will see how C represents strings, which manipulation mistakes cause overflows, how those overflows can redirect a program's control flow, and which coding practices actually bound the damage. By the end, you should be able to look at a copy operation and state precisely how many bytes it writes and whether they fit.

- **Prerequisites:** You need C arrays, pointers, and the idea that a string is an array of characters ending in a zero byte. We will refresh stack frames as we go.
- **Why does this work?:** Most string bugs come from one confusion: the length of the text, the number of bytes a function writes, and the capacity of the destination are three different numbers.

## [00:51] Length, terminator, and capacity  
`intuition` · 134 words · est. 54 s
*Visual equation:* `\operatorname{strlen}(s) = L, \qquad \text{storage} = L + 1\ \text{bytes}`

Picture a destination buffer as a fixed row of boxes. A C string of L characters needs L boxes for the visible characters and one extra box for the terminating zero. The length function reports only L. It does not report how much space exists around the string. That distinction between length and capacity is the first thing to keep straight. It also explains why applying the size operator to an array declaration gives the whole buffer size in bytes, while applying it to a function parameter gives only the size of a pointer. Once an array decays to a pointer, the capacity has to be carried separately. And in UTF eight, one visible character can occupy several bytes, so a length measured in bytes is not the same as a count of characters.

- **Notation:** A C string of L characters occupies L plus one bytes, because the final zero byte is stored but not counted by the length function.
- **Example:** The array holding the five letters of hello has size six. A pointer to those letters is a separate object whose own size is the width of an address, not the array capacity.

## [01:44] The arithmetic of unbounded and bounded copies  
`rigor` · 161 words · est. 64 s
*Visual equation:* `\text{overflow} = \max(0, L + 1 - N), \qquad L < n \le N`

Let us do the arithmetic carefully. Suppose the source string has L characters and the destination array has N bytes. An unbounded copy writes every character and then the terminator, so it writes L plus one consecutive bytes. It stays inside the destination exactly when L plus one is at most N, which is the same as L being at most N minus one. When the source is longer, the number of bytes past the end is L plus one minus N. Now consider the bounded copy function that takes a size argument n. It writes exactly n bytes, padding with zeros when the source is shorter. If the source has n or more characters, there is no zero among the n bytes written, so the result is not a terminated C string. And if n is larger than the destination size N, it overflows. To both fit and terminate, you need L less than n, and n at most N.

- **Proof:** String copy writes L plus one bytes into an N byte array, so it fits exactly when L is at most N minus one. The bounded copy with argument n writes exactly n bytes and has a terminator only when the source length is strictly less than n.
- **Notation:** L is the source string length, N is the destination array size in bytes, and n is the size argument passed to the bounded copy function.

## [02:49] From overflow to control-flow hijack  
`rigor` · 159 words · est. 64 s
*Visual equation:* `\text{offset of saved return address} = N_{\text{buf}} + 8\ \text{bytes}`
*Interactive visual:* `InteractiveEquation`

Why does writing past a buffer endanger the whole program? On mainstream systems the stack grows toward lower addresses, while a copy writes toward higher addresses. A function's frame holds its local variables, a saved frame pointer, and a saved return address. When a long string is copied into a local array, the bytes first spill over the end of the array, then over the saved frame pointer, and then over the saved return address. When the function returns, the processor loads that corrupted address into the instruction pointer. With no protections, an attacker can place machine code in the buffer and jump back into it. Arc injection instead jumps to existing code such as a library function. Return-oriented programming chains small existing instruction sequences ending in return instructions to compute a full attack without injecting any code. Tainted data, meaning untrusted input that reaches such a copy without a trustworthy bound, is the prerequisite for all of these.

- **Example:** On a typical sixty-four-bit frame with a 32 byte buffer, the saved frame pointer occupies the next eight bytes and the saved return address the eight bytes after that, beginning at offset 40.
- **Why does this work?:** The C standard does not fix this layout. Compilers may reorder locals, add padding or insert a stack canary, so exploit arithmetic depends on the built binary.

## [03:52] Worked example: 32-byte buffer, 64-character input  
`example` · 151 words · est. 60 s
*Visual equation:* `65 = 32 + 8 + 8 + 17`

Let us work the numbers on a concrete frame. Suppose a function has a 32 byte local buffer, then an eight byte saved frame pointer, then an eight byte saved return address. The attacker supplies a 64 character string with no zero bytes. The copy writes 64 characters and one terminator, so 65 bytes in total. Offsets zero through 31 are the buffer. Offsets 32 through 39 are the saved frame pointer. Offsets 40 through 47 are the saved return address. The remaining bytes from 48 through 64 are 17 bytes beyond the return address. Input character number 41 lands on offset 40, the first byte of the return address, and characters 41 through 48 supply all eight address bytes. A full overwrite needs a 48 byte prefix. Of course, the address must avoid zero bytes, and this only succeeds if no stack canary, address randomization, or other defence blocks it.

- **Example:** A 64 character input with a null terminator writes 65 bytes. With a 32 byte buffer, an 8 byte saved frame pointer, and an 8 byte saved return address, bytes 41 through 48 of the input land exactly on the return address.
- **Why does this work?:** The null terminator lands at offset 64, beyond the return address, so it does not stop the overwrite; but a null byte anywhere earlier in the input would have stopped the copy.

## [04:53] The bounded-copy and truncation traps  
`misconception` · 150 words · est. 60 s
*Visual equation:* `\text{return of snprintf} = L \ne \text{characters stored}`

Two misconceptions cause real vulnerabilities. The first is that calling the bounded copy with the destination size always gives a safe string. It does not. If the source has at least as many characters as the size argument, the function writes exactly that many non-null characters and no terminator. Later string routines then read past the end of the array looking for a zero. Passing the size argument larger than the buffer also overflows, and the function returns the destination pointer, not a count you can check. The second misconception is that a formatted print routine tells you how many characters it stored. It tells you how many characters it would have written if the buffer were large enough. If that return value is at least the buffer size, truncation occurred. A path silently shortened to fifteen characters can point at the wrong file even though no memory was corrupted.

- **Why does this work?:** The bounded copy is not automatically terminated, and the formatted print return value is not the number of characters stored. Both traps create silent bugs.
- **Example:** A bounded copy with size equal to the buffer size and a source at least that long fills every byte with non-null characters. A 13 character format into a 10 byte buffer stores 9 characters plus a terminator and returns 13.

## [05:53] Mitigations and memory-safe directions  
`research` · 147 words · est. 59 s
*Visual equation:* `\text{hardening} + \text{type safety} + \text{testing}`

No single mitigation makes unsafe string code secure. Bounds-checked library interfaces from Annex K of the C standard can refuse operations that do not fit, but they are optional, inconsistently available, and only as good as the size the caller passes. Dynamic allocation needs overflow-checked arithmetic and careful handling of failures. In C++, the standard string owns its storage and tracks its length, yet pointers, references and views into it become dangling when the string reallocates or is destroyed. At runtime, stack canaries detect some overwrites before a function returns, non-executable stacks block classic code injection, address randomization complicates arc injection and return-oriented programming, and control-flow integrity and shadow stacks constrain where returns may go. Research and industry are moving toward length-carrying slices, ownership checking, and capability hardware such as CHERI so that bounds are enforced by the language or hardware rather than remembered by the programmer.

- **AI / research connection:** Automated fuzzing, static taint analysis, and sanitizers find these bugs before attackers do, while memory-safe languages and capability hardware remove entire bug classes by construction.
- **Prerequisites:** Annex K bounds-checked interfaces take a destination size and call a constraint handler on violation, but the standard makes them optional and implementations vary.

## [06:52] Active recall: overflow arithmetic  
`recall` · 30 words · est. 12 s

**Question:** A source string has 31 characters and is copied with an unbounded string copy into a 24-byte buffer. How many bytes are written past the buffer, and why?

*Model answer (revealed after the thinking pause):* Eight bytes overflow the buffer. The copy writes the 31 characters plus one null terminator, for 32 bytes total. A 24-byte buffer has offsets 0 through 23, so 32 minus 24 equals 8 bytes past its end. Forgetting the terminator gives the wrong answer of 7.

- **Example:** The general formula is max(0, L plus one minus N), where L is the source length and N is the destination size in bytes.

## [07:04] Answer: eight bytes past the end  
`recall` · 108 words · est. 43 s

The answer is eight bytes. The copy writes all 31 characters and then the null terminator, so it writes 32 bytes in total. A 24-byte array has positions numbered zero through 23, so bytes 24 through 31 land outside the array. That is eight bytes past the end. The general formula is the maximum of zero and L plus one minus N, where L is the source length and N is the destination size. The most common mistake is to subtract 31 minus 24 and report seven, forgetting that the terminator is also written. That one-byte error is exactly the kind of off-by-one that makes string code dangerous.

- **Proof:** Eight equals 31 plus one minus 24. The extra one is the null terminator, which is stored but excluded from the source length.

## [07:47] Active recall: bounded copy termination  
`recall` · 36 words · est. 14 s

**Question:** A buffer holds 16 bytes and the bounded copy is called with size argument 16 on a 20-character source. Does it overflow, and is the result a terminated string?

*Model answer (revealed after the thinking pause):* It does not overflow because 16 bytes are written into a 16-byte buffer. It is not a terminated string because the source has at least 16 characters, so all 16 bytes written are non-null and no null byte is stored.

- **Notation:** The bounded copy writes exactly n bytes. Fit requires n at most N; termination requires source length L strictly less than n. Both hold only when L is less than n and n is at most N.

## [08:01] Answer: fits the buffer, but has no terminator  
`recall` · 108 words · est. 43 s

The copy writes exactly 16 bytes, one for each of the first 16 characters of the source. Since the buffer holds 16 bytes, nothing is written past its end, so it does not overflow. But the source has 20 characters, which is at least the size argument, so none of the 16 written bytes is a null terminator. The array is therefore not a valid C string. Any later length, comparison, or print routine will keep scanning past the end of the buffer. Safe usage passes one less than the buffer size and writes a null byte into the final position, while also detecting whether characters were lost.

- **Why does this work?:** Passing the buffer size prevents overflow only for the copy itself; when the source is long enough, the result is an unterminated array that causes later reads to run past the end.

## [08:44] Synthesis: three numbers and four defences  
`synthesis` · 155 words · est. 62 s
*Visual equation:* `V = \max(0, L+1-N), \qquad L < n \le N`

Let us bring the lecture together. C strings are null-terminated arrays that do not carry their own capacity. Keep three numbers separate: the source length L, the number of bytes actually written, and the destination capacity N. An unbounded copy writes L plus one bytes and overflows by the maximum of zero and L plus one minus N. A bounded copy with size argument n writes exactly n bytes, fits when n is at most N, and terminates only when L is less than n. Mistakes in the copy or in the termination requirement produce out-of-bounds writes, and on the stack those writes can reach a saved return address and hijack control flow through code injection, arc injection, or return-oriented programming. Defend in layers: pass true capacities, check truncation return values, use length-aware C++ strings carefully, allocate with overflow checks, and rely on canaries, non-executable memory, randomization, and control-flow integrity as backstops rather than excuses.

- **Prerequisites:** Explain the difference between source length, bytes written, and destination capacity, then derive the fit condition and the bounded copy condition from those three quantities.
- **Why does this work?:** Coding discipline removes the bug, runtime hardening limits exploitation, and memory-safe abstractions remove the class of bug altogether.
