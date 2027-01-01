# Compressible Flow: Some Preliminary Aspects

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `compressible-flow-preliminaries`  
**Chapter:** `compressible-flow-preliminaries`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1979 · **Estimated narration time:** 13 min at 150 wpm

> A lecture on the thermodynamics and kinematics that open compressible aerodynamics: perfect-gas relations, isentropic flow, the speed of sound, Mach number, stagnation conditions, and the area-Mach relation, with live exploration of isentropic ratios.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why density can no longer be ignored  
`opening` · 148 words · est. 59 s
*Concepts:* compressibility, mach-number
*Interactive visual:* `AerodynamicsExplorer`

For the first half of this book we treated air as incompressible. Streamlines crowded together, pressure dropped where speed rose, and Bernoulli's equation connected the two without ever asking how much the air itself was being squeezed. That picture works for low-speed flight, but it fails near the speed of sound. If you bring a Mach two stream to rest, its pressure rises by a factor of about seven point eight and its density rises by a factor of about four point three. No constant-density model can produce those numbers. In this chapter we build the tools of compressible flow: the thermodynamics of a perfect gas, the isentropic relations, the speed of sound, the Mach number, stagnation conditions, and the area-Mach relation that governs sonic throats. Along the way we will use an interactive isentropic flow explorer whose Mach slider updates pressure, temperature, density, and area ratios live.

- **Notation:** Mach number is the flow speed divided by the local speed of sound. Stagnation conditions are the temperature, pressure, and density reached by slowing the flow to rest.
- **Why does this work?:** Below Mach zero point three, density changes stay below about five percent and incompressible theory works. Above that, the energy equation and equation of state must be kept alongside mass and momentum conservation.

## [00:59] A crowd that cannot warn the air ahead  
`intuition` · 140 words · est. 56 s
*Concepts:* compressibility, speed-of-sound

Think of a gas as a crowd of particles that carries pressure and temperature with it. When the crowd slows against a wall, the particles pile up, their random jiggling increases, and both pressure and temperature rise. The temperature rise is simply the ordered kinetic energy of the flow turning into random thermal energy. Compressibility matters when the crowd moves so fast that its speed is no longer small compared with the speed at which a pressure message travels through it. Below about one third of that message speed, the gas ahead has time to adjust smoothly and its density barely changes. Above the message speed, the gas ahead cannot be warned in time, so compression arrives as a sharp front. That is the whole physical reason the Mach number, rather than speed by itself, controls whether density changes matter.

- **Example:** At Mach zero point three the leading density change is M squared over two, about four and a half percent. At Mach zero point eight the stagnation density is already about one point thirty-five times the static density.
- **Why does this work?:** Sound is how a gas tells its neighbours that pressure is changing. Mach number compares the flow speed with that message speed.

## [01:55] Perfect-gas relations and isentropic flow  
`rigor` · 215 words · est. 86 s
*Concepts:* thermodynamics-perfect-gas
*Visual equation:* `p=\rho R T,\qquad c_p-c_v=R,\qquad \gamma=\frac{c_p}{c_v},\qquad \frac{p_2}{p_1}=\left(\frac{\rho_2}{\rho_1}\right)^{\gamma}=\left(\frac{T_2}{T_1}\right)^{\gamma/(\gamma-1)}`

For air at ordinary temperatures we use the calorically perfect gas model. Pressure equals density times R times temperature, where R is about two hundred eighty-seven joules per kilogram kelvin. Enthalpy is cp times temperature, internal energy is cv times temperature, and the specific heats differ by R while their ratio gamma is one point four. For an isentropic process, entropy is constant. Starting from ds equals cp dT over T minus R dp over p, setting ds to zero, and substituting dp over p equals d rho over rho plus dT over T, we collect the temperature terms. Since cp minus R equals cv, the result is dT over T equals gamma minus one times d rho over rho. Integrating between two states gives T two over T one equals the density ratio raised to gamma minus one. Using the gas law turns this into p two over p one equals the density ratio raised to gamma, and also equals the temperature ratio raised to gamma over gamma minus one. For air those exponents are one point four, two point five, and three point five. Remember that these relations belong to reversible adiabatic flow only. A shock is adiabatic but not isentropic, so using these relations across a shock would be a serious mistake.

- **Notation:** For a calorically perfect gas, pressure is density times the gas constant times absolute temperature. Specific heats are constant, their difference is R, and gamma is their ratio.
- **Proof:** Write entropy change as cp dT over T minus R dp over p. Set it to zero for a reversible adiabatic process. Substitute dp over p equals d rho over rho plus dT over T from the gas law. Collect dT terms and use cp minus R equals cv to reach dT over T equals gamma minus one times d rho over rho. Integrate and use the gas law again.

## [03:21] Deriving the speed of sound and defining Mach number  
`rigor` · 225 words · est. 90 s
*Concepts:* speed-of-sound, mach-number
*Visual equation:* `a^2=\left(\frac{\partial p}{\partial \rho}\right)_s=\frac{\gamma p}{\rho}=\gamma R T,\qquad M=\frac{V}{a}`

Now derive the speed of sound from a thin wave travelling through still gas. Move into a frame that travels with the wave. Un disturbed gas enters the thin wave zone at speed a, density rho, and pressure p, and leaves at speed a minus dV, density rho plus d rho, and pressure p plus dp. Mass conservation gives rho times dV equals a times d rho to first order. Momentum balance across the same thin zone gives dp equals a squared d rho after using the mass relation. Because a weak sound wave changes the gas so gently and quickly that heat conduction and viscosity cannot act, the change is isentropic, so a squared equals the partial derivative of pressure with respect to density at constant entropy. For a perfect gas this derivative equals gamma p over rho, which equals gamma R T. The speed of sound therefore depends on the square root of absolute temperature and on the gas properties, not on pressure separately. At 288.15 kelvin in air it is 340.3 metres per second. Defining Mach number as V over a then makes the local temperature part of the comparison. The same true airspeed of 255 metres per second is Mach zero point seventy-five at sea level and Mach zero point eighty-six at 11 kilometres because the sound speed is lower there.

- **Notation:** The speed of sound is the square root of the isentropic derivative of pressure with respect to density. Mach number is flow speed divided by that local speed.
- **Example:** At sea-level standard temperature 288.15 kelvin, air has sound speed 340.3 metres per second. At 11 kilometres altitude, where temperature is 216.65 kelvin, the sound speed falls to 295.1 metres per second.

## [04:51] Inside the isentropic flow lab  
`example` · 196 words · est. 78 s
*Concepts:* stagnation-conditions, isentropic-area-ratio
*Visual equation:* `\frac{p_0}{p}=\left(1+0.2M^2\right)^{3.5},\qquad \frac{T_0}{T}=1+0.2M^2,\qquad \frac{A}{A^*}=\frac{1}{M}\left(\frac{5+M^2}{6}\right)^3`
*Interactive visual:* `AerodynamicsExplorer`

Let us explore the isentropic tab of the aerodynamics explorer. The single slider sets the Mach number from zero point one to three. At the default Mach one point six, the readouts show p over p zero equals zero point two three five three, T over T zero equals zero point six six one four, rho over rho zero equals zero point three five five seven, and area ratio A over A star equals one point two five zero. Drag the slider down to Mach one. The area ratio reaches its minimum of exactly one, the regime label reads transonic, and p over p zero rises to zero point five two eight three. Drag the slider up to Mach three. The pressure fraction drops to zero point zero two seven two, the temperature fraction falls to zero point three five seven one, and the area ratio climbs to four point two three five because a supersonic stream needs a much larger area for the same mass flow. Use the reset button to return to one point six. The other tabs in the same frame preview normal shocks, thin airfoil lift, boundary layers, and the standard atmosphere.

- **Example:** At Mach one point six, the lab reads p over p zero equals zero point two three five three, T over T zero equals zero point six six one four, rho over rho zero equals zero point three five five seven, and area ratio one point two five zero.
- **Why does this work?:** The lab tab fixes gamma at one point four and sweeps Mach number from zero point one to three. The reset button returns the slider to its default.

## [06:09] Worked example: stagnation state at Mach two  
`example` · 188 words · est. 75 s
*Concepts:* stagnation-conditions
*Visual equation:* `\frac{T_0}{T}=1.8,\qquad \frac{p_0}{p}=1.8^{3.5}=7.824,\qquad \frac{\rho_0}{\rho}=1.8^{2.5}=4.347`

Here is a complete numerical example. Air moves at Mach two with static temperature 250 kelvin and static pressure 40 kilopascals. First find the local sound speed: square root of one point four times 287.05 times 250, which is 317 metres per second. The flow speed is Mach two times that, or 634 metres per second. The stagnation temperature ratio is one plus zero point two times four, which is one point eight, so the stagnation temperature is 450 kelvin. The stagnation pressure ratio is one point eight raised to the three point five power, about seven point eight two four, so the stagnation pressure is about 313 kilopascals. The density ratio is one point eight raised to the two point five power, about four point three four seven. The static density is pressure divided by R times temperature, about zero point five five seven kilograms per cubic metre, so the stagnation density is about 2.42 kilograms per cubic metre. Notice that the pressure ratio is large while the temperature ratio is only one point eight; compression heats the gas, and the extra temperature feeds back into pressure.

- **Example:** Air at Mach two, temperature 250 kelvin, and pressure 40 kilopascals has sound speed 317 metres per second, flow speed 634 metres per second, stagnation temperature 450 kelvin, stagnation pressure 313 kilopascals, and stagnation density 2.42 kilograms per cubic metre.
- **Proof:** The temperature ratio is one plus zero point two times four, which is one point eight. The pressure ratio is one point eight to the three point five power. The density ratio is one point eight to the two point five power.

## [07:24] Sound speed and stagnation pressure pitfalls  
`misconception` · 154 words · est. 62 s
*Concepts:* speed-of-sound, stagnation-conditions

Two misconceptions cause trouble here. The first is thinking that doubling the pressure of air at fixed temperature doubles the speed of sound, because sound is a pressure wave. It does not. Doubling pressure at fixed temperature also doubles density, so p over rho is unchanged, and the sound speed depends only on the square root of gamma R T. Temperature is what matters. The second misconception is treating all total quantities the same way. In an adiabatic flow with no shaft work, total temperature is constant by energy conservation, even across a shock. Total pressure is defined by an isentropic deceleration, so it stays constant only when entropy is constant. Across a Mach two normal shock, total pressure falls to about zero point seventy-two of its upstream value while total temperature does not change at all. Keeping these two facts separate will save you from sign and consistency errors in every later chapter.

- **Why does this work?:** Sound speed is fixed by temperature, not by pressure at fixed temperature. Total temperature is conserved in adiabatic flow, while total pressure falls when entropy rises.
- **Example:** At Mach two, total pressure is 0.7209 times its upstream value, a loss of nearly 28 percent, while total temperature is unchanged.

## [08:26] Compressible flow in modern computation and design  
`research` · 160 words · est. 64 s
*Concepts:* compressibility, mach-number, isentropic-area-ratio

Compressible flow is where computational fluid dynamics becomes strongly nonlinear. Density-based finite-volume solvers integrate mass, momentum, and total energy conservation, and they must resolve shocks without smearing them into unphysical regions or producing oscillations. That is why approximate Riemann solvers, limiters, and essentially non-oscillatory reconstructions are central research topics. At low Mach numbers the same solvers become stiff because sound waves travel much faster than the fluid, so low-Mach preconditioning reformulates the time derivatives. In aerospace engineering, the isentropic relations from this chapter underpin nozzle and inlet analysis, compressible wind tunnel design, and air-data estimation from pressure probes. Transonic and supersonic aircraft design balances wave drag against lift near Mach one, while hypersonic programmes combine the Mach-number framework with thermochemistry because vibration, dissociation, and ionization change gamma. In acoustics, Mach number controls jet noise directivity and sonic boom focusing. Modern work couples all of this to adjoint optimization and machine-learned surrogates, using the same conservation and isentropic relations as constraints.

- **applications:** Density-based finite-volume solvers integrate mass, momentum, and energy conservation and must capture shocks without oscillations. Low-Mach preconditioning keeps those solvers efficient at small Mach number.
- **Why does this work?:** Transonic and supersonic design depends on wave drag, aeroacoustic radiation, and real-gas thermochemistry at hypersonic speed, all organized by Mach number.

## [09:30] Active recall: sound speed and Mach number  
`recall` · 26 words · est. 10 s
*Concepts:* speed-of-sound, mach-number

**Question:** Active recall. How is the speed of sound defined thermodynamically, what is its formula for a calorically perfect gas, and how is the Mach number defined?

*Model answer (revealed after the thinking pause):* The speed of sound squared equals the partial derivative of pressure with respect to density at constant entropy. For a calorically perfect gas this equals gamma p over rho, which equals gamma R T. The Mach number is flow speed V divided by the local speed of sound a.

## [09:40] Answer: sound speed is set by temperature  
`recall` · 130 words · est. 52 s
*Concepts:* speed-of-sound, mach-number

The speed of sound is the propagation speed of an infinitesimal pressure disturbance, and thermodynamically it squared equals the isentropic derivative of pressure with respect to density. A weak sound wave is nearly reversible and adiabatic, so the entropy is held constant. For a calorically perfect gas, p equals rho R T, and the isentropic derivative gamma p over rho becomes gamma R T. Taking the square root gives a equals square root of gamma R T. It depends on temperature and gas properties, not on pressure separately. The Mach number is defined as V divided by a. It compares the local flow speed with the local speed at which pressure information travels. Because a changes with temperature, the same true airspeed corresponds to different Mach numbers at different altitudes.

## [10:32] Active recall: stagnation conditions and area ratio  
`recall` · 30 words · est. 12 s
*Concepts:* stagnation-conditions, isentropic-area-ratio

**Question:** Active recall. Write the isentropic stagnation temperature and pressure ratios, explain which one follows from energy conservation alone, and describe what happens to area and velocity through a sonic throat.

*Model answer (revealed after the thinking pause):* T zero over T equals one plus gamma minus one over two times M squared. p zero over p equals that factor raised to gamma over gamma minus one. Total temperature follows from adiabatic energy conservation alone, while total pressure requires an isentropic deceleration. At Mach one the area is a minimum, A equals A star, and dA over A equals M squared minus one times dV over V changes sign across the throat.

## [10:44] Answer: energy fixes total temperature, isentropic path fixes total pressure  
`recall` · 189 words · est. 76 s
*Concepts:* stagnation-conditions, isentropic-area-ratio

The stagnation temperature ratio is one plus gamma minus one over two times M squared, which for air is one plus zero point two M squared. It comes straight from steady adiabatic energy conservation with no shaft work, h zero equals h plus V squared over two. Total pressure requires more: the deceleration from the static state to rest must be isentropic. Then p zero over p equals the temperature ratio raised to gamma over gamma minus one, which is one point four for air giving exponent three point five. The density ratio uses exponent one over gamma minus one, or two point five. Because entropy can rise in an adiabatic process, total pressure can fall while total temperature stays fixed. For geometry, differentiating continuity along with the isentropic relations gives dA over A equals M squared minus one times dV over V. At Mach one the coefficient vanishes, so the area is stationary. A smooth passage from subsonic to supersonic flow needs a throat where M equals one. The area ratio A over A star equals one at the throat and is greater than one on both branches.

## [12:00] Synthesis: from thermodynamics to the doorway of supersonic flow  
`synthesis` · 178 words · est. 71 s
*Concepts:* compressibility, thermodynamics-perfect-gas, speed-of-sound, mach-number, stagnation-conditions, isentropic-area-ratio
*Visual equation:* `\frac{T_0}{T}=1+\frac{\gamma-1}{2}M^2,\qquad \frac{p_0}{p}=\left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)},\qquad \frac{dA}{A}=(M^2-1)\frac{dV}{V}`

This chapter assembled the foundations of compressible flow. Density changes matter when the Mach number becomes appreciable, and the Mach number compares flow speed with the local sound speed. For a calorically perfect gas the sound speed is the square root of gamma R T, and it depends on temperature rather than pressure alone. The isentropic relations turn the entropy differential into pressure, density, and temperature ratios with exponents that follow from gamma. The energy equation gives total temperature as one plus gamma minus one over two times M squared, while an isentropic deceleration turns that into total pressure and total density. Mass conservation combined with these relations produces the area-velocity law and the area-Mach relation, with a sonic throat at Mach one. The next chapter takes the step this chapter has been preparing for: an abrupt compression in supersonic flow, the normal shock. There the conservation laws still hold, total temperature is unchanged, but entropy rises and total pressure falls. That is why the careful distinction between adiabatic and isentropic ideas in this chapter matters so much.

- **Prerequisites:** Before moving on, make sure you can compute the sound speed, Mach number, stagnation ratios, and area ratio from the formulas, and can explain why isentropic relations do not apply across a shock.
- **Why does this work?:** Compressibility is controlled by Mach number, thermodynamics supplies the isentropic relations, energy supplies total temperature, and continuity supplies the sonic throat.
