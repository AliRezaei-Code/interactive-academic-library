# Sizing a Hypersonic Cruise Vehicle: Mission, Thrust, Range, and Engine Scaling

**Book:** `generic-hypersonic-vehicles`  
**Lecture:** `hypersonic-vehicle-sizing`  
**Chapter:** `hypersonic-vehicle-sizing`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2696 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on the conceptual design loop of an air-breathing hypersonic cruiser: the mission block, cruise thrust and drag, the Breguet range equation, capture-area sizing, scramjet scaling, and mass closure.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From a mission requirement to a sized vehicle  
`opening` · 145 words · est. 58 s
*Concepts:* mission-block, breguet-range
*Interactive visual:* `InteractiveEquation`

How does a mission requirement become a hypersonic vehicle? The AFRL report Generic Hypersonic Vehicles for Conceptual Design Analyses develops a family of five generic air-breathing cruise vehicle concepts, Road Runner 1X through 5X. Its second chapter sets out the design process: define the mission, size the thrust and the engine, estimate the range, and close the mass budget. In this lecture we work through the analytical core of that process. First we define the mission block. Then we balance thrust and drag at the cruise point. We derive the Breguet range equation for an air-breathing cruiser and see why range is linear in speed, specific impulse, and lift-to-drag ratio but only logarithmic in the fuel fraction. Next we connect cruise thrust to engine capture area and see how a reference scramjet scales. Finally we close the loop between range, engine mass, and take-off mass.

- **Notation:** The AFRL report develops five generic hypersonic cruise vehicle concepts, Road Runner 1X through 5X, with a shared conceptual design process so that concepts can be compared on a common basis.
- **Prerequisites:** You need steady level-flight aerodynamics, the idea of specific impulse, and natural logarithms. Every propulsion formula is derived in the lecture.

## [00:58] The mission block sets the design point  
`intuition` · 163 words · est. 65 s
*Concepts:* mission-block

Start with the mission block. It names the cruise Mach number, the cruise altitude or altitude band, the required range, the payload, the launch method, and constraints such as dynamic pressure and heating. Those choices are not independent of the vehicle; they are the requirements that the vehicle must satisfy. Think of the design loop as a triangle of budgets. The mission asks for range. The Breguet equation turns range into a required fuel fraction. That leaves a fixed share of the take-off mass for payload, structure, thermal protection, and engine. The engine must produce enough thrust to overcome drag at cruise, which fixes its capture area and therefore its mass. If the engine and structure do not fit in the remaining mass, or if the fuel does not fit in the remaining volume, something has to give: the cruise point, the range, the payload, or the technology assumptions. The rest of the design process is a disciplined way of negotiating those budgets.

- **Example:** A mission block might specify Mach six cruise, an altitude near twenty-five kilometres, a range of several thousand kilometres, a payload mass, and an acceleration requirement.
- **Notation:** Everything downstream depends on cruise Mach and altitude because they set speed, ambient density, dynamic pressure, and the engine operating point.

## [02:03] Thrust equals drag in steady level cruise  
`rigor` · 177 words · est. 71 s
*Concepts:* thrust-drag-balance
*Visual equation:* `T = D = \frac{W}{L/D}`

In steady level cruise, lift equals weight and thrust equals drag. Since lift-to-drag ratio is lift divided by drag, the drag is weight divided by lift-to-drag ratio. Therefore the thrust required at cruise is exactly weight divided by lift-to-drag ratio. This simple relation explains why hypersonic designers care so much about lift-to-drag. A waverider forebody uses the shock from its own leading edge to keep high pressure on the lower surface, raising the lift-to-drag ratio at its design Mach number compared with a generic slender body. A value near four to six is a reasonable first estimate for a cruise concept. Every extra unit of lift-to-drag ratio cuts the thrust and fuel flow needed to carry the same weight, and as we will see, it raises range in direct proportion. If thrust exceeds drag, the excess accelerates the vehicle or drives a climb. A scramjet cruiser needs that excess thrust to accelerate from its booster handover Mach number to cruise and to climb to altitude, so the cruise point alone does not tell the whole trajectory story.

- **Notation:** Lift equals weight and thrust equals drag in unaccelerated level flight. Dividing drag by lift gives one over the lift-to-drag ratio.
- **Example:** A ten-tonne vehicle with a lift-to-drag ratio of five needs about nineteen point six kilonewtons of cruise thrust to overcome drag.

## [03:14] Deriving the Breguet range equation  
`rigor` · 218 words · est. 87 s
*Concepts:* breguet-range
*Visual equation:* `R = V I_{\mathrm{sp}} \frac{L}{D} \ln\frac{W_0}{W_1}`
*Interactive visual:* `InteractiveEquation`

Now derive the cruise range equation. In level flight the required thrust is weight divided by lift-to-drag ratio. Specific impulse is thrust divided by fuel weight flow, so fuel mass flow is thrust divided by standard gravity times specific impulse. Substituting thrust gives fuel mass flow proportional to current weight. The weight loss rate is therefore minus weight divided by specific impulse times lift-to-drag ratio. Distance flown in a small time is speed times time, so replacing time by distance over speed gives a differential equation in which the fractional change in weight is minus the distance increment divided by speed times specific impulse times lift-to-drag ratio. Integrate from the start of cruise, weight W zero, to the end, weight W one. The left side gives the natural logarithm of W one over W zero. Solving for range gives range equals speed times specific impulse times lift-to-drag ratio times the natural logarithm of W zero over W one. If the fuel fraction is zeta, then W one over W zero is one minus zeta, so the range also reads speed times specific impulse times lift-to-drag ratio times the natural logarithm of one over one minus zeta. This equation assumes quasi-steady cruise with constant speed, specific impulse, and lift-to-drag ratio, and it counts only the fuel burned during cruise.

- **Proof:** Combine thrust equals weight over lift-to-drag ratio with fuel flow equal to thrust over gravity times specific impulse, then integrate weight loss against distance.
- **Why does this work?:** The logarithm appears because fuel burn is proportional to current weight: as the vehicle gets lighter it burns fuel more slowly.

## [04:41] What the Breguet equation says about technology  
`intuition` · 222 words · est. 89 s
*Concepts:* breguet-range, mass-closure
*Visual equation:* `R = V I_{\mathrm{sp}} \frac{L}{D} \ln\frac{1}{1-\zeta}`

Look at the structure of the equation. Range is linear in speed, linear in specific impulse, and linear in lift-to-drag ratio. If you improve any of those by ten percent, range improves by ten percent. Fuel fraction is different. It enters through the natural logarithm of one over one minus zeta. At a fuel fraction of zero point four, the mass ratio is one point six six seven and its natural logarithm is zero point five one zero eight. At a fuel fraction of zero point five, the mass ratio is two and its natural logarithm is zero point six nine three one. Raising the fuel fraction from forty to fifty percent adds only about thirty-six percent more range, not twenty-five percent proportionally and certainly not a doubling. Worse, the fuel fraction is not free. If the dry mass is fixed, mass closure says take-off mass equals dry mass divided by one minus zeta. Moving zeta from zero point four to zero point five raises take-off mass from one point six six seven dry masses to two dry masses, a twenty percent increase, before any volume or engine-scaling penalty. That is why structural mass fraction and thermal protection mass matter so much: every kilogram saved from dry mass converts into fuel fraction at fixed take-off mass, and the logarithm rewards that saving.

- **Example:** At Mach six near twenty-five kilometres, about seventeen hundred ninety metres per second, with specific impulse one thousand seconds and lift-to-drag five, a forty percent fuel fraction gives about four thousand five hundred seventy kilometres of cruise range.
- **Why does this work?:** Range is linear in speed, specific impulse, and lift-to-drag ratio, but logarithmic in the mass ratio. Ten percent more specific impulse buys ten percent more range, while raising the fuel fraction has diminishing returns.

## [06:10] Sizing the engine: capture area from cruise thrust  
`rigor` · 224 words · est. 90 s
*Concepts:* capture-area, engine-scaling
*Visual equation:* `A_c = \frac{W}{(L/D)\,\rho(h)\,V\,(V_e - V)}`
*Interactive visual:* `InteractiveEquation`

The Breguet equation tells us how much fuel the mission needs, but not how large the engine must be. That comes from the thrust requirement. An air-breathing engine takes in air through an inlet of effective capture area, adds fuel, and accelerates the flow. Captured air mass flow is density times flight speed times capture area. Thrust is approximately captured mass flow times the difference between the effective exhaust speed and the flight speed. Setting that thrust equal to the cruise drag, weight divided by lift-to-drag ratio, gives the capture area. Capture area equals weight divided by lift-to-drag ratio times density times speed times the velocity increment. Now look at how the terms behave. Density falls rapidly with altitude, so climbing requires a larger inlet. Increasing Mach raises speed, but it also brings flight speed closer to the effective exhaust speed, shrinking the velocity increment. That is why capture area grows faster than linearly with Mach at fixed altitude and mass. At twenty-five kilometres, Mach six, a ten-tonne vehicle with lift-to-drag ratio five and effective exhaust speed twenty-four hundred metres per second needs about zero point four five five square metres of capture area, swallowing roughly thirty-two kilograms of air per second. If the effective exhaust speed is lower, or the vehicle is heavier, or the altitude is higher, the inlet must grow accordingly.

- **Notation:** Capture area is the cross-sectional area of the stream tube of air the engine swallows. Captured mass flow is density times speed times capture area.
- **Why does this work?:** Thrust is captured mass flow times the velocity added to the air. Equating that thrust to weight over lift-to-drag ratio gives the capture area needed at the cruise point.

## [07:39] Scaling a reference scramjet  
`rigor` · 242 words · est. 97 s
*Concepts:* engine-scaling
*Visual equation:* `T \propto A_c, \qquad W_{\mathrm{engine}} \propto A_c^{\alpha}, \quad 1 \le \alpha \le \frac{3}{2}`

Engine scaling is the bridge from capture area to engine mass. Suppose we have a reference scramjet flowpath and need more thrust. In two-dimensional spanwise scaling we keep the engine height and length fixed and increase the span. Capture area and mass both grow in proportion to span, so engine mass is proportional to capture area and thrust-to-weight stays roughly constant. In geometric similarity we scale every length by the same factor. Capture area grows with the square of the scale factor, while mass grows with the cube if wall thicknesses scale so that structural stresses stay constant. That makes engine mass proportional to capture area to the three-halves power, so thrust-to-weight falls as the engine gets bigger. Real engines lie between the two limits, because some parts have minimum gauges while pressure-loaded and thermally loaded parts need thickness that grows with size. The scaling exponent also interacts with inlet and forebody integration: the shock system and vehicle length are coupled to the engine flowpath, so changing engine size can change drag and aerodynamic efficiency as well. In our Mach six example, growing the engine by a factor of one point five two raises its mass from three hundred fifty kilograms to about five hundred thirty-two kilograms under two-dimensional scaling, or six hundred fifty-six kilograms under geometric similarity. That difference of about one hundred twenty-four kilograms is a couple of percent of take-off mass, enough to shift the fuel fraction and range.

- **Proof:** Under two-dimensional spanwise scaling, capture area and engine mass both grow with span, so the exponent alpha is one. Under geometric similarity with constant-stress walls, capture area grows with the square of the scale factor and mass with its cube, so alpha is three halves.
- **Example:** Scaling a three-hundred-kilogram engine from zero point three to zero point four five six square metres is a factor of about one point five two. Two-dimensional scaling gives about five hundred thirty-two kilograms; geometric similarity gives about six hundred fifty-six kilograms.

## [09:16] Worked example: a Mach six cruiser at twenty-five kilometres  
`example` · 290 words · est. 116 s
*Concepts:* mission-block, breguet-range, capture-area, engine-scaling
*Visual equation:* `R = 4574\ \mathrm{km}, \qquad A_c = 0.456\ \mathrm{m^2}`

Let us work the full single-pass estimate. At twenty-five kilometres the standard atmosphere gives temperature two hundred twenty-one point six five kelvin, density zero point zero three nine five kilograms per cubic metre, and speed of sound about two hundred ninety-eight point five metres per second. At Mach six the flight speed is about seventeen hundred ninety-one metres per second and dynamic pressure is sixty-three point three kilopascals. For ten thousand kilograms of cruise-start mass, weight is ninety-eight point zero seven kilonewtons, so cruise thrust is weight over five, about nineteen point six one kilonewtons. With specific impulse one thousand seconds, initial fuel flow is thrust divided by gravity times specific impulse, about two kilograms per second, falling to one point two at the end as mass drops to sixty percent. With fuel fraction zero point four, the Breguet range is seventeen ninety-one times one thousand times five times zero point five one zero eight, about four million five hundred seventy-four thousand metres, or four thousand five hundred seventy-four kilometres. Cruise time is that range divided by speed, about forty-two point six minutes. The velocity increment to the assumed effective exhaust speed of twenty-four hundred metres per second is six hundred nine metres per second. Density times speed is about seventy point seven, so capture area is nineteen thousand six hundred thirteen divided by seventy point seven times six hundred nine, about zero point four five six square metres. That inlet swallows about thirty-two kilograms of air per second, and thirty-two times six hundred nine gives nineteen point six kilonewtons, matching the drag requirement. Scaling a reference engine from zero point three square metres adds half a tonne or more to dry mass, which feeds back into the next iteration.

- **Example:** Ten tonnes at Mach six and twenty-five kilometres, lift-to-drag five, specific impulse one thousand seconds, fuel fraction zero point four, effective exhaust speed twenty-four hundred metres per second.

## [11:12] Two traps: size cancels, and fuel scales linearly  
`misconception` · 219 words · est. 88 s
*Concepts:* engine-scaling, mass-closure

Two misconceptions are worth confronting. The first is that because Breguet depends on the mass ratio rather than absolute mass, engine scaling cannot affect range. Perfect geometric scaling would make size cancel, but real scaling is not perfect. Engine mass grows faster than thrust under geometric similarity, payload and avionics stay fixed, thermal protection and minimum-gauge structure do not scale in proportion, and a larger inlet or forebody changes drag and inlet performance. Those effects change the achievable fuel fraction, so engine scaling does feed back into range through mass closure. The second misconception is that range scales with fuel mass. Hold dry mass fixed and suppose the fuel fraction is zero point four. Take-off mass is one point six six seven dry masses and fuel is zero point six six seven dry masses. Doubling fuel to one point three three three dry masses makes take-off mass two point three three three dry masses and the fuel fraction zero point five seven one. The range ratio is the natural logarithm of two point three three three divided by the natural logarithm of one point six six seven, which is one point six six. Doubling fuel mass buys only about sixty-six percent more range, while the vehicle must carry a much larger tank and a larger engine to lift it.

- **Why does this work?:** Perfect scaling would make range independent of size, but real engine mass grows faster than thrust under geometric similarity, payload and thermal protection do not scale proportionally, and larger forebodies change drag. Scaling therefore feeds back into range through mass closure.
- **Example:** Doubling fuel mass at fixed dry mass from a forty percent fuel fraction raises range by only about sixty-six percent, while take-off mass rises by forty percent.

## [12:40] Generic vehicles as a shared basis for design studies  
`research` · 190 words · est. 76 s
*Concepts:* engine-scaling, breguet-range
*Interactive visual:* `Why`

Why did the AFRL report build a family of five generic vehicles instead of one point design? Because comparison needs a common basis. If every concept is produced by the same sizing process and documented with the same mass, propulsion, aerodynamic, and trajectory data, then differences between concepts can be attributed to mission or technology choices rather than to inconsistent methods. The same logic drives modern multidisciplinary design optimisation. The Breguet and capture-area equations are the low-order interface between detailed physics and system-level decisions. Detailed analyses refine specific impulse from inlet recovery, combustion efficiency, and nozzle performance; refine lift-to-drag from viscous and shock-interference calculations; refine engine mass from thermal and stress models; and refine the trajectory fuel split from acceleration and climb requirements. Uncertainty quantification wraps all of these, asking how the probability of meeting range and mass targets depends on uncertain technology parameters. The simple equations remain the backbone because they show which technology improvement would actually change the mission. Flight demonstrators such as NASA's X-43A and the Air Force's X-51A tested scramjet propulsion and waverider integration in flight, and conceptual methods translate those technology levels into mission-level estimates.

- **AI / research connection:** Modern hypersonic design extends these equations with computational fluid dynamics for inlet and combustor performance, finite-element thermal-stress models for structural mass, trajectory optimisation for the fuel split, and uncertainty quantification that treats specific impulse, lift-to-drag, and thermal protection mass as distributions.

## [13:56] Active recall: Breguet range and fuel fraction  
`recall` · 33 words · est. 13 s
*Concepts:* breguet-range

**Question:** A cruiser flies at fifteen hundred metres per second with specific impulse nine hundred seconds, lift-to-drag ratio four, and a fuel fraction of zero point three. What is its cruise range?

*Model answer (revealed after the thinking pause):* The mass ratio is one over zero point seven, about one point four two nine, with natural logarithm zero point three five six seven. Range is fifteen hundred times nine hundred times four times zero point three five six seven, about one million nine hundred twenty-six thousand metres, or about nineteen hundred twenty-six kilometres.

## [14:09] Answer: about nineteen hundred twenty-six kilometres  
`recall` · 109 words · est. 44 s
*Concepts:* breguet-range

Answer. With fuel fraction zero point three, one minus zeta is zero point seven and the mass ratio is one divided by zero point seven, which is one point four two eight six. Its natural logarithm is zero point three five six seven. Multiply speed fifteen hundred by specific impulse nine hundred to get one million three hundred fifty thousand, then by lift-to-drag four to get five million four hundred thousand, then by zero point three five six seven to get about one million nine hundred twenty-six thousand metres. That is about nineteen hundred twenty-six kilometres. Check the units: metres per second times seconds times dimensionless ratio gives metres.

## [14:52] Active recall: capture area and scaling  
`recall` · 31 words · est. 12 s
*Concepts:* capture-area, engine-scaling

**Question:** Why does required engine capture area grow faster than linearly with Mach at fixed altitude and mass, and how does engine mass scale with capture area under geometric similarity?

*Model answer (revealed after the thinking pause):* Capture area is proportional to one over the velocity increment between effective exhaust speed and flight speed, and also inversely proportional to speed. As Mach rises, speed rises but the velocity increment shrinks, so both effects increase capture area faster than linearly. Under geometric similarity, engine mass scales as capture area to the three-halves power.

## [15:05] Answer: shrinking velocity increment and A to the three halves  
`recall` · 128 words · est. 51 s
*Concepts:* capture-area, engine-scaling

Answer. Capture area equals weight divided by lift-to-drag ratio times density times speed times the difference between effective exhaust speed and flight speed. At fixed altitude and mass, raising Mach increases speed in the denominator, which would reduce area, but it also raises flight speed toward the effective exhaust speed, shrinking the velocity increment. The second effect is stronger once Mach is high, so capture area rises faster than linearly. For scaling, geometric similarity multiplies every length by the same factor. Capture area, being an area, grows with the square of that factor, while mass, being a volume times density with constant-stress walls, grows with the cube. Expressing mass in terms of capture area converts the cube into the three-halves power, so thrust-to-weight falls as the engine grows.

## [15:56] Synthesis: the sizing loop in five equations  
`synthesis` · 184 words · est. 74 s
*Concepts:* mission-block, thrust-drag-balance, breguet-range, capture-area, engine-scaling, mass-closure
*Visual equation:* `T = \frac{W}{L/D}, \quad R = V I_{\mathrm{sp}}\frac{L}{D}\ln\frac{1}{1-\zeta}, \quad A_c = \frac{W}{(L/D)\rho V(V_e-V)}`

Let us bring the lecture together. The mission block sets the cruise Mach, altitude, range, and payload. Cruise force balance says thrust equals weight divided by lift-to-drag ratio. The Breguet equation converts speed, specific impulse, lift-to-drag ratio, and fuel fraction into cruise range, with range linear in the first three and logarithmic in the mass ratio. The engine momentum relation converts thrust at the cruise condition into capture area, and the capture-area equation shows why altitude and Mach are expensive: density falls with altitude and the velocity increment shrinks with Mach. Engine scaling converts capture area into engine mass, with an exponent between one and three halves depending on how the flowpath is scaled. Finally mass closure requires take-off mass to equal dry mass divided by one minus the fuel fraction, where dry mass includes the scaled engine, structure, thermal protection, and payload. If the numbers do not agree, the designer updates the take-off mass or the mission and iterates. That loop is the approach of the design process, and it is why the same method can produce a comparable family of generic vehicles.

- **Prerequisites:** Make sure you can explain each term in the Breguet equation and the capture-area equation, and why mass closure forces an iteration rather than a single pass.

## [17:10] Revision: four formulas and their meanings  
`revision` · 121 words · est. 48 s
*Concepts:* breguet-range, capture-area, engine-scaling, mass-closure

Revision. One: in steady level cruise, thrust equals weight divided by lift-to-drag ratio. Two: Breguet range equals speed times specific impulse times lift-to-drag ratio times the natural logarithm of one over one minus the fuel fraction. Three: capture area equals weight divided by lift-to-drag ratio times density times speed times the difference between effective exhaust speed and flight speed. Four: engine mass scales as capture area to an exponent between one and three halves, and take-off mass equals dry mass divided by one minus the fuel fraction. Linear gains come from speed, specific impulse, and lift-to-drag ratio; fuel fraction gives logarithmic gains; altitude and high Mach inflate capture area; and scaling feedback changes dry mass, so the design must close iteratively.
