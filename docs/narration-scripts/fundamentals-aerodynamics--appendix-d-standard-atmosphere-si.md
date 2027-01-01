# The Standard Atmosphere in SI Units: Altitude, Temperature, Pressure, and Speed of Sound

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `appendix-d-standard-atmosphere-si`  
**Chapter:** `appendix-d-standard-atmosphere-si`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2449 · **Estimated narration time:** 16 min at 150 wpm

> A lecture on Appendix D of Anderson's Fundamentals of Aerodynamics: the International Standard Atmosphere in SI units, the tropospheric and isothermal layers, hydrostatic integration, speed of sound, Mach number, and dynamic pressure at altitude.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] A reference atmosphere for aerodynamics  
`opening` · 133 words · est. 53 s
*Concepts:* standard-atmosphere, hydrostatic-lapse

Aerodynamics depends on the air around the vehicle, but the real atmosphere changes with weather, latitude, and season. To compare tests and design aircraft, engineers use a defined reference called the International Standard Atmosphere. Appendix D of Anderson's aerodynamics text tabulates this model in SI units, listing temperature, pressure, density, and speed of sound against altitude. In this lecture we derive those table entries rather than memorize them. We will start from hydrostatic balance and the ideal gas law, prescribe the temperature profile, and integrate to find pressure and density. Along the way we will meet the troposphere with its constant lapse rate, the isothermal lower stratosphere, the speed of sound, and dynamic pressure. The live lab and interactive equations let us move an altitude slider and check every number against the table.

- **Notation:** Altitude is denoted h and measured from mean sea level. Sea-level temperature is 288.15 kelvin, sea-level pressure is 101325 pascals, and the gas constant for air is 287.05 joules per kilogram kelvin.
- **Why does this work?:** Aircraft, engines, and wind tunnels are compared using a fixed reference atmosphere. Appendix D tabulates that model in SI units from hydrostatic balance, the ideal-gas law, and a prescribed temperature profile.

## [00:53] A column of air and a temperature profile  
`intuition` · 152 words · est. 61 s
*Concepts:* standard-atmosphere, hydrostatic-lapse, isothermal-stratosphere

Think of a tall column of air standing on the ground. The air at the bottom supports the weight of everything above it, so sea-level pressure is the highest. As you climb, there is less air above you, so pressure falls. How fast it falls depends on how much mass each metre of air contains, which is its density. Cold air is denser than warm air. In the troposphere the temperature falls with altitude, so the air gets colder and denser as you climb, and pressure falls faster than it would in a constant-temperature atmosphere. At eleven kilometres the temperature stops falling. Above that, through the lower stratosphere, the air stays at the same cold temperature, but there is still air above pushing down, so pressure and density keep dropping, now in a smooth exponential. Temperature controls density, density controls the pressure gradient, and the speed of sound reads the temperature directly.

- **Why does this work?:** Pressure at any altitude is the weight of the air above per unit area. Warm air is less dense, so pressure falls more slowly with height; cold air is denser, so pressure falls faster. Temperature controls density and therefore controls the pressure profile.

## [01:54] Deriving the tropospheric profiles  
`rigor` · 232 words · est. 93 s
*Concepts:* hydrostatic-lapse
*Visual equation:* `\frac{dp}{dh}=-\rho g,\qquad p=\rho RT,\qquad T=T_0-Lh,\qquad \frac{p}{p_0}=\left(\frac{T}{T_0}\right)^{g/(RL)}`

Let us derive the tropospheric profiles. Hydrostatic balance says dp over dh equals minus rho g. The ideal-gas law says p equals rho R T. Eliminating density gives dp over p equals minus g over R T times dh. In the troposphere the standard model prescribes a constant lapse rate, so temperature is T zero minus L h, where T zero is 288.15 kelvin and L is 0.0065 kelvin per metre. Differentiating gives dT equals minus L dh, so dh equals minus dT over L. Substituting turns the equation into dp over p equals g over R L times dT over T. Integrating from sea level to altitude h gives the logarithm of p over p zero equals g over R L times the logarithm of T over T zero. Exponentiating gives p over p zero equals T over T zero raised to the power g over R L. With standard constants, g over R L is 5.25593. Density follows from the ideal-gas law: rho over rho zero equals the pressure ratio divided by the temperature ratio, which is T over T zero raised to the power 4.25593. Notice that density falls faster than pressure because temperature also falls. Pressure reaches half its sea-level value at 5.477 kilometres, while an isothermal atmosphere at sea-level temperature would predict 5.846 kilometres. At eight kilometres the temperature is 236.15 kelvin and pressure is 35.599 kilopascals.

- **Notation:** Hydrostatic balance says the pressure gradient is minus density times gravity. The ideal gas law relates density to pressure and temperature. In the troposphere temperature falls linearly with altitude at the lapse rate L, which equals 0.0065 kelvin per metre.
- **Proof:** Substitute density equals pressure over R T into hydrostatic balance, divide by pressure, replace altitude by temperature using dT equals minus L d h, and integrate. The result is a power law in the temperature ratio.

## [03:26] The isothermal layer and its scale height  
`rigor` · 227 words · est. 91 s
*Concepts:* isothermal-stratosphere, pressure-altitude
*Visual equation:* `p=p_b\exp\!\left[-\frac{g(h-h_b)}{RT_b}\right],\qquad H=\frac{RT_b}{g}=6341.6\ \mathrm{m}`

Above eleven kilometres the standard atmosphere is isothermal at 216.65 kelvin. With temperature constant, the hydrostatic equation separates immediately: dp over p equals minus g over R T b times dh. Integrating from the layer base gives pressure equal to the base pressure times the exponential of minus g times h minus h b, divided by R T b. The reciprocal of the decay constant is the scale height H, equal to R T b over g. For 216.65 kelvin, the scale height is 287.05 times 216.65 divided by 9.80665, which is 6341.6 metres. Pressure falls by a factor of e every 6.342 kilometres and halves every 4.396 kilometres. The base pressure at eleven kilometres is 22631.7 pascals, or 22.632 kilopascals. At fifteen kilometres, four kilometres higher, the pressure ratio relative to the base is the exponential of minus 4000 divided by 6341.6, which is 0.5322, giving 12.044 kilopascals. At twenty kilometres the pressure is 5.475 kilopascals and density is 0.0880 kilograms per cubic metre. Temperature and speed of sound do not change at all through this layer. Pressure altitude is the inverse of the tropospheric pressure law: h sub p equals T zero over L times one minus p over p zero raised to the power R L over g. A pressure of 50 kilopascals corresponds to 5.574 kilometres, and 30 kilopascals corresponds to 9.164 kilometres.

- **Notation:** T b is the constant temperature of the layer, h b is its base altitude, and p b is the pressure at that base. H is the scale height, the altitude gain over which pressure falls by a factor of e.
- **Proof:** When temperature is constant, dp over p equals minus g over R T b times dh. Integrating from the layer base gives an exponential.

## [04:57] Speed of sound, true airspeed, and dynamic pressure  
`rigor` · 222 words · est. 89 s
*Concepts:* speed-of-sound-altitude, pressure-altitude
*Visual equation:* `a=\sqrt{\gamma RT},\qquad V=Ma,\qquad q=\tfrac12\rho V^2=\tfrac12\gamma pM^2`

The speed of sound in a calorically perfect gas is the square root of gamma times R times T. It depends only on temperature. At sea level, with 288.15 kelvin, it is 340.29 metres per second. In the isothermal layer from eleven to twenty kilometres it is 295.07 metres per second. Because temperature is constant there, the speed of sound is constant even though pressure and density keep falling. True airspeed is Mach number times the speed of sound, so a given Mach number corresponds to a lower true airspeed at altitude. Dynamic pressure can be written as one half rho V squared, or as one half gamma p M squared. The second form shows that the ratio of dynamic pressure to static pressure equals one half gamma M squared, which is zero point seven M squared for air. At Mach zero point eight this ratio is 0.4480 at every altitude in the troposphere and lower stratosphere. But dynamic pressure itself falls with static pressure. At sea level and Mach zero point eight, q is 45.39 kilopascals. At five kilometres and the same Mach number, q is 24.20 kilopascals. At fifteen kilometres it is 5.396 kilopascals. Hold altitude at five kilometres and raise Mach to two: dynamic pressure quadruples to 151.25 kilopascals. Dynamic pressure is quadratic in Mach number at fixed altitude.

- **Notation:** Gamma is the ratio of specific heats, 1.4 for air, and R is the gas constant. Mach number is true airspeed divided by the local speed of sound. Dynamic pressure is one half density times velocity squared.
- **Example:** At sea level the speed of sound is 340.29 metres per second. In the isothermal layer from eleven to twenty kilometres it is 295.07 metres per second. At Mach zero point eight and five kilometres, dynamic pressure is 24.20 kilopascals.

## [06:26] Worked example: from sea level to fifteen kilometres  
`example` · 196 words · est. 78 s
*Concepts:* hydrostatic-lapse, isothermal-stratosphere, speed-of-sound-altitude
*Visual equation:* `T(11\,\mathrm{km})=216.65\ \mathrm{K},\quad p=22.632\ \mathrm{kPa},\quad \rho=0.3639\ \mathrm{kg/m^3},\quad a=295.07\ \mathrm{m/s}`

Let us work an example. At eleven kilometres the tropospheric temperature is 288.15 minus 0.0065 times 11000. Since 0.0065 times 11000 is 71.5, temperature is 216.65 kelvin. The pressure ratio is 216.65 divided by 288.15, which is 0.751865, raised to the power 5.25593, which is 0.22336. Multiplying by 101325 pascals gives 22631.7 pascals, or 22.632 kilopascals. Density is pressure divided by R T, which is 22631.7 divided by 287.05 times 216.65, giving 0.36392 kilograms per cubic metre. The speed of sound is the square root of 1.4 times 287.05 times 216.65, which is 295.07 metres per second. Now move up to fifteen kilometres, four kilometres into the isothermal layer. The pressure ratio relative to the tropopause is the exponential of minus 9.80665 times 4000, divided by 287.05 times 216.65. The exponent is minus 0.63076, so the ratio is 0.53219. Pressure is 22631.7 times 0.53219, which is 12044.3 pascals, or 12.044 kilopascals. Density is 12044.3 divided by 287.05 times 216.65, giving 0.19367 kilograms per cubic metre. Temperature is still 216.65 kelvin and the speed of sound is still 295.07 metres per second, even though pressure has nearly halved again and density has fallen by about forty-seven percent.

- **Example:** At eleven kilometres, temperature is 288.15 minus 71.5, which is 216.65 kelvin. The pressure ratio is 216.65 over 288.15, raised to the 5.25593 power, which is 0.22336.
- **Why does this work?:** Above eleven kilometres temperature stays fixed, so the speed of sound stays fixed. Pressure and density continue to fall exponentially with scale height 6341.6 metres.

## [07:44] Inside the live ISA explorer  
`example` · 224 words · est. 90 s
*Concepts:* standard-atmosphere, hydrostatic-lapse, isothermal-stratosphere, speed-of-sound-altitude
*Visual equation:* `T=255.65\ \mathrm{K},\quad p=54.020\ \mathrm{kPa},\quad \rho=0.7361\ \mathrm{kg/m^3},\quad a=320.53\ \mathrm{m/s}\quad (h=5\ \mathrm{km})`
*Interactive visual:* `AerodynamicsExplorer`

The live atmosphere explorer is set to atmosphere mode. Its single slider moves altitude from zero to twenty kilometres. The readouts show temperature in kelvin and degrees Celsius, pressure in kilopascals, density in kilograms per cubic metre, the ratios pressure over sea-level pressure and density over sea-level density, speed of sound, and a pressure-altitude estimate. The blue curve plots pressure ratio against altitude and the blue dot follows the current altitude. Start at the default altitude of five kilometres and check the numbers: temperature 255.65 kelvin, which is minus 17.5 degrees Celsius; pressure 54.020 kilopascals; density 0.7361 kilograms per cubic metre; speed of sound 320.53 metres per second; pressure ratio 0.5331; density ratio 0.6009; and pressure altitude about 5.00 kilometres. Now move the slider to eleven kilometres: temperature 216.65 kelvin, pressure 22.632 kilopascals, density 0.3639 kilograms per cubic metre, speed of sound 295.07 metres per second. Continue to twenty kilometres: temperature and speed of sound stay fixed at 216.65 kelvin and 295.07 metres per second, while pressure falls to 5.475 kilopascals and density to 0.0880 kilograms per cubic metre. The curve is steep near the ground and flattens toward the top of the slider, which is the visual signature of exponential decay in the isothermal layer. Compare the explorer with the first interactive equation, which adds more digits, Celsius temperatures, and the layer label.

- **Example:** The explorer opens in atmosphere mode. The altitude slider runs from zero to twenty kilometres. At five kilometres the readouts are temperature 255.65 kelvin, pressure 54.020 kilopascals, density 0.7361 kilograms per cubic metre, speed of sound 320.53 metres per second, and pressure ratio 0.5331.
- **Why does this work?:** The blue curve is pressure ratio against altitude. It is steepest near the ground and flattens at high altitude. At eleven kilometres temperature and speed of sound stop changing while pressure and density keep falling.

## [09:14] The speed of sound does not follow pressure  
`misconception` · 203 words · est. 81 s
*Concepts:* speed-of-sound-altitude, isothermal-stratosphere, standard-atmosphere

A common misconception is that the speed of sound keeps decreasing above eleven kilometres because pressure and density keep decreasing. It does not. For a calorically perfect gas, the speed of sound is the square root of gamma times R times T, so it depends only on temperature. Between eleven and twenty kilometres the standard temperature is constant at 216.65 kelvin, so the speed of sound is constant at 295.07 metres per second even while pressure falls by more than a factor of four and density falls by the same factor. A second misconception is treating the standard atmosphere as a description of the actual air on any given day. It is a defined reference model with fixed sea-level conditions and prescribed lapse rates. Real temperature, pressure, and density vary with weather, latitude, season, and humidity. Flight-test results are reduced to standard conditions so they can be compared, not assumed to have been measured in standard conditions. A third trap is assuming the whole atmosphere is isothermal at sea-level temperature. At eleven kilometres that approximation predicts a pressure ratio of 0.2710, while the standard value is 0.2234, an error of about twenty-one percent, because the cooling troposphere is denser and pressure falls faster.

- **Why does this work?:** The speed of sound depends only on temperature for a calorically perfect gas. In an isothermal layer it is constant even though pressure and density fall. The standard atmosphere is a reference model, not a weather forecast.
- **Example:** Between eleven and twenty kilometres the temperature is 216.65 kelvin and the speed of sound is 295.07 metres per second, while pressure falls from 22.632 to 5.475 kilopascals.

## [10:35] Standard atmospheres on Earth and other planets  
`research` · 211 words · est. 84 s
*Concepts:* standard-atmosphere, pressure-altitude, speed-of-sound-altitude

The standard atmosphere is the common coordinate system of aeronautical engineering. Wind tunnels report Mach number, dynamic pressure, and Reynolds number using standard density and sound speed. Flight-test organizations reduce measured altitude, airspeed, thrust, and fuel flow to standard conditions using these formulas. Aircraft performance manuals list takeoff, climb, cruise, and landing data as functions of pressure altitude and temperature deviation from the standard atmosphere. Pressure altimeters use the tropospheric inversion directly: they measure static pressure and display the standard-atmosphere altitude that corresponds to it. When local sea-level pressure differs from 101325 pascals, the pilot updates the altimeter setting to shift the reference. Modern air-data computers combine static pressure, total pressure, and temperature to compute Mach number, true airspeed, and dynamic pressure using the same atmosphere model. Beyond Earth, space agencies define separate standard atmospheres for Mars, Titan, and Venus. Mars has a thin carbon-dioxide atmosphere with surface pressure around six hundred pascals and a much smaller scale height, while Titan has a thick nitrogen atmosphere with a large scale height. Each uses the same hydrostatic integration and ideal-gas relation with different surface constants and temperature profiles. In weather prediction, by contrast, models solve the full fluid equations with assimilated observations, producing the actual evolving atmosphere rather than a fixed reference.

- **Why does this work?:** Wind tunnels, flight-test reduction, and aircraft performance manuals use the standard atmosphere as a common reference. Altimeters invert its pressure law to display altitude.
- **Example:** Mars has a thin carbon-dioxide atmosphere with surface pressure around six hundred pascals. Titan has a thick nitrogen atmosphere with a much larger scale height. Each model uses the same hydrostatic and ideal-gas principles with different constants.

## [12:00] Active recall: the tropospheric profiles  
`recall` · 25 words · est. 10 s
*Concepts:* hydrostatic-lapse, standard-atmosphere

**Question:** Active recall. Starting from hydrostatic balance and the ideal-gas law, how do you obtain the tropospheric pressure and density profiles for a constant lapse rate?

*Model answer (revealed after the thinking pause):* Hydrostatic balance says dp over dh equals minus rho g, and the ideal-gas law says rho equals p over R T. Eliminating density gives dp over p equals minus g over R T times dh. With T equals T zero minus L h, dT equals minus L dh, so the equation becomes dp over p equals g over R L times dT over T. Integrating from sea level gives p over p zero equals T over T zero raised to the power g over R L. Density follows from the ideal-gas law: rho over rho zero equals the pressure ratio divided by the temperature ratio, which is T over T zero raised to the power g over R L minus one.

## [12:10] Answer: hydrostatic balance becomes a power law  
`recall` · 209 words · est. 84 s
*Concepts:* hydrostatic-lapse, standard-atmosphere

Hydrostatic balance says dp over dh equals minus rho g. The ideal-gas law says p equals rho R T, so rho equals p over R T. Substituting gives dp over dh equals minus p g over R T. Divide both sides by p to separate the variables: dp over p equals minus g over R T times dh. In the troposphere temperature is T zero minus L h, so dT equals minus L dh and dh equals minus dT over L. Substituting gives dp over p equals plus g over R L times dT over T. Integrate from sea level, where pressure is p zero and temperature is T zero, to altitude h, where they are p and T. The left side gives the natural logarithm of p over p zero, and the right side gives g over R L times the natural logarithm of T over T zero. Exponentiating gives p over p zero equals T over T zero raised to the power g over R L. For standard SI constants that exponent is 5.25593. Density follows from rho equals p over R T: rho over rho zero equals the pressure ratio divided by the temperature ratio, which is T over T zero raised to the power 4.25593.

## [13:33] Active recall: isothermal layer sound speed and dynamic pressure  
`recall` · 32 words · est. 13 s
*Concepts:* isothermal-stratosphere, speed-of-sound-altitude, pressure-altitude

**Question:** Active recall. What happens to temperature, pressure, density, and speed of sound between eleven and twenty kilometres in the standard atmosphere, and how is dynamic pressure written in terms of Mach number?

*Model answer (revealed after the thinking pause):* Temperature is constant at 216.65 kelvin. Pressure and density decay exponentially with scale height R T over g, equal to 6341.6 metres. The speed of sound is constant at 295.07 metres per second because it depends only on temperature. Dynamic pressure equals one half rho V squared, which also equals one half gamma p M squared. The ratio of dynamic pressure to static pressure is one half gamma M squared, independent of altitude.

## [13:46] Answer: exponential decay at constant temperature  
`recall` · 188 words · est. 75 s
*Concepts:* isothermal-stratosphere, speed-of-sound-altitude, pressure-altitude

Between eleven and twenty kilometres the International Standard Atmosphere is isothermal at 216.65 kelvin. Temperature is constant. With temperature constant, the hydrostatic equation becomes dp over p equals minus g over R T b times dh, whose integral is exponential: pressure equals the base pressure times the exponential of minus g times h minus h b, divided by R T b. The scale height is R T b over g, which is 287.05 times 216.65 divided by 9.80665, or 6341.6 metres. Pressure falls by a factor of e every 6.342 kilometres. Density equals pressure divided by R T b, so density follows the same exponential. The speed of sound is the square root of gamma R T, so it stays constant at 295.07 metres per second even though pressure and density fall. Dynamic pressure is one half rho V squared. Replacing V by M a and using a squared equals gamma R T gives one half gamma p M squared. Therefore the ratio of dynamic pressure to static pressure is one half gamma M squared, which is 0.7 M squared for air and does not depend on altitude.

## [15:01] Synthesis: one hydrostatic model from sea level to twenty kilometres  
`synthesis` · 195 words · est. 78 s
*Concepts:* standard-atmosphere, hydrostatic-lapse, isothermal-stratosphere, speed-of-sound-altitude, pressure-altitude

The Appendix D standard atmosphere is a layered hydrostatic model. Sea-level constants fix temperature at 288.15 kelvin, pressure at 101325 pascals, and density at 1.2250 kilograms per cubic metre. A prescribed lapse rate fixes temperature at every altitude. Hydrostatic balance and the ideal-gas law then determine pressure and density. In the troposphere temperature falls linearly at 6.5 kelvin per kilometre, giving power laws for pressure and density with exponents 5.25593 and 4.25593. At eleven kilometres the model becomes isothermal at 216.65 kelvin, and pressure and density decay exponentially with scale height 6341.6 metres until twenty kilometres. The speed of sound depends only on temperature, so it falls to 295.07 metres per second and then stays constant. True airspeed is Mach number times sound speed, and dynamic pressure is one half rho V squared or one half gamma p M squared. The lab and the two interactive equations reproduce every table row and let you check them by moving the altitude and Mach sliders. Remember that the standard atmosphere is a reference model for comparing measurements, not a forecast of the actual air, and that other planets and higher layers require their own constants and profiles.

- **Why does this work?:** Temperature profile plus hydrostatic balance and the ideal-gas law determine everything. A linear lapse rate gives power laws; constant temperature gives exponentials. Speed of sound reads temperature, and dynamic pressure reads static pressure and Mach number.
- **Example:** At five kilometres the standard atmosphere gives 255.65 kelvin, 54.020 kilopascals, 0.7361 kilograms per cubic metre, and 320.53 metres per second. At twenty kilometres it gives 216.65 kelvin, 5.475 kilopascals, 0.0880 kilograms per cubic metre, and 295.07 metres per second.
