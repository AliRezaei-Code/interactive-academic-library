# Countermeasures Against FPV Drones: Active, Passive, and Individual Protection

**Book:** `fpv-drone-tactics-handbook`  
**Lecture:** `countermeasures-fpv`  
**Chapter:** `countermeasures-fpv`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 17 · **Words:** 2934 · **Estimated narration time:** 20 min at 150 wpm

> The handbook's full countermeasure chapter in English: active measures, passive protection, exposure-time and barrier-material calculations, the 35 individual recommendations, and layered-defense logic.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] A comprehensive approach to drone protection  
`opening` · 152 words · est. 61 s
*Concepts:* active-countermeasures, passive-protection
*Interactive visual:* `InteractiveEquation`

The handbook's countermeasure chapter starts from one principle. Fighting FPV drones requires a comprehensive approach that combines active and passive measures, implemented both at unit level and by every individual service member. Active measures detect, disrupt, or destroy the threat: finding launch crews, early warning, electronic suppression, fire, net capture, manoeuvre, and faster logistics. Passive measures reduce exposure and consequences: fortification, camouflage, false positions, barriers, smoke, vehicle protection, and discipline. The chapter then gives a long list of general recommendations drawn from experience. This lecture translates and explains that whole chapter. In this opening we look at the framework, then examine active measures, passive measures, and the individual rules grouped by theme. We also derive two simple planning calculations: exposure time in a threatened zone, and the amount of rope needed for an anti-drone curtain. The aim is to turn the handbook's field advice into a structured picture a defender can use.

- **Notation:** Active measures act on the drone, its operator, or the mission. Passive measures reduce exposure or consequences without directly attacking the drone.
- **Prerequisites:** Distance equals speed times time, elementary geometry for spacing and area, and the complement rule for independent probability.

## [01:00] Exposure time: why speed matters  
`rigor` · 195 words · est. 78 s
*Concepts:* active-countermeasures
*Visual equation:* `t_{\text{exposure}}=\frac{d}{v},\qquad v_{\mathrm{m/s}}=\frac{v_{\mathrm{km/h}}}{3.6}`
*Interactive visual:* `InteractiveEquation`

Consider the simplest active measure that every vehicle can use: shorten the time spent inside the drone's reachable zone. If the exposed route has length d and the vehicle travels at average speed v, exposure time is t equals d divided by v. The handbook gives a concrete example. An enduro-type motorcycle at about eighty kilometres per hour crosses five kilometres in about four minutes. The exact calculation is five divided by eighty hours, which is zero point zero six two five hours, or three point seven five minutes. A convoy at twenty kilometres per hour takes fifteen minutes for the same distance, four times longer. That matters because a drone operator needs time to detect, identify, decide, and strike. Reducing exposure time shrinks that interval. But notice a subtle distinction. Exposure time is not the same as warning time. A fast vehicle spends less time in the zone, yet the people inside still need warning, cover, and a protected destination. Speed reduces exposure; it does not make the vehicle invisible. The interactive equation shows how distance and speed change both the exposure time in minutes and the distance covered during a twenty-second warning window.

- **Notation:** Exposure time is the length of the exposed route divided by vehicle speed. Convert minutes to hours when speed is in kilometres per hour.
- **Example:** Five kilometres at eighty kilometres per hour takes three point seven five minutes. At twenty kilometres per hour it takes fifteen minutes.

## [02:18] Active measures: detect, disrupt, destroy  
`rigor` · 207 words · est. 83 s
*Concepts:* active-countermeasures

The handbook lists active measures in a practical sequence. First, find and destroy drone-operator crews. Probable signs include launch sites, antennas, specially prepared launch pads, traces of ammunition disassembly, packaging and boxes, unremarkable passenger cars, and relay devices on tall buildings or infrastructure. Second, detect early and warn. Detection can be visual, by sound, by a detector or analyzer, or by a report from headquarters, an observation post, or neighbouring units. Third, apply electronic suppression against control, video, and satellite-navigation frequencies. Fourth, reduce time in the likely strike zone using speed. Fifth, apply fire. The handbook gives priority to smoothbore shotguns up to about fifty metres and later warns that rifle fire is inefficient against small fast targets and makes the shooter static. Sixth, use mechanical capture devices, net launchers effective at about twenty to thirty metres. Seventh, manoeuvre: disperse, take cover, and move actively when threatened. Eighth, use heavy copters and ground robotic platforms for ammunition, water, food, and casualty evacuation so fewer people are exposed. Finally, the handbook mentions prospective wide-beam laser devices to dazzle drone cameras. Notice that active measures are not all about shooting. Detection, warning, electronic suppression, logistics, and exposure reduction are active because they act on the threat or the mission.

- **Example:** Active measures include locating launch crews by antennas, prepared pads, packaging, and vehicles; early detection by sight, sound, or detector; electronic suppression of control and video; shotgun fire up to about fifty metres; and net capture at twenty to thirty metres.

## [03:41] Passive measures: hide, harden, deceive  
`intuition` · 214 words · est. 86 s
*Concepts:* passive-protection, signature-discipline, field-fortification

Passive measures change the target rather than attacking the drone. The handbook emphasizes additional fortification. Make anti-drone niches and small covered recesses, use bent or L-shaped exits, hang a protective blanket at the entrance, and prepare a second exit in case the first is blocked. Rope anti-drone curtains use four to five millimetre rope or cord, about six metres long, up to four metres high, with hanging ropes spaced about twenty centimetres apart. Cheap fishing nets can screen routes; the handbook gives dimensions up to eighty metres long and four metres high and a cost around one thousand rubles. For camouflage, use nets with irregular shapes, placed about zero point three to zero point five metres from vehicles in tree shade or inside ruins; use thermal covers; and control everything that glints or stands out from the air, such as plastic film, white bags, trash, fresh soil, and vehicle glass. Build false positions with heat sources, lights, vehicle mockups, and simulated activity. Screen routes with nets. Add canopies, cages, shields, chains, and rubber anti-fragmentation layers to vehicles without overloading them. Plan around weather, terrain, and time of day. Use smoke and aerosol screens, both real and false. The theme is to lower the chance of being seen and the harm a hit can cause.

- **Example:** Anti-drone niches, L-shaped bunker exits, a second exit, hanging blankets, rope curtains of four to five millimetre cord spaced twenty centimetres apart, and fishing-net screens up to eighty metres long and four metres high.

## [05:07] Worked example: exposure time and a rope curtain  
`example` · 202 words · est. 81 s
*Concepts:* active-countermeasures, field-fortification
*Visual equation:* `t=\frac{5}{80}\ \mathrm{h}=3.75\ \mathrm{min},\qquad N=\left\lceil\frac{60}{0.20}\right\rceil+1=301,\qquad L=301\times4=1204\ \mathrm{m}`

Here is a worked example with both planning formulas. First, exposure time. A unit must cross five kilometres of road observed by drones. At eighty kilometres per hour, time is five divided by eighty hours, which is zero point zero six two five hours, or three point seven five minutes. At twenty kilometres per hour, time is five divided by twenty hours, which is zero point twenty-five hours, or fifteen minutes. The slower convoy is exposed four times as long. Second, barrier material. A rope curtain must span sixty metres with hanging ropes spaced zero point twenty metres apart and four metres high. The number of spaces is sixty divided by zero point two, which is three hundred. Adding one for the far edge gives three hundred one ropes. Each rope is four metres high, so total rope length is three hundred one times four, which equals one thousand two hundred four metres. The curtain covers sixty times four, or two hundred forty square metres. Compare that with a cheap eighty-by-four-metre fishing-net screen, which covers three hundred twenty square metres and requires no cutting of hundreds of ropes. The two options have different properties; the calculation simply makes the resource cost visible.

- **Example:** Five kilometres at eighty versus twenty kilometres per hour, and a sixty-metre-wide curtain four metres high with twenty-centimetre rope spacing.

## [06:28] Masking and concealment rules 1 to 9  
`intuition` · 214 words · est. 86 s
*Concepts:* signature-discipline

The handbook's individual recommendations begin with masking. Hide from air observation using canopies, cloth nets, branches, grass, and leaves. Polyethylene film, white sacks, household trash, fresh soil, and visible movement reveal a position. You are less visible when you stay still, keep in the shade of buildings or objects, sit rather than lie so your silhouette is smaller, and match your uniform to the terrain. Avoid sudden movements and running. Dusk, night, fog, and rain are safer times, and thermal covers help against thermal cameras. Place vehicles in tree lines, inside or beside buildings and hangars, move them, and build simple camouflaged canopies. Cover vehicle glass because it glints. If the enemy is north, park on the south side of a building. Do not leave transport next to positions; keep it hidden and ready for quick departure. Collect trash in bags and in a separate pit. Check your own camouflage by sending up a friendly drone to look for revealing signs. Camouflage nets should have irregular, vague silhouettes. Hide satellite dishes in a pit because they heat up. Build false positions with mockups and night fires in empty shelters. Observe blackout discipline. Keep conversations in cover, do not cluster to smoke, do not wander around positions, and keep quiet enough to hear approaching drones.

- **Example:** At night a cigarette ember, campfire, flashlight, headlights, or phone screen can attract a drone. Scattered ration packaging, bottles, plastic, and fresh soil reveal a position from the air.

## [07:53] Fortification, barriers, electronic warfare, and transport rules 10 to 19  
`rigor` · 262 words · est. 105 s
*Concepts:* field-fortification, active-countermeasures

Recommendations ten to nineteen cover fortification, barriers, electronic warfare, and transport. Dig a side niche at the bottom of a trench to protect against fragments from shelling, FPV strikes, and dropped munitions. Give bunker exits a bend or L-shape, hang a protective blanket at the entrance, and prepare a second exit. Build rope anti-drone curtains four to five millimetres thick, six metres long, up to four metres high, with twenty-centimetre spacing. Use cheap fishing-net screens up to eighty metres by four metres and add canopies and overhangs. Prepare smoke grenades twenty to thirty metres from positions and give people instant smoke grenades. Add canopies, cages, shields, nets, chains, and one-centimetre rubber anti-fragmentation layers to vehicles without overloading them. An ideal platoon electronic-warfare kit includes a spectrum analyzer and drone detector, a device to intercept FPV video, a portable broadband dome jammer, and individual mobile suppressors; vehicles should carry a dome system. Do not cover the vehicle jammer with camouflage netting, and keep its battery charged. Aircraft and larger drones can carry onboard electronic warfare. The handbook also describes using an FPV monitor or goggles to search for an enemy drone's video channel, commonly around five point eight gigahertz, and setting a friendly video transmitter to the same channel at maximum power to create interference, coordinated to avoid affecting friendly systems. Heavy robotic platforms and heavy drones for logistics and casualty evacuation reduce personnel losses. These are practical engineering and field measures, but each has limits: fiber-optic drones have no radio link to jam, and jammers can fail or interfere with friendly equipment.

- **Notation:** A dome suppression system is a broadband jammer intended to cover a local area; an individual mobile suppressor is a smaller personal jammer.
- **Example:** Do not cover a vehicle jammer with a camouflage net, and check its battery. Fiber-optic drones ignore the radio link entirely.

## [09:38] Reaction on detecting a drone: rules 20 to 29  
`intuition` · 305 words · est. 122 s
*Concepts:* drone-contact-reaction

Recommendations twenty to twenty-nine describe what to do when a drone appears. Listen to sounds and watch the sky. Sound is often the first warning, especially at night, and you should pass the warning on immediately. Treat every unmanned aircraft as hostile. Learn to tell a reconnaissance fixed-wing drone, which is quieter and steadier, from an FPV drone, which is shriller and changes pitch sharply under acceleration. Plan movement based on known drone activity in the area. Avoid open postcard routes. Move along tree lines, move from building to building in built-up areas, keep at least five metres between people in a group of three, and move in small groups to a control point or cover. A reconnaissance drone is often a precursor to an FPV strike. If you see one while moving, do not lead it to your own positions; take cover, wait, and avoid revealing your unit. In woodland, stand against a tree trunk and stay still. While moving, scan the sky by sectors, note the nearest cover, and remember that a shell crater is not a safe place. If you hear an FPV drone, get to cover immediately. In the open, make sudden sharp movements, leave the operator's observation sector, and dive sideways during an attack. If a drone is twenty to thirty metres away, do not freeze and hope it misses you. Move. Rifle fire is inefficient against small fast targets and makes you static; a shotgun has a chance at close range up to about fifty metres, especially with two shooters and practice. The handbook also reports cases of operators playing with a victim, and says quick dodging, cover such as a forty-centimetre tree trunk, and throwing objects can improve survival. These are field observations, not guarantees; the core principle is to avoid freezing and to break line of sight.

- **Example:** A reconnaissance drone is often quieter and steadier; an FPV drone is shriller and changes pitch sharply under acceleration. Up to eighty percent of FPV attacks on vehicles come from the rear or flanks, according to the handbook.

## [11:40] Vehicle movement and downed-drone rules 30 to 35  
`intuition` · 219 words · est. 88 s
*Concepts:* drone-contact-reaction, signature-discipline

Recommendations thirty to thirty-five focus on vehicles and suspicious drones. In a vehicle, watch the sky behind and on the flanks, because the handbook says up to eighty percent of FPV attacks on vehicles come from the rear or sides. On dangerous stretches drive at the highest safe speed and avoid long routes. If a kamikaze drone is detected, pull off the road, preferably toward a tree line or buildings, stop, and disperse quickly. Trying to outrun an FPV drone along a road has very little chance of success. When a vehicle stops, everyone should get out fast; nobody should cluster or argue about who unloads. Clustering raises the target's priority, and time works against you. High-speed enduro motorcycles, buggies, and quad bikes with trained drivers improve survivability and logistics. Electric vehicles are quieter and let drivers and passengers hear drones earlier. Extreme driving requires serious training day and night, including remembering landmarks so they can be found in darkness. Finally, if you find an FPV drone on the ground, especially if it is beeping near positions, do not run to it hoping for a trophy. It may be a trap. Do not approach from the camera side, do not touch it, mark it from a distance, and report it to your commander. A specialist will deal with it.

- **Example:** When a vehicle stops, everyone should exit quickly and disperse. A beeping drone on the ground may be a booby trap; do not approach from the camera side or touch it.

## [13:08] Why layering beats any single measure  
`rigor` · 203 words · est. 81 s
*Concepts:* active-countermeasures, passive-protection
*Visual equation:* `P_{\text{pass}}=1-\prod_{i=1}^{m}(1-q_i)`

Why does the handbook insist on combining active measures, passive protection, and individual discipline? Because each layer fails in a different way. Camouflage hides you from a camera but does not stop a drone already overhead. A shotgun works at close range but not at two kilometres. Jamming breaks a radio link but not a fiber-optic cable. Model the layers with probability. If independent layers each stop or reduce a threat with probabilities q one through q m, the chance that at least one works is one minus the product of one minus q i. Two layers at zero point five each give one minus zero point five squared, which is zero point seventy-five, not zero point five. Layering raises reliability, but the layers must be independent and available under stress. Passive measures also change exposure and detection probability before the drone arrives. Active measures impose delay or attrition. And because an attacker only needs one success among many drones, cheap mass yields leak probability one minus p to the n; capacity and redundancy matter more than a single perfect countermeasure. The handbook's recommendations are practical heuristics that map onto these variables: detection range, false-alarm rate, jammer effectiveness, barrier performance, and reaction time.

- **Why does this work?:** If independent protective layers each have probability q of stopping a threat, the chance at least one works is one minus the product of their failure probabilities.
- **Example:** Two independent layers each with success probability zero point five give one minus zero point five squared, which is zero point seventy-five.

## [14:29] Research connections in counter-UAS protection  
`research` · 147 words · est. 59 s
*Concepts:* active-countermeasures, passive-protection

Modern counter-UAS research studies the same layers the handbook describes. Passive radio-frequency sensors look for control and video emissions. Acoustic arrays detect motor and propeller tones. Radar exploits micro-Doppler signatures from spinning propellers. Optical and thermal cameras confirm contacts near the defended asset. Sensor fusion combines them to reduce false alarms and extend warning time. Smoke and aerosol research studies how particle size, wind, and duration affect visual and thermal obscuration. Barrier research tests how nets, ropes, and overhead covers interact with small airframes and fuzes. Electronic-warfare research studies adaptive waveforms, home-on-jam receivers, and fiber-optic control. Operations research compares architectures by detection probability, engagement capacity, cost per stop, and risk to protected assets. The handbook's field heuristics, such as rope curtains, fishing nets, thermal covers, and improvised video interference, are useful starting points; engineering research tests which ones work reliably under real weather, terrain, and drone variants.

- **Notation:** Micro-Doppler signature is the small frequency shift caused by moving parts such as propellers; it helps radar distinguish drones from birds or clutter.

## [15:28] Active recall: exposure time and curtain length  
`recall` · 39 words · est. 16 s
*Concepts:* active-countermeasures, field-fortification

**Question:** A vehicle crosses four kilometres of exposed road at sixty kilometres per hour. A rope curtain spans forty metres with ropes every twenty-five centimetres, each three metres high. What are the exposure time and total rope length?

*Model answer (revealed after the thinking pause):* Exposure time is four divided by sixty hours, which is four minutes. Rope count is ceiling of forty divided by zero point twenty-five, which is one hundred sixty, plus one equals one hundred sixty-one ropes. Total rope length is one hundred sixty-one times three, which is four hundred eighty-three metres.

## [15:43] Answer: four minutes and four hundred eighty-three metres  
`recall` · 103 words · est. 41 s
*Concepts:* active-countermeasures, field-fortification

Answer. Exposure time is distance divided by speed: four kilometres divided by sixty kilometres per hour equals zero point zero six six seven hours, which is four minutes. For the curtain, width divided by spacing is forty divided by zero point twenty-five, which equals one hundred sixty spaces. Add one for the far edge, giving one hundred sixty-one ropes. Each rope is three metres high, so total rope length is one hundred sixty-one times three, which equals four hundred eighty-three metres. Notice how spacing enters the rope count and height enters total length; both must be converted to the same units before calculating.

## [16:24] Active recall: layered probability and downed drones  
`recall` · 34 words · est. 14 s
*Concepts:* passive-protection, drone-contact-reaction

**Question:** Two independent protective layers each work with probability zero point six. What is the probability at least one layer works? And what should you do with a beeping drone on the ground?

*Model answer (revealed after the thinking pause):* At least one layer works with probability one minus zero point four squared, which is zero point eight four, or eighty-four percent. A beeping drone on the ground may be a trap: do not touch it, do not approach from the camera side, mark it from a distance, and report it.

## [16:38] Answer: eighty-four percent, and treat the drone as a trap  
`recall` · 103 words · est. 41 s
*Concepts:* passive-protection, drone-contact-reaction

Answer. If each layer fails with probability zero point four, both fail with probability zero point four times zero point four, which is zero point sixteen. So at least one works with probability one minus zero point sixteen, which is zero point eighty-four, or eighty-four percent. Remember that this assumes the layers are independent and actually available. For a beeping drone on the ground, the handbook warns of traps with acoustic lures, motion or magnetic triggers, anti-tamper charges, beacons, and contaminated casings. Do not touch it, do not approach from the camera side, mark it from cover, and report it to a specialist.

## [17:19] Synthesis: a layered field system  
`synthesis` · 221 words · est. 88 s
*Concepts:* active-countermeasures, passive-protection, signature-discipline, field-fortification, drone-contact-reaction
*Visual equation:* `t=\frac{d}{v},\qquad N=\left\lceil\frac{w}{s}\right\rceil+1,\qquad P_{\text{pass}}=1-\prod_i(1-q_i)`

Let us bring the countermeasure chapter together. The handbook's framework combines active measures, passive protection, and individual discipline. Active measures detect early, warn quickly, suppress radio links, attack launch crews, capture or shoot down drones at close range, reduce exposure through speed, and use robotics for logistics. Passive measures harden positions with niches, bends, second exits, rope curtains, and fishing nets; camouflage vehicles and positions; build false positions; screen routes; add vehicle protection; plan around weather and terrain; and use smoke. The individual rules turn these into daily habits: hide from the air, control light, trash, and glass glare, cover vehicle jammer batteries, scan the sky by sectors, move in dispersed small groups, take cover immediately when a drone is heard, do not freeze at close range, watch rear and flanks in vehicles, get out and disperse when a vehicle stops, and treat a downed or beeping drone as a trap. The quantitative tools are simple: exposure time equals distance over speed; rope count is ceiling of width over spacing plus one, total length is rope count times height; and layered survival is one minus the product of failure probabilities. The deepest lesson is redundancy. No single gadget or rule covers every drone variant, so protection has to be layered across sensors, concealment, barriers, electronic warfare, fire, movement, and trained people.

- **Prerequisites:** Before finishing this chapter, make sure you can calculate exposure time, rope count and total length, and explain why a single countermeasure is fragile.

## [18:48] Revision: five takeaway sentences  
`revision` · 114 words · est. 46 s
*Concepts:* active-countermeasures, passive-protection, drone-contact-reaction

Revision. First, the handbook divides countermeasures into active measures, passive protection, and individual discipline. Second, exposure time is distance divided by speed, and higher speed reduces time in the strike zone but does not replace warning or cover. Third, rope curtains need ceiling of width over spacing plus one ropes, and total rope length equals rope count times height. Fourth, layered probability is one minus the product of failure probabilities, so redundancy matters. Fifth, individual discipline includes hiding from the air, controlling light and trash, scanning the sky, moving in dispersed small groups, taking cover immediately when a drone is heard, watching vehicle rear and flanks, and never touching a downed or beeping drone.
