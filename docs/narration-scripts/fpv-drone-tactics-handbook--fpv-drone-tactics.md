# FPV Drone Tactics: Classic Strikes, Free Hunt, and Swarms

**Book:** `fpv-drone-tactics-handbook`  
**Lecture:** `fpv-drone-tactics`  
**Chapter:** `fpv-drone-tactics`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2260 · **Estimated narration time:** 15 min at 150 wpm

> A defensive analytical reading of an FPV tactics handbook: airframe characteristics, engagement timing, the Classic strike, Free Hunt as a random-search problem, swarm saturation, and layered countermeasures including electronic warfare.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why study a tactical handbook defensively?  
`opening` · 141 words · est. 56 s
*Concepts:* fpv-architecture, kill-chain-timing
*Interactive visual:* `InteractiveEquation`

The source handbook is written from the attacker's point of view. It describes the basic characteristics of first-person-view drones, nineteen tactical employment patterns, and a final chapter of countermeasures. In this lecture we read the first three tactical patterns defensively, as threat archetypes rather than as instructions. Those three patterns are the direct Classic strike, Free Hunt, and the FPV swarm. For each one we ask a simple question: what does this pattern demand from the attacker, and where are its timing, information, and capacity bottlenecks? That reframing turns a tactical catalogue into applied probability and systems analysis. We will build a warning-time model, a random-search detection curve, a jamming margin, and a swarm saturation formula. None of these is a recipe for harm. Each is a planning model that helps a defender see which lever a proposed countermeasure actually moves.

- **Notation:** FPV means first person view: the pilot flies through a live camera feed from the aircraft. The handbook catalogues nineteen tactical patterns and a chapter of countermeasures.
- **Prerequisites:** Distance equals speed times time, complementary probability, and the natural logarithm are enough for every calculation in this lecture.

## [00:56] What an FPV drone is made of  
`intuition` · 162 words · est. 65 s
*Concepts:* fpv-architecture, pilot-in-the-loop

Picture an FPV drone as a cheap airframe wrapped around two things: a camera and a radio link. The flight controller keeps the machine upright using gyroscopes and accelerometers. Motors and propellers turn battery energy into thrust. A video transmitter sends the camera picture back to the operator, and a command receiver carries stick inputs forward. In the tactical role the airframe is flown one way into a target, so the operator is the guidance law. That human in the loop is both an advantage and a weakness. It gives fine discrimination between targets and decoys, but it depends on a clear video picture and a working command link. Remove the link with jamming, or overload the operator with noise and speed, and the weapon's accuracy falls. That is why the radio link is the natural focus of electronic countermeasures. Fibre-optic variants remove that vulnerability by replacing radio with a thin optical tether, at the cost of limited range and extra handling.

- **Example:** A typical tactical quadcopter might weigh one to three kilograms, carry a warhead of similar order, fly at tens of metres per second, and stay aloft for ten to thirty minutes.
- **Notation:** The airframe is stabilised by a flight controller, while the operator closes the guidance loop through a video link and a command link.

## [02:01] The defensive time budget  
`rigor` · 151 words · est. 60 s
*Concepts:* kill-chain-timing
*Visual equation:* `T_w = \frac{R_d}{v}, \qquad R_{\min} = v\,t_{\text{react}}`
*Interactive visual:* `InteractiveEquation`

Air defence is a chain: detect, identify, decide, and engage. Suppose a drone is first reliably detected at range R sub d and closes at speed v. Then the warning time T sub w equals R sub d divided by v. If the defender's chain needs t react seconds, detection must happen no later than a range R min equal to v times t react. These are kinematic upper bounds, not promises, because terrain can hide the drone intermittently and acoustic or radar detection ranges are uncertain. Still, the scaling is decisive. Doubling detection range doubles warning time; doubling drone speed halves it. At forty metres per second, adding ten seconds to the defender's chain is equivalent to pushing the detection line four hundred metres farther out. Use the interactive equation to see the warning time, the remaining time to impact, and the detection range needed for a twenty-second reaction chain.

- **Why does this work?:** Warning time is just distance divided by closing speed. The required detection range grows linearly with both closing speed and the length of the defender's reaction chain.
- **Example:** At forty metres per second, a drone detected at one and a half kilometres gives thirty-seven and a half seconds. Once it is two hundred metres away, only five seconds remain.

## [03:01] The Classic pattern as a kill chain  
`rigor` · 164 words · est. 66 s
*Concepts:* fpv-architecture, kill-chain-timing

The handbook's first pattern, the Classic strike, is the baseline employment method. Reconnaissance finds a target, an FPV drone is launched, and the pilot flies it to that target, usually on a relatively direct terminal leg, often with another drone watching. The target is typically fixed or temporarily stopped: a vehicle under cover, a firing position, a shelter, or equipment. The strength of the pattern is precise effect at short reaction time from a cheap airframe. Its weakness is that it is a chain with several links. The target must be found and observed, the location must reach the launch crew, the drone must arrive in time, the pilot must reacquire the target through a small camera, and the link must survive to impact. Defensive leverage therefore lies in denying observation through camouflage and decoys, moving and dispersing targets, hardening assets with overhead netting and cover, detecting the drone forward of the asset, and attacking the radio link where the variant depends on radio.

- **Example:** Reconnaissance finds a vehicle under a tree line; a drone is launched from a concealed point; the pilot reacquires the vehicle visually and dives on it while a second drone observes.
- **Why does this work?:** Each link is a place to intervene: observation, launch, reacquisition, and terminal guidance.

## [04:07] Free Hunt is a search problem  
`rigor` · 208 words · est. 83 s
*Concepts:* free-hunt-search
*Visual equation:* `P_d(t) = 1 - e^{-Wvt/A}`
*Interactive visual:* `InteractiveEquation`

The second pattern, Free Hunt, does not fly to a preselected target. The drone patrols a route, loiters near a crossroads or tree line, or searches an area for a target of opportunity. That turns tactics into search theory. Let the search area be A, the effective sensor swath width be W, and the search speed be v. The drone sweeps new ground at rate W times v, so the fraction of the area covered per second is r equals W times v divided by A. In the random-search idealization, the target's location is unknown and roughly uniform, and each new swept patch has the same chance of revealing it. The fraction of target locations not yet covered is one minus P, where P is the detection probability accumulated so far. A short interval of searching converts that remaining fraction at rate r. That gives the differential equation dP over dt equals r times one minus P, with P of zero equal to zero. Separating variables and integrating gives minus natural log of one minus P equals r times t. Exponentiating and rearranging gives P equal to one minus e to the minus r t, which is one minus e to the minus W v t over A.

- **Notation:** W is the effective sensor swath width, v is search speed, A is the area containing the target, and t is elapsed search time.
- **Proof:** The detection probability follows from a constant hazard proportional to the fraction of the area not yet searched, which gives an exponential curve.

## [05:30] How long to reach ninety percent detection?  
`rigor` · 154 words · est. 62 s
*Concepts:* free-hunt-search
*Visual equation:* `t_{90} = \frac{A\ln 10}{Wv}`

Solving the detection curve for ninety percent gives one minus e to the minus r t ninety equals zero point nine. Rearranging gives e to the minus r t ninety equals zero point one. Taking natural logarithms gives r t ninety equals natural log of ten, which is about two point three zero three. Therefore t ninety equals A times natural log of ten divided by W times v. Notice what the defender controls in this formula. Camouflage and concealment shrink the effective swath W. Decoys create false targets. Dispersion enlarges the area A that must be searched. Movement and threat to the searcher shorten usable patrol time t. Because the curve saturates, halving the effective swath roughly doubles the time needed for ninety percent detection, while adding a single gun at the target does nothing to the search time at all. This is why passive measures can be quantitatively powerful against Free Hunt.

- **Why does this work?:** Because the detection curve is exponential, the last few percent of detection probability cost a great deal of search time. The time for ninety percent is about 2.3 time constants.

## [06:32] Worked example: searching a two square kilometre sector  
`example` · 191 words · est. 76 s
*Concepts:* free-hunt-search
*Visual equation:* `P_d(5\,\mathrm{min}) = 1 - e^{-0.45} \approx 0.362`

Let us put numbers on the model. A drone searches a sector of area two square kilometres, which is two million square metres. Its effective swath width is one hundred twenty metres and its speed is twenty-five metres per second. The sweep rate is one hundred twenty times twenty-five, which is three thousand square metres per second. Dividing by the area gives a dimensionless rate r of one point five times ten to the minus three per second. After five minutes, which is three hundred seconds, the exponent r t is one point five times ten to the minus three times three hundred, or zero point forty-five. The detection probability is one minus e to the minus zero point forty-five. Since e to the minus zero point forty-five is about zero point six three eight, the detection probability is about zero point three six two, or thirty-six percent. For ninety percent detection, take natural log of ten divided by r, giving fifteen hundred thirty-five seconds, or about twenty-five point six minutes. For comparison, after fifteen minutes the exponent is one point thirty-five and the detection probability rises to about seventy-four percent.

- **Example:** Area two square kilometres, swath one hundred twenty metres, speed twenty-five metres per second. Sweep rate is three thousand square metres per second and the dimensionless rate is zero point zero zero one five per second.

## [07:48] Swarm saturation: one minus p to the n  
`rigor` · 217 words · est. 87 s
*Concepts:* swarm-saturation
*Visual equation:* `P_{\text{breach}} = 1 - p^n`
*Interactive visual:* `InteractiveEquation`

The third pattern, the FPV swarm, uses several drones together, often from different directions or in timed waves, to overload detection, decision, and engagement capacity. The probability model is stark. Suppose n attackers approach independently and the defense stops any given one with probability p, with unlimited capacity and independent engagements. Each attacker leaks through with probability one minus p. All n are stopped only if every independent interception succeeds, which has probability p to the n. The probability that at least one gets through is therefore one minus p to the n. With p equal to zero point ninety-five and six attackers, the breach probability is one minus zero point ninety-five to the sixth, about twenty-six point five percent. With p equal to zero point eighty and six attackers, it is about seventy-four percent. The expected number of leakers is n times one minus p, which grows linearly with the number of attackers. Now add capacity limits. If the defense can make only k engagements against n attackers, at least n minus k attackers survive no matter how good each shot is, and with k independent shots each succeeding with probability p the expected number of survivors is n minus k p. Capacity, not accuracy, becomes the binding constraint once the swarm outnumbers the available engagements.

- **Proof:** If every attacker is stopped independently with probability p, the probability that all n are stopped is p to the n. The complement is the probability that at least one survives.
- **Example:** With interception probability zero point eight and six attackers, the breach probability is one minus zero point eight to the sixth, about seventy-four percent.

## [09:15] Why jamming is a layer, not an off switch  
`misconception` · 193 words · est. 77 s
*Concepts:* layered-countermeasures
*Visual equation:* `\frac{J}{S} = \frac{P_J G_J}{P_S G_S}\left(\frac{d_S}{d_J}\right)^2`

A common misconception is that electronic warfare is a universal off switch for FPV drones. It is not. Jamming is effective only when the drone depends on a radio link, when the jammer is in the right band and geometry, and when the jamming-to-signal ratio at the drone receiver is large enough. In a line-of-sight same-band model, the signal power falls with the square of the controller distance and the jammer power falls with the square of the jammer distance, so their ratio is the power-gain ratio times the squared ratio of controller distance to jammer distance. With equal power-gain products, a controller five kilometres away and a jammer one kilometre away give a ratio of twenty-five, about fourteen decibels. Move the jammer ten times closer and the margin improves by twenty decibels. But a fibre-optic FPV drone has no radio control or video link at all, so radio-frequency jamming cannot break the operator's loop. An autonomous terminal seeker may ignore jamming once it has locked on. And a jammer that radiates strongly is itself detectable. Electronic warfare belongs in a layered defence alongside passive protection, detection, hardening, and kinetic or soft-kill options.

- **Why does this work?:** Jamming works only through a susceptible link. A fibre-optic drone has no radio link to jam, and an autonomous terminal seeker may ignore jamming after lock-on.
- **Example:** With equal power-gain products, a controller five kilometres away and a jammer one kilometre away give a jamming-to-signal ratio of twenty-five, about fourteen decibels.

## [10:32] From handbook taxonomy to counter-UAS systems  
`research` · 167 words · est. 67 s
*Concepts:* layered-countermeasures, swarm-saturation
*Interactive visual:* `Why`

Why should an engineer or applied mathematician care about a tactical handbook? Because its patterns map directly onto standard mathematical structures. Free Hunt is a search process. A swarm is a parallel reliability system with capacity constraints. Warning time is a kinematic deadline. Jamming is a link-budget contest governed by geometry and antenna gains. Modern counter-UAS work builds on these ideas with richer models. Passive radio-frequency sensing asks how early a control or video transmitter can be detected and localised. Acoustic arrays exploit the characteristic tones of motors and propellers. Radar micro-Doppler signatures classify propeller motion. Sensor fusion reduces false alarms and fills gaps left by terrain. Operations research compares architectures by breach probability, expected cost per stopped attacker, and engagements available in a time window. Because cheap airframes evolve quickly, defenses that depend on a single signature or frequency age badly. The argument for layers is not bureaucratic caution; it is the same redundancy logic that appears in the swarm formula itself, applied to the defender.

- **AI / research connection:** Counter-UAS research fuses passive radio sensing, acoustic arrays, radar micro-Doppler signatures, and computer vision. Operations research models use search theory, queuing, reliability, and cost-exchange analysis to allocate sensors and interceptors under uncertainty.

## [11:39] Active recall: warning time and reaction range  
`recall` · 37 words · est. 15 s
*Concepts:* kill-chain-timing

**Question:** A drone is detected at one point two kilometres and closes at thirty metres per second. How much warning time does the defender have, and what detection range is needed for a twenty-second reaction chain?

*Model answer (revealed after the thinking pause):* Warning time is twelve hundred divided by thirty, which is forty seconds. The required detection range for a twenty-second reaction chain is thirty times twenty, which is six hundred metres.

## [11:54] Answer: forty seconds and six hundred metres  
`recall` · 79 words · est. 32 s
*Concepts:* kill-chain-timing

Answer. One point two kilometres is twelve hundred metres. Dividing by thirty metres per second gives forty seconds of warning time. For a twenty-second reaction chain, the detection range must be at least thirty metres per second times twenty seconds, which is six hundred metres. If detection happens closer than that, the defender cannot finish the detect, identify, decide, and engage sequence before the drone arrives, unless part of the chain is automated or the drone slows or diverts.

## [12:25] Active recall: the Free Hunt detection formula  
`recall` · 27 words · est. 11 s
*Concepts:* free-hunt-search

**Question:** Write the random-search detection probability in words and explain what happens to the time for ninety percent detection when the effective sensor swath is halved.

*Model answer (revealed after the thinking pause):* Detection probability is one minus e to the minus W times v times t divided by A. Because t ninety equals A times natural log of ten divided by W times v, halving the effective swath doubles the time needed to reach ninety percent detection.

## [12:36] Answer: exponential detection and doubled search time  
`recall` · 89 words · est. 36 s
*Concepts:* free-hunt-search

Answer. Detection probability equals one minus e to the minus W times v times t divided by A, where W is the effective swath width, v is search speed, t is time, and A is the search area. The time for ninety percent detection equals A times natural log of ten divided by W times v. The swath W sits in the denominator, so halving it doubles that time. The same reasoning applies to any change in speed or area that halves the product W times v over A.

## [13:12] Synthesis: bottlenecks, layers, and numbers  
`synthesis` · 179 words · est. 72 s
*Concepts:* fpv-architecture, kill-chain-timing, free-hunt-search, swarm-saturation, layered-countermeasures
*Visual equation:* `T_w = \frac{R_d}{v}, \qquad P_d = 1 - e^{-Wvt/A}, \qquad P_{\text{breach}} = 1 - p^n`

Let us bring the lecture together. The first three handbook patterns exploit three different bottlenecks. The Classic strike compresses the engagement window, so warning time and target exposure are the defender's levers. Free Hunt turns patrol time into detection probability, and the exponential search curve shows why camouflage, cover, dispersal, and decoys can matter more than another weapon at the target. The FPV swarm attacks probability and capacity together: the breach probability one minus p to the n rises quickly with the number of attackers, and a fixed number of engagements imposes a hard floor of n minus k leakers. Countermeasures mirror this structure. Detection buys warning time. Electronic warfare attacks a radio link, with a margin set by power, antenna gain, and geometry, but it does nothing to a fibre-optic drone and may do little to an autonomous seeker. Passive protection reduces the value of a hit, and interception provides the last layer. When you evaluate any proposed countermeasure, ask which term it changes, detection range, speed, swath, area, interception probability, or engagement capacity, and by how much.

- **Prerequisites:** Make sure you can explain why warning time scales linearly with detection range and why the breach probability rises so quickly with the number of attackers. Then the policy conclusions follow from the formulas.

## [14:23] Revision: five takeaway sentences  
`revision` · 101 words · est. 40 s
*Concepts:* kill-chain-timing, free-hunt-search, swarm-saturation, layered-countermeasures

Revision. First, warning time is detection range divided by closing speed, and a reaction chain needs detection at speed times reaction time. Second, the Classic strike is a kill chain whose links are observation, launch, reacquisition, guidance, and effect. Third, Free Hunt follows an exponential detection curve, with ninety percent detection taking about two point three time constants. Fourth, swarm breach probability is one minus p to the n, and limited engagement capacity leaves at least n minus k leakers. Fifth, electronic warfare is geometry-dependent and link-specific, so effective defense layers detection, passive protection, electronic attack, and physical or kinetic defeat.
