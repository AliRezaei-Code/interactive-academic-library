# The Standard Atmosphere in English Engineering Units

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `appendix-e-standard-atmosphere-english`  
**Chapter:** `appendix-e-standard-atmosphere-english`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2086 · **Estimated narration time:** 14 min at 150 wpm

> A lecture on Appendix E of Anderson's Fundamentals of Aerodynamics: converting the standard atmosphere from SI to feet, degrees Rankine, pounds per square foot, and slugs per cubic foot, with derivations of the tropospheric power law and the isothermal lower stratosphere.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why Appendix E matters  
`opening` · 110 words · est. 44 s
*Concepts:* standard-atmosphere-english, english-engineering-units

This is Appendix E of Anderson's Fundamentals of Aerodynamics, the standard atmosphere expressed in English engineering units. The problem is practical. Aerodynamic data often arrive in feet, pounds-force per square foot, slugs per cubic foot, and degrees Rankine, while the atmosphere itself is defined in metres, pascals, kilograms per cubic metre, and kelvin. In this lecture we connect the two systems, derive the layered temperature and pressure profiles, and learn to recognize conversion mistakes. By the end you should be able to take an altitude in feet, compute the standard temperature in degrees Rankine and the pressure in pounds per square foot, and check your answer against the metric tables.

- **Notation:** Appendix E uses altitude in feet, absolute temperature in degrees Rankine, pressure in pounds-force per square foot, density in slugs per cubic foot, and the gas constant R equal to 1716.5 foot pounds per slug degree Rankine.
- **Why does this work?:** Aerodynamic data, wind tunnel reports, and aircraft performance charts often use English engineering units, while the standard atmosphere is defined in SI. Converting consistently is required to compare results.

## [00:44] A stack of air and a Fahrenheit-sized degree  
`intuition` · 147 words · est. 59 s
*Concepts:* english-engineering-units, geopotential-altitude, troposphere-lapse

Picture the atmosphere as a stack of air bricks resting on the ground. Each layer carries the weight of everything above it, so pressure falls as you climb. At sea level the stack weighs 2116.2 pounds-force on every square foot, which is 14.696 pounds per square inch, or enough to balance a column of mercury about 29.92 inches tall. A slug is the mass that one pound-force accelerates at one foot per second squared, so one slug weighs 32.174 pounds-force where standard gravity acts. A degree Rankine has the size of a Fahrenheit degree but is counted from absolute zero. Sea-level temperature, 518.67 degrees Rankine, is therefore 288.15 kelvin and 59 degrees Fahrenheit. In the troposphere the temperature also decreases with height, so density falls faster than pressure. At the tropopause, about 36,089 feet, temperature stops falling and holds near 389.97 degrees Rankine in the layer above.

- **Example:** At sea level the standard pressure is 2116.2 pounds per square foot, which is 14.696 pounds per square inch, or about 29.92 inches of mercury. Sea-level temperature is 518.67 degrees Rankine, equal to 288.15 kelvin and 59 degrees Fahrenheit.
- **Why does this work?:** Pressure falls with altitude because each layer of air supports the weight above it. In the troposphere the air also gets colder, so density falls faster than pressure.

## [01:42] Conversion factors and the gas constant  
`rigor` · 132 words · est. 53 s
*Concepts:* english-engineering-units
*Visual equation:* `1\ \mathrm{ft}=0.3048\ \mathrm{m},\quad 1\ \mathrm{slug}=14.5939\ \mathrm{kg},\quad 1\ \mathrm{lb/ft^2}=47.8803\ \mathrm{Pa},\quad 1\ \mathrm{slug/ft^3}=515.379\ \mathrm{kg/m^3},\quad T({}^\circ R)=\tfrac95 T(\mathrm{K})`

Converting between the two systems requires separating three kinds of quantity. Length, force, and pressure convert by multiplication. One foot is exactly 0.3048 metres, and one pound-force per square foot is 47.8803 pascals. Density uses the slug, where one slug equals 14.5939 kilograms, so one slug per cubic foot equals 515.379 kilograms per cubic metre. Absolute temperature converts by a ratio with no offset: one kelvin is 1.8 degrees Rankine, so 288.15 kelvin becomes 518.67 degrees Rankine. The specific gas constant of air is 287.05 joules per kilogram kelvin in SI, which becomes 1716.5 foot pounds per slug degree Rankine. Standard gravity is 9.80665 metres per second squared, or 32.174 feet per second squared. The speed of sound at sea level works out to 1116.4 feet per second, which is 661.5 knots.

- **Notation:** The pound in pounds per square foot is a pound-force. The mass unit is the slug, not the pound-mass. Degrees Rankine and kelvin are both absolute scales, so their values convert by a ratio.
- **Why does this work?:** Pressure is force per area, so the conversion combines the newton to pound-force factor with the square metre to square foot factor. Density combines the kilogram to slug factor with the cubic metre to cubic foot factor.

## [02:35] Deriving the tropospheric power law  
`rigor` · 157 words · est. 63 s
*Concepts:* troposphere-lapse
*Visual equation:* `T=518.67-0.00356616\,h,\qquad p=2116.2\left(\frac{T}{518.67}\right)^{5.256},\qquad \rho=\frac{p}{RT}`

The troposphere is the lowest layer of the standard atmosphere, from sea level to 36,089 feet. Its temperature decreases linearly at 0.00356616 degrees Rankine per foot, the SI lapse rate of 6.5 kelvin per kilometre converted to English units. To get pressure, start from hydrostatic balance and substitute the ideal gas law, so density is eliminated and pressure is divided by temperature. Because temperature and height are linked linearly, the height differential can be replaced by a temperature differential. The result is that pressure divided by sea-level pressure equals the ratio of temperature to sea-level temperature raised to the power g zero divided by a times R. That exponent is about 5.256. At 30,000 feet the temperature is 411.69 degrees Rankine, the pressure is 628.4 pounds per square foot, and the density follows from pressure divided by R times temperature. Because density uses the same temperature ratio raised to the power 4.256, it drops faster than pressure.

- **Proof:** Start from hydrostatic balance, dp over dh equals minus rho g zero, and substitute rho equals p over R T. Using the linear lapse T equals T zero minus a h turns the height differential into a temperature differential. Integrating gives log p over p zero equals g zero over a R times log T over T zero, and exponentiating gives the power law.
- **Notation:** In the troposphere h runs from zero to 36,089 feet. The lapse rate a is 0.00356616 degrees Rankine per foot, equal to 6.5 kelvin per kilometre. The exponent is g zero divided by a times R, about 5.256.

## [03:38] The isothermal lower stratosphere  
`rigor` · 147 words · est. 59 s
*Concepts:* isothermal-stratosphere
*Visual equation:* `T=389.97\ ^\circ R,\qquad p=p_{11}\exp\left[-\frac{g_0(h-h_{11})}{RT_{11}}\right],\qquad \frac{RT_{11}}{g_0}\approx 20{,}800\ \mathrm{ft}`

Above 36,089 feet the standard temperature stops falling. From 11 to 20 kilometres, or 36,089 to 65,617 feet, the temperature is held constant at 389.97 degrees Rankine. With temperature constant, hydrostatic balance and the ideal gas law give a pressure derivative proportional to pressure itself. Integrating produces an exponential decay. The e-folding height, R times temperature divided by gravity, is about 20,800 feet, so every 20,800 feet above the tropopause multiplies pressure by e to the minus one, about 0.368. The tropopause pressure is 472.7 pounds per square foot, and at 65,617 feet the exponential factor is about 0.242, giving 114.3 pounds per square foot. Density follows the same exponential divided by the constant R times temperature, reaching about 1.71 times ten to the minus four slugs per cubic foot. Pressure and density remain continuous across the layer boundary, even though the slope of temperature changes abruptly.

- **Proof:** Hold T constant at 389.97 degrees Rankine. Then dp over p equals minus g zero over R T times dh. Integrating from the tropopause state to altitude h gives a logarithm, and exponentiating gives the exponential decay of pressure.
- **Why does this work?:** With temperature fixed, the ideal gas law says density is proportional to pressure. Both therefore decay exponentially with the same scale height, about 20,800 feet.

## [04:37] Reading the SI explorer and converting  
`example` · 165 words · est. 66 s
*Concepts:* standard-atmosphere-english, geopotential-altitude
*Visual equation:* `h=5\ \mathrm{km}=16{,}404\ \mathrm{ft},\quad T=255.65\ \mathrm{K}=460.17\ ^\circ R,\quad p=54.02\ \mathrm{kPa}=1128.2\ \mathrm{lb/ft^2},\quad \rho=0.7361\ \mathrm{kg/m^3}=1.428\times10^{-3}\ \mathrm{slug/ft^3}`
*Interactive visual:* `AerodynamicsExplorer`

Let us use the atmosphere explorer. It operates in SI units, so treat its readouts as the raw measurement and convert them to English engineering units. Start at the default altitude of 5 kilometres, which is 16,404 feet. The explorer reports 255.65 kelvin, 54.02 kilopascals, 0.7361 kilograms per cubic metre, and a speed of sound of 320.5 metres per second. Multiply kelvin by 1.8 to get 460.17 degrees Rankine. Divide pascals by 47.8803 to get 1128.2 pounds per square foot. Divide kilograms per cubic metre by 515.379 to get 1.428 times ten to the minus three slugs per cubic foot. Now move the altitude slider to 11 kilometres, about 36,089 feet. Temperature reaches 216.65 kelvin, which is 389.97 degrees Rankine, and then stays flat as you continue to 20 kilometres. Pressure keeps falling from 22.63 kilopascals to 5.475 kilopascals, and density falls from 0.3639 to 0.0880 kilograms per cubic metre. The pressure altitude readout returns the chosen altitude because the pressure matches the standard profile.

- **Example:** With the explorer at 5 kilometres it reads 255.65 kelvin, 54.02 kilopascals, 0.7361 kilograms per cubic metre, and 320.5 metres per second. Multiply kelvin by 1.8, divide pascals by 47.8803, and divide kilograms per cubic metre by 515.379.
- **Why does this work?:** The explorer works in SI units because it is shared with the rest of the book. Treat its readouts as the measurement and perform the Appendix E conversion yourself.

## [05:43] Using the two English-unit live equations  
`example` · 170 words · est. 68 s
*Concepts:* standard-atmosphere-english, english-engineering-units
*Visual equation:* `T_{\mathrm K}=\tfrac59 T_{^\circ R},\qquad p_{\mathrm{Pa}}=47.8803\,p_{\mathrm{lb/ft^2}},\qquad \rho_{\mathrm{kg/m^3}}=515.379\,\rho_{\mathrm{slug/ft^3}},\qquad p=\rho R T`

The first live equation computes the standard atmosphere directly from altitude in feet. Drag the altitude slider from sea level toward 65,000 feet. Below 36,089 feet the tropospheric power law applies. At the default 30,000 feet the readout gives 411.69 degrees Rankine, which is 228.71 kelvin and minus 47.98 degrees Fahrenheit, with pressure 628.4 pounds per square foot, or 4.364 pounds per square inch, and density 8.893 times ten to the minus four slugs per cubic foot. As you cross 36,089 feet, the layer label switches to the isothermal lower stratosphere and temperature freezes at 389.97 degrees Rankine while pressure continues to fall exponentially. The second live equation treats unit conversion and the ideal gas law as the experiment. At the sea-level defaults it reports 288.15 kelvin, 59 degrees Fahrenheit, 101,324 pascals, 14.696 pounds per square inch, 1.225 kilograms per cubic metre, and an ideal gas ratio of 1.000. Move only the temperature slider and the ratio leaves one, because the three sliders then describe an impossible sample of air.

- **Example:** The first live equation takes altitude in feet and returns temperature, pressure, and density in English units. At 30,000 feet it returns 411.69 degrees Rankine, 628.4 pounds per square foot, and 8.893 times ten to the minus four slugs per cubic foot.
- **Why does this work?:** The second live equation lets you move temperature, pressure, and density independently and displays the ratio p divided by rho R T. A consistent air state returns one; an inconsistent combination makes the ratio move away from one.

## [06:51] Worked example at 30,000 feet  
`example` · 170 words · est. 68 s
*Concepts:* troposphere-lapse, standard-atmosphere-english
*Visual equation:* `T=518.67-0.00356616(30{,}000)=411.69\ ^\circ R,\qquad p=2116.2(0.79373)^{5.256}=628.4\ \mathrm{lb/ft^2},\qquad \rho=8.893\times10^{-4}\ \mathrm{slug/ft^3}`

Let us work through 30,000 feet carefully. The altitude is below the tropopause, so the troposphere law applies. Temperature is 518.67 minus 0.00356616 times 30,000, which is 518.67 minus 106.98, or 411.69 degrees Rankine. That is 228.71 kelvin and minus 47.98 degrees Fahrenheit. The temperature ratio is 411.685 divided by 518.67, about 0.79373. Its natural logarithm is minus 0.23101. Multiplying by the exponent 5.256 gives minus 1.2142, and exponentiating gives a pressure ratio of about 0.2970. Multiply by sea-level pressure 2116.2 to get 628.4 pounds per square foot, which is 4.364 pounds per square inch or 30.09 kilopascals. Density is pressure divided by R times temperature: 628.4 divided by 1716.5 times 411.69, which is 8.893 times ten to the minus four slugs per cubic foot, or 0.4583 kilograms per cubic metre. The speed of sound is 994.6 feet per second. As a check, 30,000 feet is 9,144 metres, and the SI explorer at 9.144 kilometres reports 228.71 kelvin, 30.09 kilopascals, 0.4583 kilograms per cubic metre, and 303.2 metres per second.

- **Example:** An altitude of 30,000 feet equals 9,144 metres. The SI explorer at 9.144 kilometres reads 228.71 kelvin, 30.09 kilopascals, 0.4583 kilograms per cubic metre, and 303.2 metres per second, matching the English calculation after conversion.
- **Notation:** The exponent 5.256 comes from gravity divided by the product of lapse rate and gas constant. Using R equal to 1716.5 gives density by rho equals p divided by R T.

## [07:59] Extrapolation and unit traps  
`misconception` · 143 words · est. 57 s
*Concepts:* english-engineering-units, troposphere-lapse, isothermal-stratosphere

Two errors dominate Appendix E calculations. The first is extrapolating the troposphere formula above the tropopause. At 65,617 feet the correct isothermal temperature is 389.97 degrees Rankine and the pressure is 114.3 pounds per square foot. Continuing the linear lapse gives 284.67 degrees Rankine, twenty-seven percent too cold, and 90.4 pounds per square foot, twenty-one percent too low. At 150,000 feet the same formula predicts minus 16 degrees Rankine, a temperature below absolute zero. The piecewise definition of the standard atmosphere exists to prevent that. The second error is mixing units. Subtracting 459.67 from degrees Rankine gives degrees Fahrenheit, not kelvin; to reach kelvin multiply by five ninths. Pounds per square foot uses pounds-force, so one pound per square foot is 47.8803 pascals, not 0.4536 or 0.0929. And a slug is not a pound-mass: one slug equals 14.5939 kilograms, or about 32.174 pounds-mass.

- **Example:** At 65,617 feet the troposphere formula gives 284.67 degrees Rankine and 90.4 pounds per square foot, while the correct isothermal values are 389.97 degrees Rankine and 114.3 pounds per square foot. At 150,000 feet the same formula even predicts a temperature below absolute zero.
- **Why does this work?:** Rankine to kelvin is a pure ratio, five ninths. Subtracting 459.67 converts Rankine to Fahrenheit. Pressure in pounds per square foot converts with 47.8803 pascals, not with the pound-mass factor.

## [08:56] Why engineers still keep the English atmosphere  
`research` · 143 words · est. 57 s
*Concepts:* standard-atmosphere-english

The standard atmosphere is the reference against which aerodynamic measurements are compared. Wind-tunnel operators reduce pressure and temperature to density and dynamic pressure, then report a Reynolds number based on chord. Flight-test engineers convert indicated and calibrated airspeed to equivalent airspeed and correct climb, cruise, and takeoff performance to standard-day conditions. Trajectory codes and computational fluid dynamics use the profile as a freestream boundary condition. Above about 86 kilometres the 1976 standard atmosphere gives way to extensions and satellite-drag models that track composition and solar activity. Real weather departs from the standard day in humidity, temperature inversions, and wind, so modern tools treat the standard profile as a baseline and add uncertainty from weather reanalysis or atmospheric models. Across all of these uses, the underlying physics stays the same: hydrostatic balance and the ideal gas law, evaluated in a consistent set of units.

- **Example:** Wind-tunnel Reynolds numbers, flight-test equivalent airspeed, and takeoff density altitude all refer to the same standard profile, so the SI and English routes must produce identical dimensionless numbers.
- **Why does this work?:** The standard atmosphere is a deterministic baseline, not a weather forecast. Real atmospheres add humidity, inversions, turbulence, and day-to-day variability around this profile.

## [09:53] Recall: units and sea-level constants  
`recall` · 30 words · est. 12 s
*Concepts:* english-engineering-units, standard-atmosphere-english

**Question:** Active recall. State the English engineering sea-level values for temperature, pressure, and density, and explain how to convert kelvin, pascals, and kilograms per cubic metre into the corresponding English units.

*Model answer (revealed after the thinking pause):* Sea level has temperature 518.67 degrees Rankine, pressure 2116.2 pounds per square foot, and density 2.3769 times ten to the minus three slugs per cubic foot. Multiply kelvin by 1.8 to get degrees Rankine. Divide pascals by 47.8803 to get pounds per square foot. Divide kilograms per cubic metre by 515.379 to get slugs per cubic foot.

## [10:05] Answer: sea level and conversions  
`recall` · 145 words · est. 58 s
*Concepts:* english-engineering-units, standard-atmosphere-english

At sea level the standard temperature is 518.67 degrees Rankine, equal to 288.15 kelvin. The standard pressure is 2116.2 pounds per square foot, equal to 101,325 pascals, 14.696 pounds per square inch, or 29.92 inches of mercury. The standard density is 2.3769 times ten to the minus three slugs per cubic foot, equal to 1.225 kilograms per cubic metre. For conversion, absolute temperature scales use the ratio 1.8, so kelvin multiplies by 1.8 to give degrees Rankine. Pressure is force per area, so pascals divide by 47.8803 to give pounds per square foot. Density follows from the slug, which is 14.5939 kilograms, and the cubic foot, which is 0.028317 cubic metres, so kilograms per cubic metre divide by 515.379 to give slugs per cubic foot. The gas constant becomes 1716.5 foot pounds per slug degree Rankine, and standard gravity becomes 32.174 feet per second squared.

## [11:03] Recall: layer physics  
`recall` · 30 words · est. 12 s
*Concepts:* troposphere-lapse, isothermal-stratosphere

**Question:** Active recall. Why does the standard atmosphere change from a power law below 36,089 feet to an exponential above it, and what is the scale height of the lower stratosphere?

*Model answer (revealed after the thinking pause):* Below the tropopause temperature falls linearly with height, so integrating hydrostatic balance against a linear temperature profile gives a power law in temperature with exponent about 5.256. Above the tropopause temperature is constant, so pressure decays exponentially with e-folding height R times temperature divided by gravity, about 20,800 feet.

## [11:15] Answer: power law and exponential  
`recall` · 150 words · est. 60 s
*Concepts:* troposphere-lapse, isothermal-stratosphere

Both profiles come from the same equation, pressure derivative with height equals minus pressure times gravity divided by R times temperature. In the troposphere the prescribed temperature is a linear function of height, so height can be exchanged for temperature. Integrating pressure against temperature produces a logarithm, and exponentiating gives pressure ratio as the temperature ratio raised to the power gravity divided by lapse rate times R, which is about 5.256. Above 36,089 feet the temperature stops changing at 389.97 degrees Rankine. Then the right side is a constant times the height differential, so integration produces an exponential decay directly. The scale height is R times temperature divided by gravity, about 20,800 feet. Every 20,800 feet above the tropopause multiplies pressure and density by e to the minus one, and from 472.7 pounds per square foot at the tropopause the pressure reaches 114.3 pounds per square foot at 65,617 feet.

## [12:15] Synthesis: one model, two unit systems  
`synthesis` · 140 words · est. 56 s
*Concepts:* standard-atmosphere-english, english-engineering-units, troposphere-lapse, isothermal-stratosphere
*Visual equation:* `T=T_0-ah,\quad p=p_0\left(\frac{T}{T_0}\right)^{g_0/(aR)}\ \ (h\le 36089\ \mathrm{ft}),\qquad p=p_{11}e^{-g_0(h-h_{11})/(RT_{11})}\ \ (36089\ \mathrm{ft}\le h\le 65617\ \mathrm{ft})`

Appendix E is a unit-system translation of one physical model. Hydrostatic balance and the ideal gas law produce a power law in the troposphere, where temperature falls at 0.00356616 degrees Rankine per foot, and an exponential in the isothermal lower stratosphere, where temperature holds at 389.97 degrees Rankine with a scale height near 20,800 feet. Sea level is 518.67 degrees Rankine, 2116.2 pounds per square foot, and about 2.377 times ten to the minus three slugs per cubic foot. The tropopause is 389.97 degrees Rankine and 472.7 pounds per square foot, and the isothermal layer reaches 114.3 pounds per square foot at 65,617 feet. Keep the conversions exact, check the ideal gas ratio, and watch the layer boundary. In the next chapters these standard properties supply density, dynamic pressure, speed of sound, and Mach number for inviscid and compressible flow.

- **Prerequisites:** Before moving on, make sure you can convert length, pressure, density, and absolute temperature between SI and English engineering units, reproduce the sea-level constants, and derive both layer profiles from hydrostatic balance.
- **Why does this work?:** Appendix E and Appendix D describe the same physical atmosphere. Only the units change, so consistency checks such as the ideal gas ratio and continuity at the tropopause catch most mistakes.

## [13:11] Compact revision  
`revision` · 107 words · est. 43 s
*Concepts:* standard-atmosphere-english, english-engineering-units

Compact revision. Appendix E gives the standard atmosphere in feet, degrees Rankine, pounds per square foot, and slugs per cubic foot. Sea level: 518.67 degrees Rankine, 2116.2 pounds per square foot, 2.3769 times ten to the minus three slugs per cubic foot. Convert kelvin by 1.8, pascals by 47.8803, and kilograms per cubic metre by 515.379. Below 36,089 feet temperature falls by 0.00356616 degrees Rankine per foot and pressure follows a power law with exponent 5.256. Between 36,089 and 65,617 feet temperature is constant at 389.97 degrees Rankine and pressure decays exponentially with a scale height of 20,800 feet. Never extrapolate the troposphere formula past the tropopause.
