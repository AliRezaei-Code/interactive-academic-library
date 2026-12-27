# The Sampling Theorem: Reconstruction, Aliasing, and Bandlimited Signals

**Book:** `python-for-signal-processing`  
**Lecture:** `sampling-theorem`  
**Chapter:** `sampling-theorem`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2857 · **Estimated narration time:** 19 min at 150 wpm

> A lecture on the sampling theorem: impulse-train sampling and spectrum replication, the Nyquist criterion, aliasing and folding, sinc reconstruction, and the time-bandwidth limits of approximately time-limited signals.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From continuous waveforms to lists of numbers  
`opening` · 159 words · est. 64 s
*Concepts:* ideal-sampling, nyquist-criterion
*Interactive visual:* `InteractiveEquation`

A continuous waveform is a function of every instant of time, while a computer stores a finite list of numbers. The sampling theorem is the contract between those two worlds. It tells us exactly when a sequence of samples carries all the information in a continuous bandlimited signal, and what goes wrong when we sample too slowly. In this lecture we build the theorem in three layers. First, ideal sampling multiplies the signal by an impulse train, and that multiplication replicates the spectrum at multiples of the sampling rate. Second, when the replicas do not overlap, an ideal low-pass filter recovers the original signal, and in time that recovery is sinc interpolation. Third, real measurements are finite, so we must confront aliasing, frequency resolution, spectral leakage, and the fact that no nonzero signal can be both strictly bandlimited and strictly time-limited. Every idea here is illustrated by the Python notebooks of the source chapter, but our explanations are self-contained.

- **Notation:** Sampling rate is f sub s samples per second, sampling period is T sub s equals one over f sub s, and bandwidth B is the highest frequency in the signal.
- **Prerequisites:** You need the Fourier transform, the convolution theorem, and the fact that the transform of a periodic impulse train is another impulse train.

## [01:03] Why two samples per cycle?  
`intuition` · 185 words · est. 74 s
*Concepts:* ideal-sampling, nyquist-criterion

Why does the magic number two appear? Picture a pure sinusoid at frequency f zero. It completes one cycle every one over f zero seconds. If you take only one sample per cycle, every sample can land at the same phase, and the list of numbers looks like a constant. You cannot recover the oscillation. With two samples per cycle, at different phases, the samples pin down the amplitude and phase of that sinusoid. Sampling faster than twice the highest frequency gives even more than two points per cycle, and that extra room between points corresponds to a guard band between the copies of the spectrum. In the frequency domain, the copies sit at integer multiples of the sampling rate. The copy at zero frequency is the signal we want, and the neighbouring copies are images created by sampling. When the sampling rate is more than twice the bandwidth, the baseband copy and the first image do not touch, so a low-pass filter can keep one and discard the other. When they touch or overlap, frequency components add together and no filter can separate them.

- **Example:** A pure sine wave at one kilohertz repeats every millisecond. If you sample once per cycle at exactly the same phase, every sample is identical, and you cannot tell the amplitude, phase, or frequency from the samples alone.
- **Why does this work?:** Two samples per cycle are the minimum needed to see a sinusoid change phase across a cycle. Sampling faster leaves a gap between spectral copies so a real filter can separate them.

## [02:17] Sampling multiplies by an impulse train and replicates the spectrum  
`rigor` · 259 words · est. 104 s
*Concepts:* ideal-sampling, spectrum-replication
*Visual equation:* `X_s(f) = \frac{1}{T_s}\sum_{k=-\infty}^{\infty} X(f - k f_s)`

Here is the calculation. An ideal sampler multiplies the continuous signal x of t by an impulse train with impulses at every multiple of the sampling period T sub s. The sampled signal is a train of impulses whose weights are the sample values x at n T sub s. The Fourier transform of that periodic impulse train is another impulse train, now in frequency, with impulses spaced by the sampling rate f sub s and each weighted by one over T sub s. Multiplication in the time domain becomes convolution in the frequency domain. Convolving the original spectrum with a single impulse simply shifts the spectrum to that frequency. Convolving with the whole impulse train makes shifted copies at zero, plus or minus f sub s, plus or minus two f sub s, and so on, each scaled by one over T sub s. That is the central equation of the chapter: the sampled spectrum is a periodic sum of copies of the original spectrum, spaced by the sampling rate. If the original signal vanishes above a highest frequency B, the baseband copy occupies the interval from minus B to B. The first positive copy occupies the interval from f sub s minus B to f sub s plus B. They are disjoint exactly when f sub s is greater than two B. Otherwise the copies overlap and alias. When they are disjoint, an ideal low-pass filter with gain T sub s inside the band and zero outside selects the baseband copy and restores the original spectrum exactly.

- **Proof:** Multiplication in time becomes convolution in frequency. The impulse train transforms to a weighted impulse train in frequency with spacing f sub s, so convolving the signal spectrum with it places a copy at every multiple of f sub s.

## [04:01] The strict Nyquist condition and its boundary  
`rigor` · 208 words · est. 83 s
*Concepts:* nyquist-criterion
*Visual equation:* `f_s > 2B`

The sampling theorem is usually stated with a strict inequality: the sampling rate must be greater than two B, where B is the highest frequency in the signal. That strictness matters. Suppose the signal is a sine at exactly frequency B, and we sample at exactly two B. The samples are sine of pi n, which is zero for every integer n. The sample sequence is all zeros, so the sampler has lost the signal completely. If the sine is phase shifted, the samples alternate in sign with an amplitude that depends on the unknown phase, so amplitude and phase still are not uniquely recoverable. The cosine at the same boundary happens to survive because its samples alternate between plus and minus one, which shows how fragile the boundary is: the theorem needs to work for every signal in the bandlimited class, not just the lucky ones. With a strict inequality there is a gap between B and f sub s minus B. That gap is the guard band where a real analogue low-pass filter can roll off from passband to stopband. In practice engineers often sample well above the Nyquist rate, both to make the anti-alias filter easier and to leave room for oversampling and digital filtering.

- **Why does this work?:** At f sub s equals two B the replicas touch, leaving no guard band. A sine exactly at frequency B and sampled at phase zero has samples sin of pi n, which are all zero, so the samples cannot distinguish it from zero.
- **Example:** Audio up to twenty kilohertz is sampled at forty-four point one kilohertz, slightly above the forty kilohertz Nyquist rate, leaving a guard band for practical anti-alias filters.

## [05:24] Aliasing and folding a tone  
`rigor` · 208 words · est. 83 s
*Concepts:* aliasing, nyquist-criterion
*Visual equation:* `f_a = |f_0 - k f_s|, \qquad k = \operatorname{round}(f_0/f_s)`
*Interactive visual:* `InteractiveEquation`

For a single real sinusoid, the algebra of aliasing is short. The samples of a sine at frequency f zero are sine of two pi times f zero over f sub s times n plus phase. Adding an integer multiple of two pi to the phase after each step does not change the samples, so f zero is indistinguishable from f zero plus or minus k times f sub s for any integer k. Negative frequencies are indistinguishable in magnitude from positive ones because sine is odd. To report the alias inside the band from zero to f sub s over two, choose the integer k nearest to f zero over f sub s and take the absolute value of f zero minus k f sub s. This single formula covers every Nyquist zone. Seven kilohertz at eight kilohertz folds to one kilohertz. Thirteen kilohertz at sixteen folds to three. Twenty kilohertz at twelve has nearest multiple twenty-four, so the alias is four kilohertz. At the default slider values, seven kilohertz sampled at eight kilohertz, the widget shows a Nyquist rate of fourteen kilohertz, a folding frequency of four kilohertz, and an alias at one kilohertz. Raise the sampling rate above fourteen kilohertz and the tone is resolved.

- **Notation:** The folding frequency is f sub s over two. Any frequency above it is folded into the interval from zero to f sub s over two by subtracting the nearest integer multiple of f sub s.
- **Example:** Seven kilohertz sampled at eight kilohertz folds to one kilohertz because the nearest multiple of eight is eight. Seven kilohertz sampled at sixteen kilohertz is preserved because it lies below the eight kilohertz folding frequency.

## [06:47] Worked example: a six kilohertz tone sampled at eight kilohertz  
`example` · 286 words · est. 114 s
*Concepts:* aliasing
*Visual equation:* `\sin(2\pi\cdot 6000\,n/8000) = -\sin(2\pi\cdot 2000\,n/8000)`

Let us work a concrete example. A continuous signal is a sine at six kilohertz, and the sampling rate is eight kilohertz. The folding frequency is four kilohertz, so the six kilohertz tone is above it and aliasing occurs. The Nyquist rate of the tone is twelve kilohertz, which exceeds the actual sampling rate. Now fold it. The nearest multiple of the sampling rate eight kilohertz is eight kilohertz itself, with k equal to one, so the alias frequency is the absolute difference between six and eight, which is two kilohertz. Check the phase by substituting the sample times. At sample n, the sine argument is two pi times six thousand times n divided by eight thousand, which simplifies to three pi n over two. Writing that as two pi n minus pi n over two and using the identity sine of two pi n minus theta equals minus sine theta gives minus sine of pi n over two. But pi n over two is exactly two pi times two thousand times n divided by eight thousand. So the samples of the six kilohertz sine are identical to the samples of a negative two kilohertz sine. The sign inversion comes from subtracting a multiple of the sampling rate that is larger than the tone frequency, which places the folded frequency on the negative-frequency side. A cosine would keep its sign. Reconstruction from these samples produces the two kilohertz tone, not six. To preserve six kilohertz we need a sampling rate above twelve kilohertz; at sixteen kilohertz the tone is below the eight kilohertz folding frequency and survives. In a real eight kilohertz system, an analogue low-pass filter before the sampler must attenuate everything above four kilohertz.

- **Example:** Sampling a six kilohertz sine at eight kilohertz gives the same samples as a negative two kilohertz sine. To preserve the six kilohertz tone we need a sampling rate above twelve kilohertz.

## [08:42] Higher sampling rate does not always mean finer resolution  
`misconception` · 205 words · est. 82 s
*Concepts:* time-bandwidth-uncertainty
*Visual equation:* `\Delta f = \frac{f_s}{N} = \frac{1}{T}`

A common misconception is that sampling faster always improves frequency resolution, and that zero-padding an FFT makes it possible to separate closer tones. Neither is true. For a record of N samples taken at rate f sub s, the frequency-bin spacing is f sub s divided by N, which equals one over the record duration T. Resolution is set by how long you observe, not by how rapidly you sample within that interval. Raising the sampling rate while keeping the number of samples fixed shortens the record, so the bins get farther apart, not closer. Zero-padding appends zeros to the same record. It increases the number of points in the discrete Fourier transform, but those extra points are samples of the same underlying continuous spectrum, interpolated more densely. Zero-padding smooths the display and helps locate the peak of a single tone; it does not narrow the main lobe caused by the finite window, and it cannot separate two tones that were closer than the record duration allows. To resolve closer tones you need a longer observation, or a different estimator with stronger assumptions. The uncertainty between time duration and frequency spread is a property of the Fourier transform, not a quirk of the FFT algorithm.

- **Why does this work?:** Resolution is set by observation duration T equals N over f sub s. Increasing N at fixed f sub s lengthens the record and sharpens resolution. Increasing f sub s at fixed N shortens the record and coarsens resolution.
- **Example:** Eight kilohertz for two thousand samples lasts a quarter second, so bins are four hertz apart. Zero-padding to ten thousand samples keeps the same quarter-second duration and the same four-hertz resolution, but samples the spectrum more finely.

## [10:04] Reconstruction: sinc interpolation and the ideal low-pass filter  
`rigor` · 318 words · est. 127 s
*Concepts:* sinc-reconstruction
*Visual equation:* `x(t) = \sum_{n=-\infty}^{\infty} x[n]\,\operatorname{sinc}(t/T_s - n)`
*Interactive visual:* `InteractiveEquation`

When the sampling rate exceeds twice the bandwidth, reconstruction is an ideal low-pass filter applied to the sampled spectrum. The filter has gain T sub s between minus f sub s over two and plus f sub s over two, and zero outside. Multiplying the sampled spectrum by that rectangle isolates the baseband copy and cancels the one-over-T-sub-s scaling. What does that filter look like in time? The inverse Fourier transform of a rectangle of width f sub s and height T sub s is the sinc function, where sinc of u is sine of pi u divided by pi u. Filtering is convolution, and the sampled signal is a sum of impulses weighted by the sample values. Convolving a shifted sinc with each impulse gives a sum of sinc kernels centred at the sampling instants, each multiplied by its sample value. That is the Whittaker and Shannon interpolation formula. It has two remarkable properties. At each sample instant, all the sinc kernels vanish except the one centred there, so the formula passes through every sample exactly. Between samples, the alternating tails of the kernels add and cancel to produce the unique bandlimited curve through the points. The kernel is not causal and extends forever in both directions, and the ideal rectangle has an infinitely sharp cutoff. Real digital-to-analogue converters instead hold each sample constant for a period and then apply a modest analogue smoothing filter. Holding creates a sinc-shaped frequency response and images at multiples of the sampling rate, but if the sampling rate is comfortably above Nyquist, those images are far above the signal band and easy to filter. The interactive equation sums a finite number of sinc terms around the evaluation point. At integer time the error is essentially zero; between samples the error shrinks as you add more terms, more slowly when the tone approaches the Nyquist limit of one half cycle per sample.

- **Proof:** Transform the rectangular low-pass filter of gain T sub s and cutoff f sub s over two. Its inverse transform is the sinc kernel. Multiplying in frequency is convolution in time, so the output is a sum of shifted sinc kernels weighted by the sample values.
- **Notation:** The sinc function is sine of pi u divided by pi u. It equals one at zero and zero at every other integer.

## [12:11] Approximately time-limited signals and the uncertainty trade-off  
`intuition` · 245 words · est. 98 s
*Concepts:* time-bandwidth-uncertainty

The reconstruction formula sums sinc kernels from minus infinity to plus infinity. That means an ideally bandlimited signal generally lasts forever in time. Conversely, a signal that is strictly zero outside a finite interval, such as a pulse that ends exactly at one millisecond, has edges that require arbitrarily high frequencies, so it is never strictly bandlimited. This is not a defect of our tools; it is a theorem of Fourier analysis. A time-limited square-integrable signal has a Fourier transform that is analytic, and a nonzero analytic function cannot vanish on an interval, so the transform cannot be confined to a finite frequency band. Quantitatively, a Gaussian pulse satisfies an uncertainty relation: the product of its time standard deviation and its frequency standard deviation in hertz is at least one over four pi, with equality for a Gaussian. A rectangular pulse of duration tau has first spectral zeros at one over tau, so a one-millisecond pulse needs about a kilohertz of bandwidth for its main lobe. In practice, every measurement is approximately time-limited: most of its energy lies in a finite record, and its spectrum is approximately confined to a band. The finite record length T sets the frequency resolution, the bin spacing is one over T, and the choice of window trades sidelobe leakage against main-lobe width. Prolate spheroidal wave functions are the mathematically optimal compromise, concentrating the largest possible fraction of energy in both a finite time interval and a finite frequency band.

- **Why does this work?:** Time limiting multiplies by a window, which convolves the spectrum with a sinc and spreads it to all frequencies. Bandlimiting multiplies the spectrum by a rectangle, which convolves the time signal with a sinc and spreads it forever in time. Both cannot be strict unless the signal is zero.
- **Example:** A one-millisecond rectangular pulse has its first spectral zero at one kilohertz. A one-second record has a nominal resolution of one hertz, but only with a window smooth enough to control leakage.

## [13:49] The theorem in converters, software radio, and imaging  
`research` · 218 words · est. 87 s
*Concepts:* aliasing, nyquist-criterion, time-bandwidth-uncertainty
*Interactive visual:* `Why`

The sampling theorem is not only a classroom result. In analogue-to-digital converters, oversampling pushes the first spectral image far above the signal band, so a simple low-order analogue anti-alias filter is enough, and digital filtering after sampling can average noise and decimate to the final rate. Delta-sigma converters add noise shaping and digital filtering to this idea and achieve very high resolution. Software-defined radio goes the other way and uses aliasing on purpose. A high-frequency carrier with a narrow information band can be sampled at a rate comparable to its bandwidth rather than twice its carrier frequency. The spectral-replication equation then tells the designer which Nyquist zone to choose so that the desired band lands at a convenient intermediate frequency and unwanted bands do not fold into it. Magnetic-resonance imaging samples spatial frequencies in k-space; the finite extent of the sampled region sets spatial resolution and causes truncation ringing, exactly the finite-record story in two spatial dimensions. Compressed sensing relaxes the universal Nyquist requirement by assuming the signal is sparse in some basis and using nonlinear recovery, but it trades universal guarantees for structure and still has finite-record resolution limits. Jitter in the sampling clock and quantisation in amplitude add their own noise floors, which is why clock purity and converter architecture matter so much at high frequencies.

- **AI / research connection:** Software-defined radio uses bandpass sampling to place a high-frequency carrier in a chosen Nyquist zone and digitise it directly. Oversampled converters trade speed for filter simplicity and signal-to-noise ratio by pushing images far away and filtering digitally. Compressed sensing samples below the Nyquist rate when signals are sparse in a suitable basis, and magnetic-resonance imaging samples a finite region of k-space, where truncation causes ringing and limits spatial resolution.

## [15:16] Active recall: folding a seven kilohertz tone  
`recall` · 24 words · est. 10 s
*Concepts:* aliasing, nyquist-criterion

**Question:** A seven kilohertz tone is sampled at twelve kilohertz. What alias frequency appears, and what is the Nyquist rate of the tone?

*Model answer (revealed after the thinking pause):* The Nyquist rate is twice seven, or fourteen kilohertz, so sampling at twelve aliases the tone. The folding frequency is six kilohertz. The nearest multiple of twelve to seven is twelve, so the alias is the absolute difference, five kilohertz.

## [15:26] Answer: five kilohertz alias, fourteen kilohertz Nyquist rate  
`recall` · 76 words · est. 30 s
*Concepts:* aliasing

Answer. The Nyquist rate is two times seven kilohertz, which is fourteen kilohertz. Since twelve is less than fourteen, the tone aliases. The folding frequency is half of twelve, which is six kilohertz. With k equal to the nearest integer to seven over twelve, namely one, the alias frequency is the absolute value of seven minus twelve, which is five kilohertz. Notice that five lies safely below the six kilohertz folding frequency, as every alias must.

## [15:56] Active recall: conditions and reconstruction  
`recall` · 24 words · est. 10 s
*Concepts:* nyquist-criterion, sinc-reconstruction

**Question:** State the sampling theorem condition, describe ideal reconstruction in words, and explain why sampling at exactly twice the bandwidth is not sufficient.

*Model answer (revealed after the thinking pause):* A signal bandlimited to B is recoverable when the sampling rate exceeds two B. Ideal reconstruction low-pass filters the samples at f sub s over two, equivalent in time to summing sinc kernels centred on each sample. At f sub s equal to two B, a sine of frequency B sampled at phase zero yields all zero samples, so the boundary fails.

## [16:06] Answer: strict inequality and sinc summation  
`recall` · 125 words · est. 50 s
*Concepts:* nyquist-criterion, sinc-reconstruction

Answer. The signal must have no energy above B and the sampling rate must be strictly greater than two B. Sampling replicates the spectrum at integer multiples of the sampling rate, and when the rate exceeds two B the copies are disjoint. An ideal low-pass filter with cutoff f sub s over two keeps only the baseband copy. In the time domain that filter is convolution with a sinc kernel, giving each sample a shifted sinc pulse weighted by the sample value. At exactly two B the copies touch and there is no guard band; a sine at frequency B with zero phase samples to all zeros, so reconstruction cannot distinguish it from zero. That is why the strict inequality is part of the theorem.

## [16:56] Synthesis: replication, folding, interpolation, and finite records  
`synthesis` · 180 words · est. 72 s
*Concepts:* ideal-sampling, spectrum-replication, nyquist-criterion, aliasing, sinc-reconstruction, time-bandwidth-uncertainty
*Visual equation:* `X_s(f) = \frac{1}{T_s}\sum_k X(f-k f_s), \quad x(t) = \sum_n x[n]\operatorname{sinc}(t/T_s - n), \quad \Delta f = \frac{1}{T}`

Let us bring the lecture together. Sampling multiplies the signal by an impulse train, which replicates the spectrum at integer multiples of the sampling rate. When the sampling rate exceeds twice the bandwidth, the replicas are disjoint and an ideal low-pass filter recovers the baseband. In time, that filter is sinc interpolation, a sum of shifted sinc kernels weighted by the sample values. When the rate is too low, replicas overlap and tones above half the sampling rate fold to an alias frequency given by the distance to the nearest multiple of the sampling rate. Real sines can also flip sign when the nearest multiple of the sampling rate lies above the tone frequency. At exactly twice the bandwidth the boundary is unsafe because a band-edge sine can sample to all zeros. Finally, finite records cannot be both strictly bandlimited and strictly time-limited. Observation duration fixes frequency resolution at one over T, zero padding only interpolates the spectrum, and windowing trades leakage against main-lobe width. Those four ideas, replication, folding, interpolation, and finite-record uncertainty, are the whole lecture in miniature.

- **Prerequisites:** Make sure you can explain why sampling replicates the spectrum, why the replicas are disjoint when f sub s exceeds two B, and why a finite record has resolution one over its duration.

## [18:08] Revision: six sentences  
`revision` · 137 words · est. 55 s
*Concepts:* nyquist-criterion, aliasing, sinc-reconstruction, time-bandwidth-uncertainty

Revision. One: ideal sampling multiplies by an impulse train and replicates the spectrum at multiples of the sampling rate. Two: exact reconstruction of a signal bandlimited to B requires the sampling rate to be strictly greater than two B. Three: a frequency above half the sampling rate folds to the absolute difference from the nearest multiple of the sampling rate, and a real sine can flip sign. Four: ideal reconstruction is a low-pass filter with cutoff half the sampling rate, equivalent to sinc interpolation through the samples. Five: finite-record frequency resolution is the sampling rate divided by the number of samples, which equals one over the record duration, and zero padding does not improve it. Six: no nonzero signal can be both strictly bandlimited and strictly time-limited, so practical sampling trades guard bands, windows, and record length.
