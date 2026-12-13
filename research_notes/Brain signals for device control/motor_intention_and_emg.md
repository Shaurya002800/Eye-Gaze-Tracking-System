# Motor intention, voluntary finger movement, and surface EMG as a computer-control input (state of knowledge, November 2026)

Reading conventions used throughout:

- **[PR]** peer-reviewed publication. **[PP]** preprint, not peer reviewed. **[CO]** company statement, blog, product page or press coverage of a company claim. **[TH]** thesis.
- **[BK]** = stated from the researcher's background knowledge and attributed to the canonical source, but that source was *not re-opened in this session*. Treat [BK] numbers as "very likely right, verify before quoting in a final report".
- **[SNIP]** = taken from a search-result excerpt rather than a full read of the page; the number is as reported in the excerpt, and the page was not read end to end.
- The Nature 2025 paper was read in full text through a reader mirror of the nature.com page (nature.com itself redirected to a login); the January 2026 bioRxiv preprint on tetraplegia was read directly from the PDF.

---

## 1. Sequence and timing of a voluntary finger movement (planning, readiness potential, mu/beta desynchronisation, corticospinal conduction, motor units, EMG onset, movement)

### Takeaway
For a self-paced finger movement, slow EEG signs of preparation start 1–2 s before the muscle fires (early readiness potential and mu/beta desynchronisation), a lateralised late component starts about 0.4 s before, motor cortex excitability rises about 80–100 ms before EMG onset, the final cortex-to-hand-muscle conduction takes roughly 20–25 ms, and visible force or movement follows EMG onset by roughly 30–100 ms (around 40–60 ms in finger/hand studies). EMG is therefore the earliest *reliable single-trial* signal of an actual finger action and precedes the movement itself; EEG precedes EMG on average but is far weaker on a single trial.

### Cited Findings
- **Early readiness potential (Bereitschaftspotential, BP).** The first component "starts about 2 s prior to movement onset and is bilateral symmetrically distributed with a maximum over the supplementary motor area"; the second component begins about 0.4 s before movement and is lateralised over the contralateral primary motor cortex (citing Shibasaki et al. 1980; Shibasaki and Hallett 2006). [PR, review] — [Guggisberg & Mottaz 2013, Frontiers in Human Neuroscience](https://www.frontiersin.org/articles/10.3389/fnhum.2013.00385/full)
- Shibasaki's own later review describes the slow potential as starting 1–1.5 s before movement onset, i.e. shorter than the 2 s figure quoted elsewhere; sources differ on early-BP onset (ranges of 2 s, 1–1.5 s, about 850 ms, and 400–700 ms all appear, depending on task, pacing and how onset is defined). [PR, SNIP] — [Shibasaki 2012, Clinical Neurophysiology (Kyoto repository copy)](https://repository.kulib.kyoto-u.ac.jp/dspace/bitstream/2433/153025/1/j.clinph.2011.07.042.pdf); [Guggisberg & Mottaz 2013](https://www.frontiersin.org/articles/10.3389/fnhum.2013.00385/full)
- Canonical statement of the two BP phases: early BP begins about 2 s before movement onset in pre-SMA/SMA bilaterally; late BP (steeper slope) begins about 400 ms before onset over contralateral M1 and lateral premotor cortex; a "motor potential" occurs in the last 50–100 ms. [PR, BK] — [Shibasaki & Hallett 2006, "What is the Bereitschaftspotential?", Clin Neurophysiol](https://doi.org/10.1016/j.clinph.2006.04.025)
- **Conscious intention.** In Libet-type experiments the reported time of the "urge to move" (W) is about 200 ms before EMG onset, i.e. long after the RP begins; the interpretation of the RP as a "decision" signal is disputed. [PR, BK] — [Libet et al. 1983, Brain](https://doi.org/10.1093/brain/106.3.623); discussion in [Guggisberg & Mottaz 2013](https://www.frontiersin.org/articles/10.3389/fnhum.2013.00385/full)
- The RP may partly be an averaging artefact of slow stochastic fluctuations crossing a threshold (accumulator model), which is one reason it is hard to use as a single-trial "intention detector". [PR, BK] — [Schurger, Sitt & Dehaene 2012, PNAS](https://doi.org/10.1073/pnas.1210467109)
- **Mu/beta event-related desynchronisation (ERD).** Mu (about 8–13 Hz) and beta (about 13–30 Hz) power over sensorimotor cortex starts to fall roughly 1.5–2 s before a self-paced movement, first contralaterally, becoming bilateral around execution; beta power rebounds (ERS) within about 1 s after the movement ends. [PR, BK] — [Pfurtscheller & Lopes da Silva 1999, Clin Neurophysiol](https://doi.org/10.1016/S1388-2457(99)00141-8). A search excerpt gives the same 1.5–2 s pre-movement build-up, citing Pfurtscheller & Aranibar 1979. [SNIP] — [Tilburg University repository document on ERD timing](https://repository.tilburguniversity.edu/server/api/core/bitstreams/17a6139a-9ddd-4646-9f7d-7f038f4e5b71/content)
- **Motor cortex excitability just before EMG.** TMS studies show corticospinal excitability rising from about 80 ms before EMG onset in simple reaction-time movements and about 100 ms before EMG onset in self-paced movements. [PR, SNIP] — [Chen & Hallett, "The time course of changes in motor cortex excitability associated with voluntary movement", Can J Neurol Sci](https://www.cambridge.org/core/journals/canadian-journal-of-neurological-sciences/article/time-course-of-changes-in-motor-cortex-excitability-associated-with-voluntary-movement/9C539DA940976579CFF5F06F6A6EDC70)
- **Beta phase and command release.** A recent EEG/EMG study estimated the moment of motor-command release by subtracting corticomuscular transmission latency from EMG onset and found commands were preferentially released at 120–140° of the contralateral beta cycle (but uniformly across the mu cycle). [PR, SNIP] — [PMC9302459](https://pmc.ncbi.nlm.nih.gov/articles/PMC9302459)
- **Corticospinal conduction.** Normative motor-evoked-potential data for the first dorsal interosseous (FDI, an index-finger muscle) exist from a 587-person cohort, with cortical latency, peripheral and central motor conduction time (CMCT) tabulated by height, age and sex; latency lengthens with height. [PR] — [Cantone et al. 2023, Frontiers in Human Neuroscience](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2023.1152204/text). Typical values: cortex-to-hand-muscle MEP latency roughly 20–25 ms, of which CMCT is roughly 5–8 ms and the remainder is peripheral nerve conduction plus neuromuscular transmission. [BK — exact normative limits are in the supplementary tables of Cantone et al., which were not extracted]
- **Electromechanical delay (EMD: EMG onset to force/movement onset).** Classic measurement in elbow flexors: about 50 ms (range across conditions roughly 30–100 ms in the wider literature). [PR, BK] — [Cavanagh & Komi 1979, Eur J Appl Physiol](https://doi.org/10.1007/BF00431022)
- In index-finger/extensor work, surface EMG–force cross-correlation peaks at an EMG-leads-force lag of about 50 ms. [PR, SNIP] — [Journal of NeuroEngineering and Rehabilitation 2014, 11:122](https://jneuroengrehab.biomedcentral.com/articles/10.1186/1743-0003-11-122/figures/6)
- A finger-kinematics modelling study fitted an EMD parameter of 39.6–75 ms (mean 42 ms). [PR, SNIP — which of the returned pages this came from was not individually confirmed] — [candidate source: PMC2818458](https://pmc.ncbi.nlm.nih.gov/articles/PMC2818458)
- The delay between neural drive to the muscle and force ("neuromechanical delay") in FDI and tibialis anterior is not a constant: it depends on the muscle and is modulated over a wide range by the central nervous system (e.g. with contraction speed). [PR, SNIP] — [Del Vecchio et al., "Central nervous system modulates the neuromechanical delay…"](https://typeset.io/pdf/central-nervous-system-modulates-the-neuromechanical-delay-32dxokqn90.pdf)
- **Single-trial EEG detection of movement intention** (relevant to "pre-empting" a click): using the initial negative phase of movement-related cortical potentials (MRCPs) from multi-channel scalp EEG with an optimised spatial filter, self-paced movement execution was detected in 15 healthy subjects with a true-positive rate of 82.5 ± 7.8% at a latency of −66.6 ± 121 ms (the abstract does not define the sign; it most likely means on average about 67 ms *before* movement onset, with a spread larger than the mean). [PR, abstract verified] — [Niazi et al. 2011, J Neural Eng (Göttingen record)](https://publications.goettingen-research-online.de/ID-21451)
- Later work from the same group with a different paradigm and template matching reported lower single-trial rates: 61 ± 6.5% for right-hand movement and 63.5 ± 5.9% for foot movement under random cueing (8 healthy subjects), higher with predictable cues. [PR] — [Aliakbaryhosseinabadi et al. 2015, Frontiers in Neuroscience](https://www.frontiersin.org/articles/10.3389/fnins.2015.00527/text)
- In the Meta wristband work, label timing implies EMG-based gesture events are detected within a window of −50 to +250 ms around the labelled gesture time (labels were shifted 100 ms later to give the network context); latency relative to movement onset is not separately quantified. [PR] — [Kaifosh, Reardon et al. 2025, Nature 645:702–711](https://www.nature.com/articles/s41586-025-09255-w)

### Inferences
- Working timeline for a self-paced index-finger press, with t = 0 at EMG onset (composite of the sources above; each row inherits its source's uncertainty):

  | Event | Approximate time relative to EMG onset | Measurable non-invasively? |
  |---|---|---|
  | Early BP, start of mu/beta ERD | −2000 to −1000 ms | EEG, only clearly visible after averaging tens of trials |
  | Late (lateralised) BP | about −400 ms | EEG, weak on single trials |
  | Reported conscious "urge" (W) | about −200 ms | Self-report only |
  | Rise in M1 excitability | −100 to −80 ms | TMS (lab only) |
  | Final cortical command leaves M1 | about −25 to −20 ms | Inferred from MEP latency |
  | Motor-unit action potentials reach the muscle fibres = **EMG onset** | 0 | Surface EMG, single-trial, microvolt level |
  | Force / visible movement / switch closure | about +30 to +100 ms (finger studies cluster around +40 to +60 ms) | Accelerometer, force sensor, camera, button |
  | Beta rebound | +500 to +1000 ms after movement ends | EEG |

- EMG gives a "free" head start of tens of milliseconds over any movement-based sensor (button, IMU ring, camera) and does not require the finger to move at all. EEG gives a much earlier but much noisier head start; in a cue-driven or dwell-style interface it is realistic to use EEG as a *prior* (is the user preparing to act in the next second?) rather than as the trigger.
- For cued (reaction-time) actions the preparatory EEG window is compressed: excitability changes begin about 80 ms before EMG rather than hundreds of milliseconds, so EEG "pre-emption" is mainly a property of self-paced actions.
- EMD is variable (muscle, contraction speed, fatigue, tendon slack), so a fixed offset should not be hard-coded when aligning EMG with a movement sensor; it should be estimated per user.

### Gaps
- No single study was found that reports, in the same finger-movement paradigm, ERD onset latency, BP onset, EMG onset and movement onset together; the timeline above is a composite.
- Exact normative FDI MEP latency and CMCT values (ms) were not extracted from the Cantone et al. supplementary tables.
- A direct, peer-reviewed EMD value specifically for index-finger flexion/abduction measured by onset (not model fit or cross-correlation) was not located.
- The Niazi et al. figures come from the abstract; the stroke-patient and imagined-movement rates (which are lower) and the false-positive rate per minute were not extracted. More recent (2023–2026) low-channel-count, dry-electrode single-trial figures were not searched.

---

## 2. What surface EMG is physically, where to put electrodes, distinguishing fingers and single motor units, and single-click detection accuracy

### Takeaway
Surface EMG is the summed skin-surface voltage of motor-unit action potentials: microvolts to a few millivolts, with useful energy between roughly 10–20 Hz and 500 Hz, so it needs about 1–2 kHz sampling and a low-noise differential front end. A single "click" from one finger is among the easiest things to detect: research-grade wrist systems reach above 90% cross-user accuracy without calibration, and simple threshold detectors with Teager–Kaiser conditioning reach about 90% sensitivity and precision, but false activations during everyday movement are the less-reported and harder number.

### Cited Findings
**Signal properties**
- Amplitude: 0–10 mV peak-to-peak, or 0–1.5 mV RMS; usable energy 0–500 Hz with dominant energy at 50–150 Hz. [Educational/technical primer by De Luca, widely cited] — [De Luca, "Surface Electromyography: Detection and Recording" (Delsys / Boston University NMRC copy)](https://www.bu.edu/nmrc/files/2010/06/103.pdf)
- Surface EMG typically contains energy from 10 to 500 Hz; sampling rate should be at least 2.5–3 times the highest frequency present (so about 1–1.5 kHz or more); an anti-aliasing low-pass below half the sampling rate is required. [Consensus glossary] — [ISEK CEDE project glossary](https://cede.isek.org/glossary/)
- SENIAM-derived recommendation for the high-pass corner is 10–20 Hz (removes motion artefact and baseline drift); notch filters at mains frequency are discouraged where alternatives exist because they remove signal. [SNIP, secondary sources] — [Clancy et al., "Sampling, noise-reduction and amplitude estimation issues in surface electromyography"](https://users.wpi.edu/~ted/abstracts/j02jek.htm); [De Luca primer](https://www.bu.edu/nmrc/files/2010/06/103.pdf)
- Research-grade wrist hardware for comparison: Meta's sEMG research device has 48 dry electrode pins forming 16 bipolar channels around the wrist, samples at 2 kHz, has a 2.46 µVrms noise floor, an analogue pass-band of 20–850 Hz, Bluetooth streaming, over 4 h battery, four band sizes with 10.6–15 mm inter-electrode spacing, and is put on in a few seconds without gel or skin preparation. [PR] — [Kaifosh, Reardon et al. 2025, Nature](https://www.nature.com/articles/s41586-025-09255-w)
- Low-cost comparison point: the discontinued Thalmic Myo armband (8 dry bipolar channels, 200 Hz sampling) is used in Ninapro DB5 and was shown to give hand-movement classification comparable to much more expensive setups despite sampling below the EMG band's Nyquist rate. [PR, BK] — [Pizzolato et al. 2017, PLoS ONE](https://doi.org/10.1371/journal.pone.0186132); DB5 hardware listing at [Ninapro](https://ninapro.hevs.ch)

**Electrode placement for finger and wrist muscles**
- A PC-mouse-click protocol has been run with dry sEMG electrodes placed over the dorsal interossei of the hand (the FDI is the index-finger abductor/flexion synergist in the web between thumb and index), treating click detection as an EMG onset-detection problem. [TH] — [Chopra, University of Waterloo thesis](https://uwspace.uwaterloo.ca/bitstream/10012/16737/3/Chopra_Tushar.pdf)
- Wrist placement works because the tendons and distal muscle bellies of the extrinsic finger flexors and extensors pass under the band; Meta's device records there, and in the tetraplegia study the same band was tried at several positions from the ulnar head to the lateral epicondyle, with the best site per person ending up at 37–68% of forearm length (i.e. mid-forearm rather than at the wrist for most participants with paralysis). [PR; PP] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w); [Despradel Rumaldo, Murphy, Borda, Marshall et al. 2026, bioRxiv](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
- In tetraplegic individuals, high-density surface EMG decomposition yielded on average 41.25 motor units from the forearm and 30 from the wrist, i.e. the wrist carries fewer but still many decodable units. [PR, SNIP] — [FAU publication record, 2025](https://cris.fau.de/publications/339589798)

**Distinguishing fingers and single motor units**
- The Meta generic model separates nine discrete events without per-user calibration: index press, index release, middle press, middle release, thumb tap, and thumb swipes left/right/up/down. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- The Nature paper shows "putative" motor-unit action potential (MUAP) waveforms in the wrist recordings and compares them with what the network's first convolutional layer learns, but it does not cluster them into units and does not claim single-motor-unit decoding. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- Real-time single-motor-unit detection from the same 16-channel wristband has been demonstrated in people with tetraplegia: a per-session calibration builds a catalogue of MUAP templates, and one selected unit drives a click (a single MUAP triggers "click"; 200 ms without firing triggers "release"). [PP] — [bioRxiv 2026](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
- With a forearm high-density sleeve, motor-unit firing rates predicted the attempted digit in a person with motor-complete spinal cord injury 88 ± 24% of the time; offline median classification accuracy was 76% from EMG RMS and 76.5% from motor-unit firing rates. [PR] — [Ting et al. 2021, J Neurophysiol (PMC8715052)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8715052)
- General principle: decomposition of multi-channel surface EMG recovers the discharge times of individual motor neurons ("neural drive"), an alternative to amplitude features for control. [PR, BK] — [Farina et al. 2014, IEEE TNSRE](https://doi.org/10.1109/TNSRE.2014.2305111)

**Accuracy for a single click-like gesture**
- Generic (no calibration) discrete-gesture decoder, closed loop, naive users (n = 24): 0.88 gesture detections per second on a prompted task, versus 1.45 completions per second with a Nintendo Joy-Con controller; offline classification accuracy above 90% for held-out participants. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- Single-motor-unit click in tetraplegia (n = 7): click sensitivity 92.9% (95% CI 89.9–95.6%); mean cue-to-click latency 543 ms across sessions, improving from 629 ms in session 1 to 434 ms in session 4, which was faster than the same people tapping a tablet touchscreen (510 ms); but the full click–hold–release sequence succeeded on only 52.9% of trials because the firing rate dropped during the hold on 26.9% of trials. [PP] — [bioRxiv 2026](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
- Threshold-type onset detection: conditioning with the Teager–Kaiser energy operator (TKEO) reduced onset-time error from 229 ± 356 ms to 40 ± 99 ms and improved accuracy regardless of signal-to-noise ratio. [PR] — [Solnik et al., "Teager–Kaiser Operator improves the accuracy of EMG onset detection independent of signal-to-noise ratio"](https://thescholarship.ecu.edu/items/ecaceb10-8b2d-4f77-848b-f0723079d3c4)
- A constant-false-alarm-rate (CFAR) detector on a TKEO feature gave 91% sensitivity and 93% precision at a feature SNR of 14.48 dB in an occupational-exoskeleton comparison of onset detectors. [PR conference, SNIP] — [SciTePress 2022 paper](https://www.scitepress.org/Papers/2022/109765/109765.pdf)
- Adaptive double-threshold/CFAR detectors hold the false-detection rate constant as baseline noise changes, and have been built for low-latency onset *and* termination detection. [PR, SNIP] — [Tampere University postprint, "Low-latency EMG onset and termination detection for facial pacing"](https://trepo.tuni.fi/bitstream/10024/129165/1/Low_latency_EMG_Onset_and_Termination_Detection_for_Facial_Pacing_postprint.pdf)
- Conventional real-time onset detection cannot achieve latency below about 10 ms (window length and filtering set a floor). [TH, SNIP] — [Chopra thesis](https://uwspace.uwaterloo.ca/bitstream/10012/16737/3/Chopra_Tushar.pdf)
- A binary "yes/no" EMG switch from small eyebrow-area contractions reached about 87% accuracy in 19 healthy volunteers. [PP, SNIP] — [engrXiv preprint](https://engrxiv.org/preprint/download/6892/11250/9566)

**Prior art for "gaze points, EMG clicks"**
- "Gaze beats mouse" (CHI 2008 extended abstract, pilot with 5 participants, ISO 9241-9 / Fitts' law task): gaze pointing was faster than mouse pointing at a similar error rate, and selection by a facial-EMG switch performed comparably to a mouse button. [PR, pilot] — [Mateo, San Agustin & Hansen 2008 (ITU Copenhagen record)](https://pure.itu.dk/en/publications/gaze-beats-mouse-hands-free-selection-by-combining-gaze-and-emg/)
- An integrated eye-gaze-tracking plus facial-EMG cursor system was compared with gaze alone and a standard mouse in two point-and-click experiments (JRRD 2008). [PR, SNIP] — [Chin et al., Florida International University](https://digitalcommons.fiu.edu/record/8911/files/FIDC001124_Chin_et.al.pdf)
- The COGAIN network's review states that combining video eye tracking with muscle-activity detection can solve the "Midas touch" problem (unintended selection by looking) for users who have difficulty with blink or dwell selection, and cites Partala et al. 2001 as finding shorter completion times for gaze + EMG than for a mouse. [Project report] — [COGAIN deliverable D4.9](https://www.wiki.cogain.info/images/d/d1/COGAIN-D4.9.pdf)
- For contrast, replacing the EMG click with a motor-imagery EEG click in a gaze-pointing interface gave, at best, a throughput of 0.59 bits/s, a selection time of 2,650 ms and a 14.6% error rate. [PR] — [Hou et al. 2020, ETRA](https://www.yorku.ca/mack/etra2020.pdf)

### Inferences
- For a one-finger click, a single differential channel over the FDI (hand) or over the index flexor/extensor at the forearm, sampled at 1 kHz or more with a 20 Hz high-pass, TKEO conditioning and an adaptive threshold, is a defensible minimum design; reported sensitivities and precisions cluster around 90% for this class of detector. Reaching the higher reliability of a physical button will depend mostly on rejecting false activations from other hand use, which calls for either more channels (to tell the click muscle from its neighbours) or a second modality (gaze, IMU, EEG) as a gate.
- Gaze-for-pointing plus EMG-for-clicking is an established combination (2001–2008 studies, mostly facial EMG, small samples) that matched mouse-button selection; an EEG motor-imagery click in the same role is roughly an order of magnitude slower per selection (2.65 s) and wrong about one time in seven. This supports using EMG as the primary click and EEG as a supplementary or fallback signal, not the reverse.
- The single-MUAP click in the tetraplegia preprint shows that the detection floor is one motor unit; with a 2.46 µVrms noise floor this is feasible on research hardware, whereas hobby-grade front ends with tens of microvolts of noise will only see multi-unit bursts.
- The 52.9% sequence success versus 92.9% click sensitivity is a design warning: *momentary* clicks are far more reliable than *sustained* holds, so a low-cost interface should prefer click and double-click over click-and-hold (dwell or drag should be assigned to gaze instead).

### Gaps
- False-activation rate per hour of ordinary activity for a single-finger EMG click was not found in any peer-reviewed source, including the Nature paper (which reports confusion and first-hit metrics on prompted tasks, not free-living false positives).
- The numerical "first-hit probability" and per-gesture error rates in the Nature paper were not extracted (they are in figures).
- The accuracy and latency numbers of the Waterloo click thesis were not read.
- No source was found comparing a hand-mounted (FDI) electrode against a wrist band for the same click task.

---

## 3. Meta / CTRL-labs: the 2025 Nature paper and the consumer Neural Band

### Takeaway
The peer-reviewed result is that sEMG decoders trained on thousands of people work on new people with no calibration: about 0.66 target acquisitions/s for wrist cursor control, 0.88 discrete gestures/s, and 20.9 words per minute for handwriting, with error falling as a power law in the number of training participants and model size. The consumer Neural Band (shipping since 30 September 2025 with the Ray-Ban Display glasses) productises a subset of this; its performance figures are company claims, and neither the paper nor the product was validated on people with motor impairments.

### Cited Findings
**Peer-reviewed (Nature 645:702–711, published 2025; CTRL-labs at Reality Labs, corresponding authors Kaifosh and Reardon)**
- Training participants per task: 162 for wrist control (96 of whom recorded two sessions), 4,900 for discrete gestures, and 6,627 for handwriting. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w) (Note: the extraction also showed "6,527" for the largest handwriting model's participant count and "6,400-participant" for the model used in the personalisation analysis; these are probably train/validation split differences and should be checked against the PDF.)
- Closed-loop performance in people who had never used the device: wrist-based 1D cursor (n = 17) 0.66 target acquisitions/s, median acquisition time 1.51 s versus 0.68 s with a MacBook trackpad and 0.96 s with motion-capture ground-truth wrist control; discrete gestures (n = 24) 0.88 detections/s versus 1.45/s for a Joy-Con; handwriting (n = 20) 20.9 words per minute versus 25.1 WPM for the same people's open-loop handwriting without a pen. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- Offline: above 90% classification accuracy on held-out participants for handwriting and gesture detection; wrist-angle velocity error below 13°/s. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- Press context for the handwriting rate: roughly 36 WPM is typical on phone keyboards. The 2024 bioRxiv version reported 17.0 adjusted WPM, so the published figure is higher than the preprint. [Press; PP, SNIP] — [The Register, 23 July 2025](https://www.theregister.com/2025/07/23/meta_wristband_ui_control/); [bioRxiv 2024 preprint](https://www.biorxiv.org/content/10.1101/2024.02.23.581779.full.pdf)
- Models: wrist decoder = multivariate power-frequency features into an LSTM; discrete gestures = 1D convolution, three LSTM layers, linear read-out; handwriting = power-frequency features into a Conformer (largest generic handwriting model 60.2 million parameters). [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- **Dependence on training-set size.** Single-participant models generalise poorly to other people (for 98% of participants, their own model beat every other individual's model). Generalisation error for generic models is fitted by a power law in both number of training participants N and model size D: Error = e + A_N/N^α_N + A_D/D^α_D, with an irreducible term e. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- **Personalisation.** Twenty minutes of a user's own handwriting data improved the roughly 6,400-participant generic model by a median 16%; for a small 25-participant generic model, 20 minutes of personal data was worth about 14,000 minutes of additional generic data (about 7 times the training set); personalising on a participant's own data helped 88% of participants (median relative gain 8.35%), whereas "personalising" on a different person's data helped in only 7% of pairs. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- Data release with the paper: 1,060 recordings from 300 participants (100 per task; 74 h wrist, 63 h discrete gestures, 126 h handwriting), with labels, hosted on Meta's S3 bucket, code and data under CC BY-NC-SA 4.0. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w); repository record at [CSHL](https://repository.cshl.edu/id/eprint/42049/)
- Stated limitation: models were trained on able-bodied participants and generalisation to clinical populations is described as unclear. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)

**Company product and claims (not peer reviewed)**
- Meta Ray-Ban Display glasses with the Meta Neural Band went on sale in the US on 30 September 2025 at US$799 for the bundle; the band is not sold as a general-purpose computer input device. [CO/press] — [Neowin](https://www.neowin.net/amp/meta-launches-ray-ban-display-glasses-and-neural-band-for-799/)
- Launch gestures are clicks (pinches), scrolls/swipes and a dial (wrist-rotation) gesture. EMG handwriting was announced for 2026 and rolled out in stages (early access in the US, English only, then wider); press reports from different months of 2026 conflict on whether it is available to all owners and outside the US. [CO/press] — [Android Central](https://www.androidcentral.com/apps-software/meta/meta-ray-ban-display-glasses-will-get-virtual-handwriting-based-on-neural-signals); [Digital Trends](https://digitaltrends.com/computing/metas-ray-ban-display-now-types-messages-from-your-finger-movements)
- Meta's white paper states that because movement is not required for sensing, sEMG "has great potential as an inclusive technology", and cites a July 2024 Carnegie Mellon news item on the CMU–Meta collaboration for people with spinal cord injury. [CO, SNIP] — [Meta sEMG white paper (PDF)](https://about.fb.com/wp-content/uploads/2025/03/sEMG_121924_final-2.pdf)
- Meta announced a collaboration with the University of Utah (PI Jacob George) to evaluate the consumer Neural Band for people with different levels of hand mobility (muscular dystrophy, stroke, spinal cord injury, ALS, limb loss), including customised gestures; no results were reported in the announcement. [CO] — [Meta blog](https://www.meta.com/blog/university-of-utah-accessibility-research-meta-neural-band/)

### Inferences
- The scale needed for calibration-free use is thousands of participants for discrete gestures and handwriting, which a low-cost project cannot reproduce. The paper's own personalisation result points to the practical alternative: a small or public pre-trained model plus about 20 minutes of the user's own data recovers a large part of the gap (worth roughly 7 times the generic data for a 25-person model).
- The wrist-cursor result (trained on only 162 people; 1.51 s median acquisition versus 0.68 s for a trackpad) shows that continuous EMG pointing is the weakest of the three capabilities, which supports assigning pointing to eye tracking and reserving EMG for the discrete "click".
- Expressed as a rate, 0.88 discrete gestures/s over nine classes is at most about 2.8 bits/s if every gesture were correct and equiprobable (log2(9) × 0.88); this is the researcher's upper-bound arithmetic, not a figure from the paper.
- The released 300-participant dataset (CC BY-NC-SA) is, as of late 2026, the most relevant public resource for training a click/pinch detector on wrist sEMG, but only for hardware with a similar 16-channel, 2 kHz geometry and for non-commercial use.

### Gaps
- The fitted power-law exponents and the error at specific participant counts are in figure insets and supplementary tables that were not extracted.
- A bits-per-second figure stated by the authors for discrete gestures or handwriting was not confirmed (an extraction mentioned "528 bits/min" near the handwriting result, but its context could not be verified).
- No independent, peer-reviewed evaluation of the consumer Neural Band's accuracy, false-activation rate or cross-user failure rate was found; no published results yet from the Utah accessibility study.
- Whether Meta offers raw-signal access or a developer SDK for the consumer band was not established.

---

## 4. EMG from attempted or imagined movement with little or no visible motion; residual EMG in SCI, ALS, stroke and muscular dystrophy

### Takeaway
Attempted movement in a "paralysed" limb very often still produces detectable motor-unit activity, and by early 2026 this had been turned into real-time click and cursor control with a wearable wristband in seven people with tetraplegia, five of them motor-complete (preprint). Purely *imagined* movement in able-bodied people is different: by definition the motor command is withheld, so EMG is an unreliable channel for imagery and EEG is the appropriate sensor there.

### Cited Findings
- **Wearable wristband, tetraplegia (CMU and University of Pittsburgh with Meta Reality Labs; bioRxiv, posted 12 January 2026, not peer reviewed).** Seven participants with cervical SCI (C4–C6; AIS A n = 4, B n = 1, C n = 1, D n = 1; 2–22 years post-injury; most with finger manual-muscle-test scores of 1 or less) used a 16-channel wireless sEMG wristband. All could recruit and control multiple motor units for each prompted gesture "even those that were paralyzed"; where a gesture produced overt movement, participants were told to reduce effort to avoid it. [PP] — [Despradel Rumaldo et al. 2026, bioRxiv](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
  - Click (single motor unit): sensitivity 92.9%; latency 434 ms by session 4 (faster than a touchscreen tap at 510 ms). Impairment level did not affect click or 1D performance. [PP] — [same](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
  - 1D cursor (one unit's firing rate mapped to position): 79.6% success, mean completion 7.79 s; for initially poor gesture–unit pairs, acquisition rate improved from 3.7 to 7.3 targets/min between sessions 1 and 4 with no explicit training protocol. [PP] — [same](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
  - 2D cursor (two units, one per axis): 58% success, mean 6.3 s; motor-complete participants were slower than motor-incomplete (5.6 versus 7.2 targets/min) because their units were more coupled; control was better when the two units were anatomically farther apart. [PP] — [same](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
  - Practicalities: per-session calibration of motor-unit templates with live visual feedback; participants donned and doffed the band themselves; the authors also report game control and a virtual-reality demonstration "combining motor unit control with eye tracking". Limitations stated: small cohort, careful calibration and placement needed, protocol not optimised for learning. [PP] — [same](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
- **Forearm sleeve, motor-complete SCI (peer reviewed).** In a 32-year-old man with C5 motor / C6 sensory AIS B injury, a wearable electrode sleeve recorded motor units below the level of injury during attempted finger movements; firing rates predicted the attempted digit 88 ± 24% of the time (offline median 76% from RMS, 76.5% from firing rates). [PR] — [Ting et al. 2021, J Neurophysiol (PMC8715052)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8715052); preprint with disclosures at [medRxiv](https://medrxiv.org/content/10.1101/2021.02.24.21250962v1.full-text)
- **High-density sEMG "spinal cord–computer interface" (peer reviewed, Brain 2024; preprint 2023).** In all SCI participants tested, groups of motor units under voluntary control encoded different attempted hand movements, including in people with no visible hand movement, and allowed proportional control of a virtual hand. [PR/PP] — [medRxiv 2023 preprint](https://medrxiv.org/content/10.1101/2023.09.25.23295902v1.full-text); journal version indexed at [PMC11449141](https://pmc.ncbi.nlm.nih.gov/articles/PMC11449141)
- In tetraplegia, decomposition found on average 41.25 motor units at the forearm and 30 at the wrist. [PR, SNIP] — [FAU record, 2025](https://cris.fau.de/publications/339589798)
- The 2026 preprint's introduction summarises the field as: "a majority of people with motor complete SCI retain the ability to activate spinal motor neurons below the level of injury" (so-called discomplete injury). [PP, citing PR work] — [bioRxiv 2026](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
- A 2026 arXiv paper reports bimanual high-density EMG control of in-home mobile manipulation by one user with quadriplegia. [PP; title and abstract-level information only] — [arXiv 2602.02773](https://arxiv.org/html/2602.02773v1)
- **Stroke.** In 20 chronic stroke patients with complete hand paralysis, EMG recorded during attempted opening/closing carried information complementary to EEG. [PR conference] — [López-Larraz, Birbaumer & Ramos-Murguialday 2018, EMBC](https://scienceportal.tecnalia.com/en/publications/a-hybrid-eeg-emg-bmi-improves-the-detection-of-movement-intention/)
- Earlier Utah work is reported (by Meta) to have found that participants unable to extend their physical fingers could move all fingers of a virtual hand through EMG. [CO description of academic work] — [Meta blog](https://www.meta.com/blog/university-of-utah-accessibility-research-meta-neural-band/)
- **Assistive-technology EMG switches.** A dry-sensor EMG switch (on/off output from any residual muscle activity, no gel) has been evaluated for feasibility, usability and performance by the Barnsley Assistive Technology team, with NHS-registered studies of up to ten participants with severe physical disabilities. [PR] — [Judge et al. 2025, Disability and Rehabilitation: Assistive Technology (White Rose copy)](https://eprints.whiterose.ac.uk/id/eprint/226714/1/Exploring%20electromyography%20for%20assistive%20technology%20%20feasibility%20%20usability%20and%20performance%20of%20a%20dry%20sensor%20EMG%20switch.pdf); [NHS HRA study summary](https://www.hra.nhs.uk/planning-and-improving-research/application-summaries/research-summaries/emg-switch-performance-study-version1/)
- **ALS.** Switch-scanning access becomes harder as residual movement declines; four people with ALS learned a motor-based BCI switch for row–column scanning with variable learning curves (this was an EEG switch, not EMG). [PR, SNIP] — [Journal of NeuroEngineering and Rehabilitation, Nov 2019 record](https://doaj.org/article/3ad824662994444dada88b22ad883958)

### Inferences
- "No visible movement" does not mean "no EMG": in incomplete *and* clinically complete cervical SCI, and in chronic stroke, attempted movement usually yields usable EMG. The appropriate instruction for such users is "try to move", not "imagine moving".
- For a one-finger click the tetraplegia preprint is the closest existing demonstration of the target design: one motor unit, one click, about 93% sensitivity, sub-500 ms cue-to-click, and it was already paired with eye tracking in a demo. The evidence level is a 7-person preprint with company co-authors.
- In progressive conditions (ALS, muscular dystrophy) EMG is expected to remain detectable after movement becomes too weak to operate a mechanical switch, but to decline as motor units are lost; a system combining EMG with EEG has a rationale precisely for this trajectory (EMG while it lasts, EEG as fallback).
- Sustained activation is hard for this population (26.9% hold failures), reinforcing brief-contraction clicks.

### Gaps
- No peer-reviewed study was found reporting EMG-switch accuracy or longevity specifically in ALS or in muscular dystrophy; evidence for those conditions is indirect (clinical practice, device descriptions, and the announced Utah study).
- Whether sub-movement-threshold EMG can be reliably produced *on purpose* by able-bodied users (covert "micro-click") in daily life was not quantified in the sources read; the Meta white paper asserts it qualitatively.
- The Judge et al. 2025 paper's quantitative results were not extracted.
- The tetraplegia wristband study is a preprint; no peer-reviewed version was found as of mid-November 2026.

---

## 5. Combining EEG and EMG: corticomuscular coherence and hybrid interfaces

### Takeaway
EEG and EMG are physiologically coupled (beta-band corticomuscular coherence around 20 Hz during steady weak contractions), and hybrid EEG–EMG classifiers consistently beat EEG alone and are more robust than EMG alone when the EMG is weak or fatigued; reported gains are modest in absolute accuracy (a few percentage points) but large in robustness (holding above 75% accuracy where EMG alone falls below 60%). No study was found that uses EEG specifically to confirm or pre-empt a single-finger EMG click, so that part of the design is novel and unvalidated.

### Cited Findings
- **Corticomuscular coherence (CMC).** Beta-band (about 13–30 Hz, centred near 20 Hz) coherence between sensorimotor EEG/MEG and EMG is prominent during weak, steady isometric contraction, is enhanced by precise force holding, and is suppressed during dynamic movement. [PR, reviews] — [Liu et al. 2019, "Corticomuscular coherence and its applications: a review", Frontiers in Human Neuroscience](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2019.00100/pdf); [Bourguignon et al. 2019, NeuroImage](https://pubmed.ncbi.nlm.nih.gov/31513941/)
- CMC magnitude depends on force level and task precision, is not simply a function of EEG or EMG power, and its mechanism is still debated. [PR, review] — [Liu et al. 2019](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2019.00100/pdf); [Frontiers in Neuroscience 2024 review](https://www.frontiersin.org/articles/10.3389/fnins.2024.1441002/full)
- Fatigue most commonly reduces beta CMC, though some studies report preserved or increased coherence (2026 systematic review, as summarised in search results). [PR, SNIP — source page not individually identified]
- **Why hybridise.** Hybrid BCIs are built for three purposes: more commands, better classification accuracy, and shorter detection time; EEG+EOG and EEG+fNIRS are the most common pairings, with EEG+EMG less common. [PR, review] — [Hong & Khan 2017, Frontiers in Neurorobotics](https://www.frontiersin.org/articles/10.3389/fnbot.2017.00035)
- **Robustness gain.** With Bayesian fusion of EEG and EMG classifiers, accuracy stayed above 75% when EMG amplitude was attenuated to 30% (simulating fatigue or weakness), whereas the EMG-only classifier fell below 60%. (Gait task.) [PR] — [Tortora et al. 2020, Frontiers in Neurorobotics](https://www.frontiersin.org/journals/neurorobotics/articles/10.3389/fnbot.2020.582728/pdf)
- **Accuracy gain in paralysis.** In SCI patients (sit-to-stand intention), fusion reached 87.54% versus 83.03% for EEG alone and 84.13% for EMG alone. [PR] — [Frontiers in Neuroscience 2025](https://www.frontiersin.org/articles/10.3389/fnins.2025.1532099/full)
- In 20 chronic stroke patients with a completely paralysed hand, a hybrid EEG–EMG detector of open/close intention was significantly more accurate than EEG alone (numbers not given in the abstract). [PR conference] — [López-Larraz et al. 2018, EMBC](https://scienceportal.tecnalia.com/en/publications/a-hybrid-eeg-emg-bmi-improves-the-detection-of-movement-intention/)
- A 2022 ICORR paper classified rest/grasp/hold/release intention in chronic stroke from combined EEG and EMG in real time. [PR conference, SNIP] — [AMiner record](https://www.aminer.org/pub/63381ae390e50fcafdfe2829/eeg-emg-hybrid-real-time-classification-of-hand-grasp-and-release-movements)
- A 2025 arXiv preprint on EEG–sEMG fusion for hand-motor intention argues that stroke patients' sEMG alone is too unreliable and reports a gain over an sEMG-only CNN; exact figures were not verified. [PP, SNIP] — [arXiv 2512.12184](https://arxiv.org/html/2512.12184)
- A 2025 preprint alternates SSVEP-EEG with facial EMG to reduce fatigue rather than to raise accuracy. [PP, SNIP] — [arXiv 2502.10904](https://web3.arxiv.org/pdf/2502.10904)
- Timing basis for "EEG pre-empts EMG": late BP about 400 ms and M1 excitability rise 80–100 ms before EMG onset (see section 1). — [Guggisberg & Mottaz 2013](https://www.frontiersin.org/articles/10.3389/fnhum.2013.00385/full); [Chen & Hallett](https://www.cambridge.org/core/journals/canadian-journal-of-neurological-sciences/article/time-course-of-changes-in-motor-cortex-excitability-associated-with-voluntary-movement/9C539DA940976579CFF5F06F6A6EDC70)

### Inferences
- Three fusion roles are supported by the physiology and are distinct design options:
  1. **Confirmation / false-positive rejection:** accept an EMG click only if sensorimotor EEG showed preparatory change (mu/beta ERD or negative slope) in the preceding 0.5–1 s. This targets EMG false activations from incidental hand use. Unvalidated for finger clicks.
  2. **Fallback / robustness:** weight EEG more as EMG amplitude drops (fatigue, disease progression). This is the role with the clearest published evidence (Tortora et al.; SCI fusion study).
  3. **Pre-emption / latency reduction:** use EEG to pre-arm the interface (e.g. highlight the gaze target) before the EMG click arrives. Gains would be at most a few hundred milliseconds for self-paced actions and are limited by single-trial EEG detection rates of roughly 80% in healthy users (section 1).
- CMC itself is a poor real-time feature for a click: it needs seconds of *sustained* contraction to estimate and is suppressed during phasic movement, whereas a click is a brief phasic burst. It is more useful as a calibration or signal-quality check ("is this EEG channel over the hand area and is this EMG channel on a cortically driven muscle?").
- Published hybrid gains over the better single modality are small in accuracy (about 3–4 percentage points in the SCI study), so for an able-bodied or mildly impaired user the main argument for adding EEG to an EMG click is robustness and graceful degradation, not headline accuracy.

### Gaps
- No peer-reviewed study was found of EEG gating or pre-empting a single-finger EMG click, nor of a three-way gaze + EMG + EEG pointer-and-click system with quantitative comparison against gaze + EMG. (Two-way precedents exist: gaze + facial EMG, and gaze + motor-imagery EEG; see section 2.)
- False-positive rates (per minute or hour) for hybrid versus single-modality detectors were not found.
- Typical CMC magnitude values (coherence is usually small, often below 0.1) were not confirmed from a source read in this session.
- The 2026 systematic review on CMC and fatigue and a 2026 robotics-oriented EEG–EMG review were seen only as search summaries.

---

## 6. Alternative minimal-movement switch inputs (IMU rings, force sensing, mechanomyography, ultrasound, optical, capacitive) versus EMG

### Takeaway
If the finger can visibly move, motion-based sensors (IMU or capacitive/proximity rings, wrist IMUs) detect taps and pinches with accuracy comparable to EMG at lower cost and with no skin-contact problems; EMG's unique advantages are that it works with no movement at all and leads the movement by tens of milliseconds. Force myography, ultrasound and combinations usually match or beat sparse EMG for gesture classification, and fusing two modalities generally beats either alone.

### Cited Findings
- **IMU versus EMG at wrist/forearm.** A 2025 comparative study found IMU signals alone can classify even static hand gestures, attributing this to tendon-induced micro-movements picked up at the wrist. [PP] — [arXiv 2512.07997](https://arxiv.org/html/2512.07997)
- **Ring-type devices.** FlowRing (ring-based microgestures plus surface interaction) reported 92.7% recognition accuracy across sessions and 84.0% across users in a 13-participant study, with a gating classifier to reject false positives from daily activity. [PR conference/project page, SNIP] — [FlowRing project page](https://djx06.github.io/portfolio/portfolio-2-flowring/)
- ElectroRing (Meta Reality Labs research, CHI 2021) combines an active capacitive/electrical sensing ring with an IMU to detect subtle pinch and touch onset and release. [PR conference, SNIP] — [ElectroRing paper (PDF)](https://research.facebook.com/file/485442549795198/ElectroRing--Subtle-Pinch-and-Touch-Detection-with-a-Ring.pdf)
- ThumbTrak recognises micro finger poses with a ring using proximity sensing; OptiRing uses optical sensing in a ring. [PP/PR, titles and abstracts only] — [ThumbTrak, arXiv 2105.14680](https://arxiv.org/pdf/2105.14680); [OptiRing (University of Washington)](https://ubicomplab.cs.washington.edu/pdfs/optiring.pdf)
- A 2016 study of a 9-degree-of-freedom IMU ring compared four classifiers for clutch-free microgesture detection on Android and found Random Forest a good candidate. [PR conference, SNIP] — [Wolf et al. 2016 (LMU Munich)](https://www.medien.informatik.uni-muenchen.de/pubdb/publications/pub/wolf2016microgesturedetection/wolf2016microgesturedetection.pdf)
- A 2026 Graphics Interface paper recognises finger taps and pinch-and-drag from a smartwatch IMU, again with a gating classifier to cut false positives. [PR conference, SNIP] — [GI 2026 paper](https://cs.uwaterloo.ca/~dvogel/gi2026/papers/1053a.pdf)
- A 2025 systematic review catalogues smart-ring sensing (IMU, capacitive, optical, acoustic, etc.) and tap/pinch/swipe gestures. [PP review] — [arXiv 2502.02459](https://arxiv.org/pdf/2502.02459)
- **Force myography (FMG, pressure sensors under a band).** Fusing FMG with EMG under cross-subject validation gave 42% higher average recognition accuracy than a single modality on flexion/extension, single-finger and all-finger tasks. [PR, SNIP] — [record: "On the benefit of FMG and EMG sensor fusion for gesture recognition using cross-subject validation"](https://vufind-test.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-c385t-5976428118e76e62fd75c264c8c06166bb44a6f5474cb66fbd8f422a31c6b1063)
- **Ultrasound.** Single-element A-mode ultrasound outperformed sEMG on six of nine gestures, while sEMG was better at detecting rest (the "no command" state). [TH, 2018] — [University of Waterloo thesis record](https://libuwspaceprd02.uwaterloo.ca/handle/10012/13994)
- In a ten-subject comparison for finger-force prediction, sEMG and force-sensitive resistors had lower error than ultrasound imaging. [PR, SNIP] — ["A comparative analysis of three non-invasive human-machine interfaces for the disabled"](https://www.bohrium.com/paper-details/a-comparative-analysis-of-three-non-invasive-human-machine-interfaces-for-the-disabled/814687593030483968-2662)
- **Mechanomyography (MMG).** Only passing mentions were found, as a possible alternative to sEMG, with no head-to-head accuracy figures. [Search result, no usable source]

### Inferences
- Qualitative comparison for a single-finger switch (researcher's synthesis; cost column is general hardware knowledge, not from a cited source):

  | Sensor | Needs visible movement? | Leads movement? | Main failure modes | Relative cost / complexity |
  |---|---|---|---|---|
  | Mechanical micro-switch / button | Yes (force) | No | Requires strength and positioning | Lowest |
  | IMU ring or wrist IMU | Yes (small) | No | False triggers from arm motion; needs gating | Very low |
  | Capacitive / proximity ring (thumb-to-finger touch) | Yes (contact) | No | Sweat, calibration of touch threshold | Low |
  | Force myography band | Small tendon bulge | Slightly | Band tightness, arm posture | Low |
  | Optical / PPG tendon sensing | Small | No | Ambient light, skin tone, band shift | Low |
  | Surface EMG (1–2 channels) | **No** | **Yes (tens of ms)** | Electrode contact, sweat, shift, cross-talk, mains noise | Low to moderate (front-end quality matters) |
  | Surface EMG (16-channel band) | No | Yes | Same, mitigated by redundancy and ML | Moderate to high; research hardware not sold standalone |
  | A-mode / wearable ultrasound | Small (deep muscle motion) | No | Probe coupling, bulk | High |

- For users who can move a finger at all, an IMU or capacitive ring is the cheapest robust click and a sensible baseline to benchmark an EMG click against. EMG becomes the necessary choice when movement is absent or fatiguing, and the preferred choice if latency or a "silent, motionless" click matters.
- Since fusion generally beats single modalities, a cheap IMU on the same band as the EMG electrodes is a low-cost way to (a) reject motion artefact and (b) gate out clicks during gross arm movement.
- sEMG being better than ultrasound at detecting *rest* matters for a switch, where the dominant state is "no command" and false activations are the main cost.

### Gaps
- No study was found comparing an IMU/capacitive ring directly against EMG for the *same* click task with false-activation rates per hour.
- No quantitative MMG results and no optical/PPG tendon-sensing accuracy figures were retrieved.
- Component cost figures for each modality were not sourced.

---

## 7. Practical problems (electrode shift, sweat, fatigue, day-to-day variability, cross-talk, motion artefact) and ML methods that address them

### Takeaway
EMG decoders degrade mainly because the signal distribution shifts: a 1 cm electrode shift alone raises misclassification by roughly 15–35% in sparse set-ups, and cross-day and cross-user changes are the main drivers of recalibration burden. The remedies with the best evidence are (i) electrode redundancy around the limb, (ii) training on many sessions, placements and people, (iii) brief per-session or per-user adaptation, and (iv) adaptive, noise-tracking thresholds for simple detectors.

### Cited Findings
- A 1 cm electrode shift increased misclassification by 15% (longitudinal shift) to 35% (lateral shift) with four separated channels; electrode shift is described as almost unavoidable in real use. [PR review citing primary work] — [Wang, Ao & Li 2024, "Robust myoelectric pattern recognition methods for reducing users' calibration burden", Frontiers in Bioengineering and Biotechnology](https://www.frontiersin.org/articles/10.3389/fbioe.2024.1329209)
- The same review frames electrode shift, cross-user differences and cross-day changes as data-distribution shifts and notes cross-day stability is the hardest to achieve. [PR review] — [Wang, Ao & Li 2024](https://www.frontiersin.org/articles/10.3389/fbioe.2024.1329209)
- Sources of non-stationarity listed in a 2025 review: electrode placement changes, skin–electrode impedance variation (sweat, drying), limb position, fatigue; methods covered include domain adaptation and transfer learning. [PR review, SNIP] — [Biomimetic Intelligence and Robotics, 2025](https://journal.hep.com.cn/bir/EN/PDF/10.1016/j.birob.2025.100250)
- Transfer learning and domain adaptation for removing domain shift in myoelectric control are surveyed in a 2022 IEEE JBHI paper. [PR review] — [White Rose copy](https://eprints.whiterose.ac.uk/184717/1/JBHI-final.pdf)
- Domain-generalisation by domain-regularised modelling reached 94.29% average accuracy across electrode-position generalisation tasks in a 2025 doctoral thesis. [TH, SNIP] — [University of Edinburgh thesis](https://era.ed.ac.uk/items/87f27775-f04a-4fca-b0e8-b5cf387307f2/full)
- CapgMyo work used deep domain adaptation to improve inter-session gesture recognition from 128-channel high-density sEMG. [PR] — [Du et al. 2017, Sensors (PMC5375744)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5375744)
- Scale as the remedy for cross-user and cross-session shift: generic models trained on thousands of people generalise to new users without calibration; cross-session generalisation improves with more data; 20 minutes of personal data gives a further median 16% improvement in handwriting. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- In the Nature model, band placement shows up as structure in the network's learned representations, i.e. the model learns to absorb placement variation rather than requiring fixed placement. [PR] — [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- Per-session calibration remains necessary for motor-unit-level control in the tetraplegia wristband study, and placement had to be chosen per person; performance was comparable between self-donned and assisted sessions. [PP] — [bioRxiv 2026](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
- Fixed-threshold onset detection is fragile to baseline fluctuations; TKEO conditioning and CFAR/adaptive thresholds address this (onset error 40 ± 99 ms versus 229 ± 356 ms; 91% sensitivity and 93% precision). [PR] — [Solnik et al. (ECU repository)](https://thescholarship.ecu.edu/items/ecaceb10-8b2d-4f77-848b-f0723079d3c4); [SciTePress 2022](https://www.scitepress.org/Papers/2022/109765/109765.pdf)
- Motion artefact and drift: a 10–20 Hz high-pass is the standard countermeasure (the Meta front end uses 20 Hz). [Technical guidance; PR] — [De Luca primer](https://www.bu.edu/nmrc/files/2010/06/103.pdf); [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w)
- Fatigue degrades EMG-only classification (simulated by amplitude attenuation), and EEG fusion mitigates it. [PR] — [Tortora et al. 2020](https://www.frontiersin.org/journals/neurorobotics/articles/10.3389/fnbot.2020.582728/pdf)
- Cross-talk and coupling at the motor-unit level: units that are anatomically close are harder to control independently (correlation between unit separation and 2D target rate R = 0.49, p = 0.001), attributed to shared common input. [PP] — [bioRxiv 2026](https://www.biorxiv.org/content/10.64898/2026.01.09.698484.full.pdf)
- Incremental/continual learning for myoelectric control (domain-, task- and class-incremental settings) was reviewed in IEEE TNSRE in 2025 (Campbell et al.). [PR, SNIP — URL of the specific record not confirmed; appeared in search results alongside the Frontiers review above]

### Inferences
- For a single-click detector the classification problem is far simpler than multi-gesture recognition, so most of the "ML" value lies in (a) an adaptive noise floor (CFAR-style), (b) a short per-session calibration (rest plus a few clicks) to set thresholds and normalise amplitude, and (c) a gating signal (gaze dwell on a target, IMU stillness, or EEG) to suppress false positives. Heavy domain-adaptation machinery is needed mainly if several gestures or cross-user zero-calibration operation are required.
- A ring of electrodes (redundancy around the limb) is the hardware answer to rotation and shift; with only one or two channels, mechanical repeatability of placement (a fitted strap or adhesive location mark) substitutes for it.
- Dry electrodes take time to settle (impedance falls as sweat accumulates) and then drift again with heavy sweat; normalising by a running baseline estimate is more robust than fixed microvolt thresholds.

### Gaps
- Quantitative data on sweat and dry-electrode impedance drift over hours of wear were not retrieved.
- No long-term (weeks to months) home-use robustness data for wrist sEMG click detection were found in peer-reviewed sources.
- The Campbell et al. 2025 review and the 2025 Biomimetic Intelligence and Robotics review were not read in full.

---

## 8. Public EMG datasets (sizes and access terms)

### Takeaway
Meta's three wrist-sEMG releases (emg2qwerty, emg2pose and the Nature "generic neuromotor interface" data) are by far the largest, at hundreds of hours and 100–300 users each, all 16-channel 2 kHz wristband data under non-commercial licences; the older academic sets (Ninapro, CapgMyo, CSL-HDEMG, putEMG, Hyser and others) are much smaller (5–77 subjects) but cover amputees, high-density arrays and repeat sessions.

### Cited Findings
| Dataset | Size and content | Hardware | Access / licence | Source |
|---|---|---|---|---|
| **Generic neuromotor interface data (Meta, with Nature 2025)** | 1,060 recordings, 300 participants: 100 wrist-control (74 h), 100 discrete-gesture (63 h), 100 handwriting (126 h); labels and gesture times included | 16-channel dry wristband, 2 kHz | CC BY-NC-SA 4.0; hosted on Meta S3 (fb-ctrl-oss) with code on GitHub | [Nature 2025](https://www.nature.com/articles/s41586-025-09255-w) |
| **emg2qwerty (Meta, NeurIPS 2024 Datasets track)** | 1,135 sessions, 108 users, 346 h of both-wrist sEMG during touch typing with key-press ground truth | 16-channel wristbands (both wrists), 2 kHz | CC BY-NC-SA 4.0 (as reported by secondary sources; confirm in repo) | [arXiv 2410.20081](https://arxiv.org/abs/2410.20081v1) |
| **emg2pose (Meta, NeurIPS 2024)** | 193 users, 370 h, 29 stages (gesture groups), about 80 million hand-pose labels from a 26-camera motion-capture rig | 16-channel wristband, 2 kHz | CC BY-NC-SA 4.0 per the repository README (seen via a mirror; the facebookresearch LICENSE file itself was not opened); a dependency (UmeTrack) is CC BY-NC 4.0 | Paper: [arXiv 2412.02725](https://arxiv.org/abs/2412.02725v1); README mirror: [EMGLab/emg2pose](https://github.com/EMGLab/emg2pose) |
| **Ninapro DB1** | 27 subjects, 52 movements | 10 Otto Bock electrodes | Free download after registration on the Ninapro site; cite the corresponding paper (licence text not stated on index page) | [Ninapro](https://ninapro.hevs.ch) |
| **Ninapro DB2 / DB3** | DB2: 40 intact subjects, 49 movements; DB3: 11 amputees, 49 movements | 12 Delsys Trigno | as above | [Ninapro](https://ninapro.hevs.ch) |
| **Ninapro DB4 / DB5** | 10 subjects each, 52 movements | DB4: 12 Cometa; DB5: two Thalmic Myo armbands (16 electrodes) | as above | [Ninapro](https://ninapro.hevs.ch) |
| **Ninapro DB6** | 10 subjects, 7 grasps, repeated twice a day for 5 days (repeatability) | 14 Delsys Trigno | as above | [Ninapro](https://ninapro.hevs.ch) |
| **Ninapro DB7 / DB8** | DB7: 20 intact + 2 amputees, with IMU data; DB8: 10 intact + 2 amputees, 9 movements, finger-regression targets | 12 / 16 Delsys Trigno | as above | [Ninapro](https://ninapro.hevs.ch) |
| **Ninapro DB9 / DB10** | DB9: 77 subjects, 40 movements (kinematics-focused); DB10: 30 intact + 15 amputees, 10 movements, with eye tracking | DB10: 12 Delsys Trigno + eye-tracking glasses | as above | [Ninapro](https://ninapro.hevs.ch) |
| **CapgMyo** | 23 intact subjects in three sub-databases (DB-a 18 subjects, 8 gestures; DB-b 10 subjects, two sessions; DB-c 12 basic finger movements) | 128-channel high-density sEMG | Public (terms not checked) | [Du et al. 2017 (PMC5375744)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5375744) |
| **CSL-HDEMG** | 5 subjects, 27 finger gestures | 192 electrodes / 168 channels at 2,048 Hz | Public (terms not checked) | [putEMG paper's comparison table, arXiv 1907.07428](https://arxiv.org/pdf/1907.07428) |
| **putEMG** | Hand-gesture recognition dataset with repeated sessions (subject count not extracted) | 24-channel forearm bands | Public | [arXiv 1907.07428](https://arxiv.org/pdf/1907.07428) |
| **Hyser (PhysioNet hd-semg)** | High-density sEMG with finger-force and gesture data (size not extracted) | High-density arrays (up to 256 channels) | PhysioNet open access | [PhysioNet manuscript](https://physionet.org/files/hd-semg/1.0.0/manuscript_author_version.pdf) |
| **FORS-EMG** | Gestures across multiple forearm orientations (size not extracted) | Forearm sEMG | Public | [arXiv 2409.07484](https://arxiv.org/pdf/2409.07484) |

- Sources disagree on some Ninapro counts (e.g. DB2 is listed with 49 or 50 movements, DB7 movement counts differ between the index page and papers); the official per-database pages should be checked before quoting. — [Ninapro](https://ninapro.hevs.ch); [review, arXiv 2101.04658](https://arxiv.org/pdf/2101.04658)

### Inferences
- For a pinch/click detector the two directly relevant sets are the Nature discrete-gesture subset (100 people, 63 h, includes index press/release and thumb tap labels) and Ninapro DB8/DB1 (individual finger movements). Both are usable for pre-training only if the project's electrode geometry is similar, or if features are made geometry-agnostic (e.g. per-channel envelope statistics).
- All Meta datasets are non-commercial share-alike, which permits research and personal prototypes but not a commercial product.
- None of the large public datasets include people with paralysis; clinical data (the tetraplegia wristband preprint, Ting et al.) are not publicly released as far as could be determined.
- No public dataset pairs wrist EMG with simultaneous EEG and eye tracking at scale (Ninapro DB6/DB10 have eye tracking plus forearm EMG only), so a gaze + EMG + EEG system will need its own data collection.

### Gaps
- Licence terms for CapgMyo, CSL-HDEMG, putEMG and FORS-EMG, and exact Ninapro access terms, were not confirmed; the emg2pose and emg2qwerty licences were seen only through secondary copies of the READMEs.
- Sampling rates for individual Ninapro databases were not on the index page.
- Whether any public simultaneous EEG+EMG finger-movement dataset exists was not searched.
