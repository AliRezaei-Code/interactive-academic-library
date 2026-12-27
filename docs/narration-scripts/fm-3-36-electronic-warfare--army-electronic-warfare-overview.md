# Electronic Warfare in the Army: Three Divisions and the Logic of Spectrum Control

**Book:** `fm-3-36-electronic-warfare`  
**Lecture:** `army-electronic-warfare-overview`  
**Chapter:** `army-electronic-warfare-overview`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 1787 · **Estimated narration time:** 12 min at 150 wpm

> A lecture on Chapter 1 of FM 3-36: the Army definition of electronic warfare, the three divisions of electronic attack, electronic protection, and electronic warfare support, and the range and bandwidth scaling models that connect them.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Shaping the electromagnetic environment  
`opening` · 122 words · est. 49 s
*Interactive visual:* `InteractiveEquation`

FM 3-36 is the Army field manual on electronic warfare in operations. Its opening chapter gives commanders and staffs the conceptual foundation for understanding the electromagnetic environment and for organizing electronic warfare around three divisions. Electronic warfare is not a separate battlefield beside land operations. It shapes the conditions under which friendly and enemy forces sense, communicate, navigate, and deliver fires. In this lecture we state the Army definition, distinguish electronic attack, electronic protection, and electronic warfare support, and clarify why electronic attack is treated as a form of fires. We then derive two physical scaling laws, one for a standoff jammer and one for a self-screening jammer, and see how bandwidth dilution ties attack, protection, and spectrum management into one loop.

## [00:48] A crowded room  
`intuition` · 125 words · est. 50 s

Picture the electromagnetic environment as the air in a crowded room. Every radio, radar, beacon, and data link fills the room with signals. Electronic warfare support is listening carefully to identify who is speaking, where they are, and in what language. Electronic attack is shouting over an adversary, imitating a voice to confuse them, or destroying their microphone. Electronic protection is covering your ears selectively, changing the frequency of your voice, agreeing on codes and quiet periods, and soundproofing your equipment. Spectrum management is the schedule that decides which channel each friendly group uses at which time so your own side does not drown itself out. All four activities act on the same room, and a move by one changes the conditions for the others.

## [01:38] The Army definition and three divisions  
`rigor` · 122 words · est. 49 s
*Visual equation:* `\mathrm{EW}=\mathrm{EA}\cup\mathrm{EP}\cup\mathrm{ES}`

FM 3-36 defines electronic warfare as military action involving the use of electromagnetic and directed energy to control the electromagnetic spectrum or to attack the enemy. It then states that electronic warfare consists of three divisions: electronic attack, electronic protection, and electronic warfare support. The definition names one resource, electromagnetic energy, and two aims, controlling the spectrum and attacking the enemy. The three divisions are a formal doctrinal decomposition, not a list of example devices. Every function the manual assigns to electronic warfare falls under one of them. The manual also notes that spectrum management is not listed as a fourth division; electromagnetic spectrum management is placed within electronic protection and assigned to the spectrum manager in the G-6 or S-6 section.

- **Notation:** Electronic warfare is military action involving the use of electromagnetic and directed energy to control the electromagnetic spectrum or to attack the enemy. It consists of three divisions: electronic attack, electronic protection, and electronic warfare support.
- **Why does this work?:** The definition names one resource, electromagnetic energy, and two aims, controlling the spectrum and attacking the enemy. Every doctrinal function of electronic warfare falls under one of the three divisions.

## [02:27] Electronic attack and the fires analogy  
`rigor` · 142 words · est. 57 s

Electronic attack is the division of electronic warfare involving the use of electromagnetic energy, directed energy, or anti-radiation weapons to attack personnel, facilities, or equipment with the intent of degrading, neutralizing, or destroying enemy combat capability. The manual calls it a form of fires, because it produces effects on the enemy in support of the commander's plan. Attack includes actions that prevent or reduce enemy use of the spectrum, such as jamming and electromagnetic deception, and weapons that use electromagnetic or directed energy as their primary destructive mechanism, including lasers, high-power radio-frequency weapons, particle beams, and anti-radiation missiles. There are offensive and defensive forms. Offensive attack strikes enemy radars, command links, and surveillance systems. Defensive attack protects friendly forces by acting on enemy systems, for example with expendable decoys, defensive jammers, directed-energy infrared countermeasures, or systems that defeat radio-controlled improvised explosive devices.

- **Notation:** Electronic attack uses electromagnetic energy, directed energy, or anti-radiation weapons to degrade, neutralize, or destroy enemy combat capability. It includes offensive and defensive tasks and is considered a form of fires.
- **Example:** Examples include noise or deception jamming of radar and command links, false targets, anti-radiation missiles, lasers and high-power radio-frequency weapons, expendable decoys, and jammers that defeat radio-controlled improvised explosive devices.

## [03:24] Protection, support, and where spectrum management sits  
`rigor` · 187 words · est. 75 s

Electronic protection is the division of electronic warfare involving actions taken to protect personnel, facilities, and equipment from any effects of friendly or enemy use of the electromagnetic spectrum that degrade, neutralize, or destroy friendly combat capability. It includes frequency agility in radios, variable pulse repetition frequency in radar, encryption, antenna techniques, electromagnetic hardening, emission control, training, and procedures. It covers friendly electronic attack effects too: if a friendly jammer interferes with a friendly data link, that is a protection problem. Electronic protection must be distinguished from defensive electronic attack. Defensive attack acts on the enemy, denying the enemy use of the spectrum to guide or trigger weapons. Electronic protection acts on friendly capability so it survives electromagnetic effects. Electronic warfare support is the division involving actions tasked by, or under the direct control of, an operational commander to search for, intercept, identify, and locate or localize sources of intentional and unintentional radiated energy for immediate threat recognition, targeting, planning, and future operations. It includes threat warning, collection supporting electronic warfare, and direction finding, and it differs from longer-term intelligence analysis by its tempo and operational control.

- **Notation:** Electronic protection preserves friendly combat capability against the effects of friendly or enemy spectrum use. Electronic warfare support is commander-tasked collection of emitter information for immediate decisions.
- **Why does this work?:** Defensive electronic attack acts on the enemy's ability to use the spectrum to guide or trigger weapons. Electronic protection acts on friendly systems and procedures to keep them working despite electromagnetic effects.

## [04:39] Why range enters to the fourth power  
`rigor` · 198 words · est. 79 s
*Visual equation:* `\frac{S}{J}=\left(\frac{R_{\mathrm{BT}}}{R}\right)^4, \qquad \left(\frac{S}{J}\right)_{\mathrm{dB}}=40\log_{10}\!\left(\frac{R_{\mathrm{BT}}}{R}\right)`

Now derive the central scaling law. A radar echo makes a round trip. The transmitted power spreads over a sphere of radius R on the way out, the target intercepts a fraction proportional to its radar cross section, and the return spreads again over a sphere of radius R on the way back. The echo power therefore falls as target range to the minus fourth. A standoff jammer at a fixed distance from the radar radiates one way, so its power arriving at the radar falls with its own distance squared but does not change as the target moves. Divide echo by jammer power and every constant is fixed except target range to the minus fourth. Define the burn-through range as the target range where echo and jammer power are equal. Then the ratio equals burn-through range over target range, all raised to the fourth power. In decibels this is forty times the base-ten logarithm of burn-through range over target range. Halving the target range multiplies the ratio by sixteen, about twelve decibels. At burn-through range 20 kilometers, a target at 10 kilometers gives ratio 16, and a target at 30 kilometers gives 16 over 81, about 0.198.

- **Proof:** The radar echo makes a round trip, so its power falls as target range to the minus fourth. A fixed standoff jammer's signal makes a one-way trip, so its power at the radar is constant as target range varies. The ratio therefore falls as range to the minus fourth. Defining burn-through range as the range where signal equals jamming replaces the constant with that range to the fourth.
- **Example:** If burn-through range is 20 kilometers, a target at 10 kilometers gives signal-to-jamming ratio 2 to the fourth, which is 16, or about 12.04 decibels. A target at 30 kilometers gives 16 divided by 81, about 0.198, or minus 7.04 decibels.

## [05:58] Bandwidth dilution and concentrating power  
`example` · 171 words · est. 68 s
*Visual equation:* `P_{\mathrm{in}}=P_J\min\!\left(1,\frac{B_S}{B_J}\right), \qquad \mathrm{PSD}=\frac{P_J}{B_J}`
*Interactive visual:* `InteractiveEquation`

A jammer has a fixed total power, so what matters to the victim is how much of that power lies inside the receiver passband. If the jammer spreads 200 watts uniformly over 40 megahertz while the victim listens with a 10 megahertz passband, only one quarter of the power, 50 watts, gets in. If the same 200 watts is concentrated into 10 megahertz, all 200 watts get in. That is a factor of four in effective jamming power. Because burn-through range scales as in-band jammer power to the minus one-fourth, multiplying jammer power by four multiplies burn-through range by four to the minus one-fourth, which is one over the square root of two, about 0.707. A burn-through range of 20 kilometers becomes about 14.14 kilometers. Concentrating power makes the jammer more effective at shorter range. A frequency-agile radar tries to force the jammer back to a wide barrage band, diluting its power, while the jammer tries to track the hops and stay narrow. That is the tug-of-war between attack and protection.

- **Example:** A jammer with 200 watts total and a victim receiver with 10 megahertz passband: spread over 40 megahertz, only one quarter of the power, 50 watts, enters the receiver. Concentrated into 10 megahertz, all 200 watts enter. Since burn-through range scales as in-band power to the minus one-fourth, multiplying power by four divides burn-through range by the square root of two.

## [07:06] Not only jamming, not only enemy effects  
`misconception` · 122 words · est. 49 s

Two misconceptions are common. The first says electronic warfare means jamming. Jamming is only one technique inside electronic attack; support is information collection, protection preserves friendly systems, and spectrum management coordinates frequency use. Directed energy and anti-radiation weapons belong to attack as well. The second misconception says electronic protection and self-protection are the same thing. Both protect the force, but electronic protection specifically addresses the effects of friendly or enemy use of the electromagnetic spectrum on friendly capability. Defensive electronic attack acts on the enemy by denying the enemy use of the spectrum to guide or trigger weapons. Flares, active decoys, and defensive jammers are defensive attack, not protection. Electronic protection includes frequency agility, emission control, electromagnetic hardening, training, and spectrum management.

- **Why does this work?:** Electronic protection covers the effects of both friendly and enemy electromagnetic energy on friendly systems. Self-protection is a broader force-protection idea, and defensive electronic attack uses the spectrum to act on enemy systems.
- **Example:** Flares, active decoys, towed decoys, defensive jammers, and directed-energy infrared countermeasures are defensive electronic attack. Frequency agility, emission control, hardening, and training are electronic protection.

## [07:55] Adaptive loops and modern spectrum operations  
`research` · 157 words · est. 63 s

Contemporary research pushes each division toward faster and more autonomous loops. Support uses wideband digital receivers and machine-learning classifiers to identify emitters from brief intercepts, and networked direction-finding localizes them in real time. Attack uses adaptive jamming that estimates a victim radar's waveform and adjusts modulation, timing, and power, along with high-power microwave and laser directed energy. Protection uses agile waveforms, multiple-input multiple-output antennas with spatial nulling, and strict emission control to force a jammer to spread its power. Spectrum management becomes an optimization problem in electromagnetic battle management, sometimes sharing bands with civilian networks. Satellite navigation jamming and spoofing make navigation warfare a prominent example. Modeling and simulation are essential because the closed loop among sensing, jamming, adaptation, and protection is far harder to predict than one scaling law. Later doctrinal updates, including the 2012 revision of FM 3-36, place electronic warfare alongside cyberspace operations under cyber electromagnetic activities, but the three divisions remain the core.

- **AI / research connection:** Cognitive electronic warfare uses wideband sensing and machine learning to classify emitters and adapt waveforms or power in a closed loop. Software-defined radios and phased arrays make frequency agility and spatial nulling practical.
- **notes:** Later Army doctrine groups electronic warfare with cyberspace operations under cyber electromagnetic activities and broader electromagnetic spectrum operations, while keeping the three divisions as the conceptual core.

## [08:58] Active recall: the three divisions  
`recall` · 24 words · est. 10 s

**Question:** What are the three divisions of electronic warfare in FM 3-36, and which one is considered a form of fires?

*Model answer (revealed after the thinking pause):* Electronic attack, electronic protection, and electronic warfare support. Electronic attack is considered a form of fires because it produces degrading, neutralizing, or destroying effects on enemy capabilities. Spectrum management is nested within electronic protection.

## [09:08] Answer: attack, protection, support  
`recall` · 110 words · est. 44 s

FM 3-36 defines three divisions: electronic attack, electronic protection, and electronic warfare support. Electronic attack uses electromagnetic energy, directed energy, or anti-radiation weapons with the intent to degrade, neutralize, or destroy enemy combat capability, and it is considered a form of fires. Electronic protection preserves friendly personnel, facilities, and equipment from the effects of friendly or enemy spectrum use. Electronic warfare support is commander-tasked collection that searches for, intercepts, identifies, and locates emitters for immediate threat recognition, targeting, planning, and future operations. Electromagnetic spectrum management is not a fourth division in this manual; it sits within electronic protection and is run by the spectrum manager in the G-6 or S-6.

## [09:52] Active recall: standoff versus self-screening  
`recall` · 26 words · est. 10 s

**Question:** How does the signal-to-jamming scaling with target range differ between a fixed standoff jammer and a self-screening jammer carried on the target?

*Model answer (revealed after the thinking pause):* A fixed standoff jammer gives signal-to-jamming proportional to burn-through range over target range to the fourth power, because only the echo makes a round trip. A self-screening jammer rides on the target, so both echo and jamming depend on the same range; the echo falls as range to the minus fourth and one-way jamming falls as range to the minus second, leaving an inverse-square law.

## [10:02] Answer: fourth power versus square  
`recall` · 131 words · est. 52 s

With a fixed standoff jammer, the jammer's distance from the radar does not change as the target moves, so jamming power at the radar is constant while the echo falls as target range to the minus fourth. The ratio is burn-through range over target range to the fourth power, and halving range multiplies it by sixteen. With a self-screening jammer on the target, both signals travel the same range. The echo still falls as range to the minus fourth, while one-way jamming falls as range to the minus second. Dividing gives a ratio proportional to range to the minus second, which equals burn-through range over target range squared. Halving range multiplies that ratio by only four. Any change in geometry requires re-deriving which paths lose power with which power of range.

## [10:54] Synthesis: three divisions, one spectrum  
`synthesis` · 150 words · est. 60 s
*Visual equation:* `\mathrm{EW}=\mathrm{EA}\cup\mathrm{EP}\cup\mathrm{ES}, \qquad \frac{S}{J}=\left(\frac{R_{\mathrm{BT}}}{R}\right)^4, \qquad P_{\mathrm{in}}=P_J\min\!\left(1,\frac{B_S}{B_J}\right)`

Let us gather the chapter. FM 3-36 defines electronic warfare as military action using electromagnetic and directed energy to control the spectrum or attack the enemy, and divides it into electronic attack, electronic protection, and electronic warfare support. Attack produces effects on the enemy and is a form of fires; it includes jamming, deception, directed energy, anti-radiation weapons, and defensive measures such as decoys and counter improvised explosive device jammers. Protection keeps friendly systems working against friendly and enemy electromagnetic effects, and includes spectrum management under the signal staff. Support is commander-tasked collection for immediate decisions. The standoff burn-through law scales as the fourth power of burn-through range over target range; the self-screening version scales as the square. Bandwidth dilution shows how a jammer's effective power depends on receiver bandwidth, linking attack and protection to spectrum management. Support observes, attack acts, protection preserves, the enemy adapts, and the loop repeats.

- **notes:** Electronic attack creates effects, electronic protection preserves friendly capability, electronic warfare support supplies commander-tasked information, and spectrum management inside protection allocates the shared resource. The range and bandwidth laws show why the three cannot be optimized separately.
