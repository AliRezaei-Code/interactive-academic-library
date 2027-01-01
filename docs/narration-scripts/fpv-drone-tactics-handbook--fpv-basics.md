# FPV Drone Basics: Airframe, Links, Performance, and Crew

**Book:** `fpv-drone-tactics-handbook`  
**Lecture:** `fpv-basics`  
**Chapter:** `fpv-basics`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2084 · **Estimated narration time:** 14 min at 150 wpm

> A translation-based English guide to the handbook's basic-characteristics chapter: FPV components, advantages and limits, typical seven-inch specifications, range and reserve arithmetic, crew roles, and turnaround time.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] What an FPV drone is  
`opening` · 158 words · est. 63 s
*Concepts:* fpv-airframe-components, live-video-loop
*Interactive visual:* `InteractiveEquation`

This chapter answers a basic question: what is an FPV drone and what can it do? FPV stands for first person view. The aircraft carries a video camera and sends the picture in real time to goggles or a helmet, so the operator flies from the aircraft's viewpoint. The handbook lists the advantages over an ordinary camera quadcopter: first-person control, immediate response and maximum control, high manoeuvrability and speed up to about one hundred twenty kilometres per hour, modular construction that allows quick changes to configuration and settings, adaptability to the mission, and low cost, around forty to fifty thousand rubles on average in the source's market. It also lists the drawbacks: average flight duration of seven to ten minutes, range up to about ten kilometres without a relay, and the need to select and train a pilot, with training taking at least a month. Those strengths and limits explain almost everything the drone can and cannot do.

- **Notation:** FPV means first person view: the pilot sees a live camera feed from the aircraft through goggles or a screen.
- **Prerequisites:** Distance equals speed times time, minutes convert to hours by dividing by sixty, and energy equals power times time.

## [01:03] A flying battery with a camera and a radio link  
`intuition` · 144 words · est. 58 s
*Concepts:* endurance-payload-tradeoff, modularity-adaptation

Think of an FPV drone as a flying battery with a camera and a radio link. Almost every design choice follows from that. The battery must be light enough to lift, so flight time is measured in minutes. The camera and video transmitter must deliver a picture quickly enough for a human to react, so latency and link quality sit inside the guidance loop. The frame and motors must lift a payload while staying cheap enough to lose, so the airframe is light and modular rather than armoured. The crew is part of the system too. The operator is effectively the guidance computer, and a practised crew can prepare a launch in about two minutes. That is why the handbook lists pilot selection and training as a disadvantage. The hardware is cheap, but the human skill needed to use it well is not automatic.

- **Example:** A seven-inch airframe can carry up to two point five kilograms, fly up to one hundred twenty kilometres per hour, and stay up for up to ten minutes.

## [02:00] Frame, motors, controllers, camera, and links  
`rigor` · 164 words · est. 66 s
*Concepts:* fpv-airframe-components, live-video-loop

The handbook's component diagram shows how the pieces fit together. The frame carries the motors, battery, electronics, camera, and payload. Each motor turns a propeller. Electronic speed controllers, called ESCs, convert battery power into timed three-phase currents that spin the motors at the commanded speed. The flight controller reads gyroscopes and accelerometers and adjusts motor commands many times per second to stabilize the airframe. A video camera feeds the video transmitter, whose antenna sends the picture to the operator's goggles or screen. A separate command receiver and antenna receive stick inputs from the operator's transmitter. The battery powers the whole system. The complete set to fly also includes the video goggles, battery, and control transmitter. The handbook lists the crew separately because someone must prepare the aircraft, check the battery and link, mount the payload, fly it, and record or assess the result. The same modularity that makes the drone cheap also lets crews swap antennas, radios, cameras, motors, and payloads as conditions change.

- **Notation:** ESC means electronic speed controller; VTX means video transmitter; RC means radio control.
- **Example:** Four brushless motors each have an ESC. The flight controller stabilizes attitude; the camera and video transmitter send the pilot's view; the command receiver carries stick inputs.

## [03:06] The typical seven-inch envelope  
`rigor` · 165 words · est. 66 s
*Concepts:* endurance-payload-tradeoff, fpv-mass-adoption

The handbook gives a typical specification set for a seven-inch FPV drone. These are representative values from the source, not universal constants. Drone size is seven inches, meaning the propeller class. Payload capacity is up to two point five kilograms. Maximum speed with payload is up to one hundred twenty kilometres per hour. Flight time with payload is up to ten minutes. Range with payload without a relay is ten to twelve kilometres. Preparation time for launch is about two minutes. A seven-inch airframe sits in the middle of the small multirotor range: big enough to carry a meaningful payload and handle some wind, small enough to be built cheaply and carried in a backpack. The payload figure explains why the same class can carry a warhead, a mine, a loudspeaker, leaflets, or supplies. The speed and endurance figures explain the tactical rhythm. Launch takes about two minutes, flight lasts minutes, and without a relay the target must be within roughly ten to twelve kilometres.

- **Example:** Representative handbook figures: seven-inch class, payload up to two point five kilograms, speed with payload up to one hundred twenty kilometres per hour, flight time up to ten minutes, range ten to twelve kilometres without relay, launch preparation about two minutes.

## [04:12] Range, endurance, and reserve  
`rigor` · 186 words · est. 74 s
*Concepts:* endurance-payload-tradeoff
*Visual equation:* `R_{\max}=vE,\qquad R_{\text{eff}}=vE(1-r)`
*Interactive visual:* `InteractiveEquation`

Let us put numbers on the envelope. If speed is v and endurance is E, maximum kinematic range is v times E, with E expressed in hours. Ten minutes is one sixth of an hour, or zero point one six six seven hours. At one hundred kilometres per hour, maximum distance is sixteen point seven kilometres. But a drone cannot use its entire battery flying outbound. It needs margin to search, correct for wind, manoeuvre, or recover. If a fraction r of the endurance is reserved, effective range is v times E times one minus r. With a twenty-five percent reserve, effective range at one hundred kilometres per hour falls from sixteen point seven to twelve point five kilometres. That matches the handbook's ten to twelve kilometre figure quite well once wind and payload are included. Notice the defensive implication. A loaded seven-inch drone has only minutes of flight. Its launch point must be within that radius, and the crew must know roughly where the target is before launch. Reconnaissance and target cueing are therefore not optional details; they are what make short-endurance FPV strikes possible.

- **Why does this work?:** Distance equals speed times time. Holding back a fraction r of the endurance as reserve reduces usable time and range by the factor one minus r.
- **Example:** At one hundred kilometres per hour and ten minutes endurance, maximum distance is sixteen point seven kilometres; a twenty-five percent reserve cuts effective range to twelve point five kilometres.

## [05:26] Worked example: planning range with a reserve  
`example` · 173 words · est. 69 s
*Concepts:* endurance-payload-tradeoff
*Visual equation:* `R_{\max}=100\times\frac{10}{60}=16.67\ \mathrm{km},\qquad R_{\text{eff}}=16.67\times0.75=12.5\ \mathrm{km}`

Here is a worked example. A seven-inch FPV drone flies at an average ground speed of one hundred kilometres per hour and has a stated endurance of ten minutes with payload. The crew keeps a twenty-five percent reserve for wind and terminal manoeuvre. First convert endurance to hours: ten minutes divided by sixty is zero point one six six seven hours. Then maximum kinematic range is one hundred times zero point one six six seven, which is sixteen point seven kilometres. With a reserve fraction of zero point twenty-five, usable flight time is seven point five minutes, so effective outbound range is sixteen point seven times zero point seven five, which equals twelve point five kilometres. Compare that with the handbook's estimate of ten to twelve kilometres with payload and no relay. The ideal calculation gives twelve point five kilometres; wind, climb, manoeuvring, and a heavier payload easily push it down into the quoted band. This is why planning should always use a reserve and treat quoted maxima as bounds rather than promises.

- **Example:** A seven-inch drone flies at one hundred kilometres per hour for up to ten minutes with payload, keeping twenty-five percent reserve.

## [06:35] Speed and endurance maxima are not simultaneous promises  
`misconception` · 142 words · est. 57 s
*Concepts:* endurance-payload-tradeoff

A useful counterexample is to combine the handbook's maxima as if they were guaranteed at once. The specification says speed up to one hundred twenty kilometres per hour and endurance up to ten minutes with payload. Multiplying them gives twenty kilometres of range. But those maxima belong to different conditions. Flying faster increases drag and power draw, which shortens endurance. Carrying a heavy payload also increases thrust and power draw, which shortens endurance. Even with a twenty-five percent reserve, the one hundred twenty kilometres per hour case falls to fifteen kilometres before accounting for wind. In practice a loaded seven-inch drone is planned at ten to twelve kilometres. The lesson applies to any platform: a specification table gives per-axis limits, not a simultaneous operating point. Defensive estimates of launch radius should use realistic loaded range, not the product of two best-case figures.

- **Example:** At one hundred twenty kilometres per hour for ten minutes a drone would cover twenty kilometres in theory, but high speed and heavy payload increase power draw and shorten endurance.

## [07:32] The crew and turnaround cycle  
`rigor` · 187 words · est. 75 s
*Concepts:* fpv-crew-roles
*Visual equation:* `T_c=t_{\text{prep}}+t_{\text{fly}}+t_{\text{reload}},\qquad S=\frac{60}{T_c}`
*Interactive visual:* `InteractiveEquation`

The handbook's crew diagram lists four roles: a senior crew member, an FPV drone operator, a munitions specialist, and a reconnaissance drone operator. That division of labour explains how a drone can be prepared in about two minutes. While one person flies the strike aircraft, another manages the reconnaissance feed or target cueing, another prepares and mounts the payload, and the senior crew member coordinates with the unit. To estimate sustained output, let cycle time equal preparation time plus flight time plus reload time. Then sorties per hour for one crew equals sixty divided by cycle time in minutes. At two minutes preparation, ten minutes flight, and eight minutes reload, cycle time is twenty minutes, so one crew sustains three sorties per hour. Flight share is ten divided by twenty, or fifty percent. Adding a second crew can overlap preparation and flight, but people, batteries, airframes, and payloads must still be available. Training matters because it shapes every term in this cycle. The handbook notes that operator training takes at least a month, and that is a floor for a proficient crew, not a casual weekend hobby.

- **Notation:** Cycle time is preparation plus flight plus reload. Sorties per hour is sixty divided by cycle time in minutes.
- **Example:** With two minutes preparation, ten minutes flight, and eight minutes reload, the cycle is twenty minutes and one crew sustains three sorties per hour.

## [08:47] Why endurance is bounded by energy and mass  
`rigor` · 151 words · est. 60 s
*Concepts:* endurance-payload-tradeoff

At a deeper level, endurance is bounded by energy and mass. The battery stores a finite amount of energy. The motors consume that energy at a rate set by the thrust needed to hover and manoeuvre, plus losses in the ESCs, motors, and propellers. Heavier payload or faster flight raises the thrust and power required, so the battery drains sooner. A larger battery adds energy but also adds mass, which raises the power needed to lift it. This is why the handbook's typical FPV drone lands around ten minutes and not hours. The same constraint explains why a relay drone can extend the radio link to twenty or thirty kilometres but cannot extend the strike drone's battery. A relay extends communications, not endurance. Longer reach requires a mother ship that carries the strike drone closer, a faster or more efficient airframe, or accepting a one-way mission with a shorter flight time.

- **Why does this work?:** Battery energy divided by average power gives flight time. More payload or more speed demands more thrust and power, so endurance falls.

## [09:47] Research connections: batteries, links, and human factors  
`research` · 134 words · est. 54 s
*Concepts:* modularity-adaptation, live-video-loop

Several research fields meet in the FPV airframe. Battery energy density and cell chemistry set the energy budget. Motor and propeller efficiency determine how much of that energy becomes thrust. Lightweight carbon frames and compact electronics reduce structural mass. Radio-link research studies video latency, antenna placement, frequency agility, and relay drones; fiber-optic control replaces radio with a physical cable at the cost of tether handling. Human-factors work studies operator workload, reaction time, and training, because an FPV drone is a pilot-in-the-loop system. The handbook's modularity advantage is also a research problem for defenders: antennas, video transmitters, receivers, cameras, and flight controllers can be swapped as countermeasures evolve. That means a defender cannot rely on a single technical signature. The basics in this chapter are a snapshot of several evolving technologies, not a permanent ceiling.

- **Notation:** Energy density is energy stored per unit mass. Specific energy is often measured in watt-hours per kilogram.

## [10:41] Active recall: reserve-adjusted range  
`recall` · 26 words · est. 10 s
*Concepts:* endurance-payload-tradeoff

**Question:** An FPV drone flies at ninety kilometres per hour with eight minutes endurance and a twenty-five percent reserve. What is its effective outbound range?

*Model answer (revealed after the thinking pause):* Eight minutes is eight sixtieths of an hour. Maximum range is ninety times eight sixtieths, which is twelve kilometres. A twenty-five percent reserve leaves effective range of twelve times zero point seven five, which is nine kilometres.

## [10:51] Answer: nine kilometres  
`recall` · 83 words · est. 33 s
*Concepts:* endurance-payload-tradeoff

Answer. First convert eight minutes to hours: eight divided by sixty is zero point one three three three hours. Maximum range is speed times time, so ninety times zero point one three three three equals twelve kilometres. Holding back twenty-five percent of the endurance leaves seventy-five percent usable, so effective range is twelve times zero point seven five, which equals nine kilometres. The usable flight time is six minutes. Remember to convert minutes to hours before multiplying by speed in kilometres per hour.

## [11:25] Active recall: crew turnaround and sortie rate  
`recall` · 27 words · est. 11 s
*Concepts:* fpv-crew-roles

**Question:** A crew spends three minutes preparing, twelve minutes flying, and five minutes reloading. What is the cycle time and the sustained sortie rate per hour?

*Model answer (revealed after the thinking pause):* Cycle time is three plus twelve plus five, which is twenty minutes. Sustained sortie rate is sixty divided by twenty, which is three sorties per hour.

## [11:35] Answer: twenty-minute cycle, three sorties per hour  
`recall` · 75 words · est. 30 s
*Concepts:* fpv-crew-roles

Answer. Cycle time is preparation plus flight plus reload: three plus twelve plus five equals twenty minutes. Sorties per hour is sixty divided by twenty, which is three sorties per hour. Note that flight occupies twelve of the twenty minutes, so the flight share is sixty percent. If a defender observes a crew sustaining a higher rate, either multiple crews or multiple drones are being used, or some phase of the cycle is being overlapped.

## [12:05] Synthesis: the FPV system and its limits  
`synthesis` · 155 words · est. 62 s
*Concepts:* fpv-airframe-components, live-video-loop, endurance-payload-tradeoff, modularity-adaptation, fpv-crew-roles
*Visual equation:* `R_{\text{eff}}=vE(1-r),\qquad S=\frac{60}{t_{\text{prep}}+t_{\text{fly}}+t_{\text{reload}}}`

Let us bring Chapter II together. An FPV drone combines a light modular airframe, battery, motors, ESCs, flight controller, camera, video transmitter, command receiver, and antennas. The handbook's typical seven-inch class carries up to two point five kilograms, flies up to about one hundred twenty kilometres per hour, stays aloft up to about ten minutes, reaches ten to twelve kilometres without a relay, and can be launched in about two minutes by a practised crew. Effective range equals speed times endurance times one minus reserve, with endurance converted to hours. Sustained sortie rate equals sixty divided by preparation plus flight plus reload. The crew has four roles, and pilot training takes at least a month. These numbers explain the tactical strengths and limits of every pattern that follows: cheap, precise, adaptable, but short-legged, link-dependent, and dependent on trained people. In the next chapter we examine how the handbook combines those basics into nineteen tactical patterns.

- **Prerequisites:** Before moving to the tactical patterns, make sure you can name the main components, reproduce the effective-range calculation, and compute sortie rate from cycle time.

## [13:07] Revision: five takeaway sentences  
`revision` · 114 words · est. 46 s
*Concepts:* fpv-airframe-components, endurance-payload-tradeoff, fpv-crew-roles

Revision. First, an FPV drone is a modular multirotor with a camera and live video link, flight controller, ESCs, battery, command receiver, and antennas. Second, the handbook lists speed up to one hundred twenty kilometres per hour, flight time up to ten minutes, payload up to two point five kilograms, range ten to twelve kilometres without relay, and launch preparation around two minutes. Third, effective range above a reserve equals speed times endurance times one minus reserve, with endurance in hours. Fourth, crew turnaround equals preparation plus flight plus reload, and sorties per hour equals sixty divided by turnaround. Fifth, cheap hardware does not remove the need for trained operators and a coordinated crew.
