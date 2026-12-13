# Novel non-invasive sensing technologies beyond scalp EEG, sEMG, EOG and camera gaze (state as of Nov 2026)

Reading notes for the report writer:
- Every item under "Cited Findings" came from a web search run on 2026-11-16. Most were read as search-result summaries, not full papers; numbers should be re-checked against the primary paper before being quoted as exact. Where the search summary did not make clear which URL a number belongs to, this is flagged "(URL attribution uncertain)".
- Items marked PREPRINT, COMPANY CLAIM or TRADE PRESS are not peer-reviewed evidence.
- Items under "Gaps" labelled "Background (unsourced)" are the researcher's prior knowledge with no source retrieved in this session. They are NOT verified and must not be cited as fact.
- Accuracy figures across studies use different gesture sets, subject counts and validation schemes and are not directly comparable.

---

## 1. Blood-flow and optical brain sensing (fNIRS, fast optical signal, TD-fNIRS / HD-DOT, consumer and open hardware, hybrid EEG+fNIRS)

### Takeaway
fNIRS measures a different variable from EEG (blood oxygenation, not electrical potential) and consistently adds roughly 5–10 percentage points to two-class motor-imagery accuracy when fused with EEG, but it is slow (seconds), so it helps slow state decisions rather than fast selection. The direct "fast optical signal" from neurons is disputed and has very low signal-to-noise; it is not a practical input today. Open-hardware fNIRS can be built for roughly USD 200–450.

### Cited Findings
**Hybrid EEG + fNIRS versus EEG alone**
- First EEG-fNIRS motor-imagery study (Fazli et al., 2012): simultaneous EEG-fNIRS improved classification by about 5% on average over a single modality, as summarised in the Hong & Khan hybrid-BCI review — [Hong & Khan 2017, Front. Neurorobotics (PMC)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5522881/)
- Chiarelli et al. (2016): two-class motor imagery accuracy 83.28% with EEG+fNIRS versus 73.38% EEG alone and 71.92% fNIRS alone (URL attribution uncertain; reported in the search summary of hybrid-BCI reviews) — [Hong & Khan 2017 review](https://www.frontiersin.org/articles/10.3389/fnbot.2017.00035)
- Xu et al. (IEEE Access, 2023): fusing EEG and fNIRS improved motor-imagery classification accuracy by 5–10% — [DOAJ record, IEEE Access Jan 2023](https://doaj.org/article/ad3cc2c6cfa8437c825a3e0c22306a3c)
- The hybrid-BCI review treats accuracy, number of commands and detection time as the three goals of hybridisation — [Hong & Khan 2017](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5522881/)
- Deep-learning-in-fNIRS review: EEG is the usual partner because both are portable; EEG gives time resolution, fNIRS gives better spatial resolution — [arXiv 2201.13371](https://arxiv.org/pdf/2201.13371)

**Speed / delay**
- Buccino et al. (2016) used slope indicators of the haemodynamic signal to detect changes early, cutting the delay to peak classification accuracy by up to 2 s (URL attribution uncertain; one of the following) — [PMC5651279](https://pmc.ncbi.nlm.nih.gov/articles/5651279); [Front. Hum. Neurosci. 2017](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2017.00503/pdf)
- Binary fNIRS BCIs are limited to 1 bit per trial, and bit rate per minute is limited by the task and rest durations — [J. Biomed. Opt. 19(6) 067009](https://www.spiedigitallibrary.org/journals/journal-of-biomedical-optics/volume-19/issue-6/067009/Multiclass-classification-of-hemodynamic-responses-for-performance-improvement-of-functional/10.1117/1.JBO.19.6.067009.full)
- fNIRS classification performance depends on the length of the time window per sample (benchmarking paper; no single optimal value given in the summary) — [PMC10215195](https://pmc.ncbi.nlm.nih.gov/articles/PMC10215195)

**Fast optical signal (FOS / EROS) — is it real and detectable?**
- Gratton & Fabiani's 2010 review presents EROS as a technique with millisecond-scale timing, summarises evidence for and against non-invasive recording, and lists its limits: penetration no deeper than about 3 cm from the head surface and low signal-to-noise ratio — [Gratton & Fabiani 2010, Front. Hum. Neurosci.](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2010.00052/full)
- Negative result: a macaque study averaging thousands of stimuli (including grand averages across sessions) failed to find the fast signal, and the authors doubted the usefulness of non-invasive FOS with NIRS (URL attribution uncertain between the two) — [PMC2668610](https://pmc.ncbi.nlm.nih.gov/articles/PMC2668610); [PMC2648855](https://pmc.ncbi.nlm.nih.gov/articles/PMC2648855)
- Positive reports: one study found EROS in all subjects after independent component analysis; another in 70–100% of subjects (URL attribution uncertain) — [PMC2903192](https://pmc.ncbi.nlm.nih.gov/articles/PMC2903192); [PMC3003719](https://pmc.ncbi.nlm.nih.gov/articles/PMC3003719)
- A BCI attempt with fast optical signals at 830 nm reached only about 63% best accuracy for visual-quadrant (4-class) classification, about 6 bits/min — [Fast Optical Signals for Real Time Retinotopy and BCI](https://www.academia.edu/118345398/Fast_Optical_Signals_for_Real_Time_Retinotopy_and_Brain_Computer_Interface)

**Time-domain fNIRS / HD-DOT / Kernel Flow**
- Kernel Flow is a whole-head time-domain fNIRS system described in a peer-reviewed paper as high-channel-count and scalable — [Ban et al., J. Biomed. Opt. (PMC8765296)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8765296/)
- Flow2 spec sheet: 40 optical modules, up to about 3,500 measurement channels (COMPANY DOCUMENT) — [Kernel Flow2 specifications](https://docs.kernel.com/docs/kernel-flow2-full-specifications)
- A 2024 Scientific Reports study found Flow2-derived resting-state metrics to have good test-retest reliability — [Sci. Rep. 2024](https://link.springer.com/10.1038/s41598-024-68555-9)
- A simulation-based preprint estimates TD-fNIRS can reach about 1 cm resolution versus about 2 cm for continuous-wave fNIRS; at 1 cm resolution visual-imagery retrieval was 71% top-1 versus 93% for full-resolution fMRI (PREPRINT; simulated by down-sampling fMRI, not measured with fNIRS) — [arXiv 2406.07662](https://ar5iv.labs.arxiv.org/html/2406.07662)
- No public price for Kernel Flow2 was found; a component-level note says an off-the-shelf picosecond pulsed laser costs tens of thousands of dollars (same search; source of that remark not pinned to one URL) — [Kernel Flow paper](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8765296/)

**Low-cost / open hardware**
- OpenNIRScap (University of Toronto, 2025): open-source, low-cost wearable fNIRS; hardware, firmware and GUI on GitHub (PREPRINT) — [arXiv 2505.20509](https://arxiv.org/html/2505.20509v1)
- A third-party page reports OpenNIRScap's comparison table as 24 channels for USD 419 (open) versus 4 channels for USD 215 (open) versus 1 channel for USD 789 (proprietary) (UNVERIFIED PRICE; not checked against the paper) — [third-party summary](https://openskillindex.com/skills/plurigrid-asi-opennirscap-build)
- DIY-fNIRS headband (HardwareX, 2021): can be assembled for approximately USD 215 — [PMC8562714](https://pmc.ncbi.nlm.nih.gov/articles/PMC8562714)
- OpenNIRS (TU Berlin, 2015): wireless, modular, miniaturised, openly documented instrument aimed at mobile BCI; no price in the retrieved text — [von Lühmann et al. 2015, Front. Hum. Neurosci.](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2015.00617/full)

### Inferences
- fNIRS is genuinely independent of EEG in physiology (neurovascular coupling) and in noise (immune to electrical and muscle artefacts; sensitive instead to scalp blood flow, hair, motion of optodes). The consistent 5–10 point fusion gain supports "adds new information" for slow state classification.
- Because the response is seconds long and bit rate is tied to trial length, fNIRS cannot speed up selection; its plausible role in a gaze+EMG+EEG screen-control system is a slow confidence channel (engaged vs idle, workload, sustained intent, error or "no-control" state), not a click signal.
- The fast optical signal should be treated as unproven for single-trial use: the best BCI attempt gave about 63% on 4 classes at about 6 bits/min, and independent groups failed to replicate the signal at all.
- A USD 200–450 open fNIRS build is within a small budget, but with few channels and continuous-wave only.

### Gaps
- Initial dip: no source retrieved on whether the early deoxyhaemoglobin "dip" is reliably detectable with fNIRS or usable to shorten BCI latency. Background (unsourced): work from K.-S. Hong's group claims classification from 0–2.5 s windows using initial-dip features; the dip itself is debated in the fMRI/optical literature.
- Exact haemodynamic latency figures (onset about 1–2 s, peak about 5–7 s) were not retrieved from a source in this session. Background (unsourced).
- Diffuse correlation spectroscopy and speckle contrast optical spectroscopy (direct blood-flow measurement): no results retrieved. Background (unsourced): 2023–2025 work (e.g., Boston University fibre-based SCOS; interferometric DCS) showed human brain activation with better brain sensitivity than CW-fNIRS but still haemodynamic-speed; hardware is lab-grade.
- Kernel Flow / Flow2 price and any published single-trial motor decoding accuracy on it: not found.
- Other consumer fNIRS (e.g., Mendi, Muse S Athena with fNIRS, NIRx/Artinis research systems) prices and validation: not searched.
- Wearable HD-DOT decoding accuracy in real BCI tasks: not found.

---

## 2. Magnetic sensing: OPM-MEG, magnetomyography (MMG) with OPMs or TMR sensors, and Brain2Qwerty-type results

### Takeaway
MEG is the non-invasive modality with the strongest language/typing decoding result (Brain2Qwerty: about 32% character error rate with MEG versus about 67% with EEG), but it needs a shielded room and a very expensive scanner. Muscle magnetic fields at the forearm have been decoded with OPMs (mostly shielded, small studies) and TMR-sensor wristbands exist only as company prototypes; unshielded, low-cost MMG is not yet independently validated.

### Cited Findings
**Brain2Qwerty (MEG typing decoding)**
- Brain2Qwerty v1 (35 volunteers typing memorised sentences): average character error rate about 32% with MEG versus about 67% with EEG; best participants about 19% CER — [DAIR.AI paper summary](https://academy.dair.ai/papers/brain-to-text-decoding-a-non-invasive-approach-via-typing); [Disabled World summary](https://www.disabled-world.com/assistivedevices/ai/brain2qwerty.php)
- Conflict: some outlets report 29% (MEG) and 65% (EEG) rather than 32%/67% — [Xpert.Digital](https://xpert.digital/en/brain2qwerty/?amp=1)
- Brain2Qwerty v2 (announced mid-2026): decodes continuous freely typed sentences from MEG; average word accuracy 61% (word error rate 39%), trained on nine volunteers; code and v1 dataset on GitHub, v2 dataset under embargo (TRADE PRESS reporting of a company release) — [The Next Web, 1 July 2026](https://thenextweb.com/news/meta-brain2qwerty-v2-non-invasive-brain-to-text); [AI Weekly](https://aiweekly.co/node/4916)
- A secondary blog's claim that 61% word accuracy equals about 23% CER could not be corroborated — [MindStudio blog](https://mindstudio.ai/blog/meta-brain-to-text-ai-brain2qwerty-explained)
- Stated limitations: decoding happens after a sentence is completed, not character by character; the design needs to know when each key is pressed; MEG scanners are bulky and need magnetic shielding — [The Next Web](https://thenextweb.com/news/meta-brain2qwerty-v2-non-invasive-brain-to-text)

**Magnetomyography with OPMs**
- Portable OPM-MMG decoded 15 fine hand movements; activation patterns closely resembled EMG, but EMG had higher average SNR than OPM across all 15 movements (PREPRINT) — [bioRxiv 2025.12.23.696299](https://www.biorxiv.org/content/10.64898/2025.12.23.696299.full.pdf)
- MMG recorded at wrist and forearm in 30 participants during a hand-gesture task; authors argue MMG may vary less across people and sessions than sEMG (PREPRINT) — [bioRxiv 2024.09.30.615946](https://www.biorxiv.org/content/10.1101/2024.09.30.615946.full.pdf)
- Dawson et al. (Scientific Reports, 2026): a single wearable triaxial zero-field OPM drove live robotic-hand proxy control; at least 98% accuracy for three finger movements, but in the five-gesture test the little finger dropped to 45%; one participant, controlled lab — [Strathclyde eprint](https://strathprints.strath.ac.uk/96310/7/Dawson-etal-SR-2026-Live-magnetomyography-and-robotic-hand-proxy-control.pdf); [group page](https://umqt.phys.strath.ac.uk/publication/2026-dawson-lma/)
- Most OPM-MMG has been done in magnetically shielded rooms; a 2024 Scientific Reports paper tested OPM-MMG in a mobile magnetic shield — [Sci. Rep. Aug 2024 (DOAJ)](https://doaj.org/article/13b9a1b74e42406fbc4f94347d96d6eb)

**TMR / magnetoresistive MMG**
- Neuranics announced an 8-channel TMR "MiMiG" magnetic wristband prototype for gesture recognition at CES 2026; available for evaluation under NDA only (COMPANY CLAIM) — [BusinessWire, Nov 2025](https://www.businesswire.com/news/home/20251124984102/en)
- Neuranics claims sub-5 pT detectivity and launched a TMR development kit (June 2026) for picotesla-level sensing at 1 kHz sampling (COMPANY CLAIM; price not found) — [BusinessWire, June 2026](https://www.businesswire.com/news/home/20260603031163/en/Neuranics-Launches-TMR-Development-Kit-for-PicoTesla-Level-Magnetic-Sensing)
- Company CTO statement that a full-bridge TMR with tuned electronics reaches picotesla at 1 Hz without shielding (COMPANY CLAIM in trade press) — [eeNews Europe](https://www.eenewseurope.com/en/tmr-boost-for-vr-and-medical-magnetic-sensors)
- A Glasgow document describes a compact forearm-worn MMG module with a small TMR cluster and discusses arrays in unshielded or lightly shielded settings (publication status unverified) — [Glasgow eprint 390064](https://eprints.gla.ac.uk/390064/2/390064.pdf)

### Inferences
- MMG measures the same motor-unit currents as sEMG, so it is physiologically NOT independent of EMG. Its possible advantages are contactless operation, no skin-impedance drift and (claimed, preprint only) better cross-session stability. In fusion with sEMG it is mostly a differently-noised copy, and currently a lower-SNR one.
- For an individual: OPMs are out of reach for a small budget and still depend on shielding; TMR sensors are cheap as components but no independently peer-reviewed, unshielded, multi-finger decoding result was found. This is a "watch, do not build" modality in late 2026.
- MEG's Brain2Qwerty advantage over EEG (about half the character error rate) shows how much information scalp EEG loses, but the result is offline, sentence-level and bound to a shielded scanner; it does not transfer to a home setup.

### Gaps
- OPM sensor and OPM-MEG system prices were not retrieved. Background (unsourced): individual commercial OPMs cost on the order of several thousand USD each and whole-head systems plus shielded rooms run to seven figures.
- Whether Brain2Qwerty v1's final peer-reviewed figures are 32%/67% or 29%/65% needs checking against the journal paper; the journal venue was reported as Nature Neuroscience by one outlet only.
- No peer-reviewed, independent demonstration of TMR-based MMG gesture decoding outside shielding was found.
- Magnetoneurography (peripheral nerve fields) in unshielded conditions: not searched.

---

## 3. Ultrasound: functional ultrasound for brain, transcranial approaches, and sonomyography for finger decoding

### Takeaway
Functional ultrasound of the human brain still effectively requires a surgical acoustic window; intact-skull results in 2026 are preliminary. Ultrasound of the forearm (sonomyography) is the opposite story: it matches or beats sEMG for finger-gesture classification in several head-to-head studies because it sees deep muscles, and wearable A-mode (single-element) versions exist in research labs.

### Cited Findings
**Brain functional ultrasound**
- A 2023 review frames fUS as a haemodynamic method for reading brain activity and decoding intention for BCI — [PMC10427153](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10427153/)
- Rabut et al. (Science Translational Medicine, 2024): first fUS imaging in an awake, behaving adult human performing a task, through a custom ultrasound-transparent cranial implant fitted during skull reconstruction — i.e., not an intact skull — [Caltech PDF](https://vis.caltech.edu/documents/28341/scitranslmed.adj3143.pdf); [News-Medical](https://www.news-medical.net/news/20240529/Transparent-skull-implant-unveils-new-frontiers-in-brain-imaging.aspx)
- A 2026 Caltech preprint mapping human sensorimotor representations through a cranial window states that fUSI currently cannot image through the skull because of skull aberration, and that fUSI-BCI has so far been shown in non-human primates (PREPRINT) — [Caltech bioRxiv 2026](https://www.vis.caltech.edu/documents/34924/Lydia_biorxiv_2026.pdf)
- A 2026 IEEE TBME paper announced by Vanderbilt reports transcranial fUS measuring blood-flow changes through the adult skull without contrast agents (methods and sample size not verified here) — [Vanderbilt VALIANT, April 2026](https://www.vanderbilt.edu/valiant/2026/04/29/towards-transcranial-functional-ultrasound-imaging-through-the-adult-skull/)
- Bridge Neurotech raised USD 13.5 million to pursue a non-invasive ultrasound BCI; the skull's scattering and absorption, which differ between individuals, is named as the fundamental challenge (COMPANY CLAIM / TRADE PRESS) — [Pulse 2.0](https://pulse2.com/bridge-neurotech-raises-13-5-million-to-develop-non-invasive-brain-computer-interface-using-ultrasound/)

**Sonomyography (forearm ultrasound)**
- Simultaneous sEMG and ultrasound imaging of 14 finger motions: LDA accuracy 95.88% for ultrasound versus 90.14% for sEMG — [Portsmouth research portal](https://researchportal.port.ac.uk/en/publications/ultrasound-based-sensing-models-for-finger-motion-classification/)
- Single-channel A-mode ultrasound beat single-channel sEMG on six of nine gestures; sEMG was better at detecting Rest; the ultrasound advantage was attributed to sensing deep musculature — [University of Waterloo](https://uwspace.uwaterloo.ca/handle/10012/13994)
- Lightweight multi-channel wearable A-mode device: offline accuracy up to 98.83% ± 0.79% in eight able-bodied subjects; real-time motion completion rate 95.4% ± 8.7% (URL attribution uncertain) — [Portsmouth: wearable A-mode ultrasound for real-time finger motion](https://researchportal.port.ac.uk/en/publications/towards-wearable-a-mode-ultrasound-sensing-for-real-time-finger-m/)
- Wearable A-mode ultrasound: eight finger gestures classified at 96.5% ± 1.7% simultaneously with wrist rotation, after two minutes of user training — [Simultaneous prediction of wrist/hand motion via wearable ultrasound](https://typeset.io/pdf/simultaneous-prediction-of-wrist-hand-motion-via-wearable-2xkb2jksp6.pdf)
- 2025 Sensors study with a wireless wearable ultrasound probe: 100% offline accuracy for nine hand gestures in healthy participants (small sample), plus real-time tests with amputees — [PolyU repository](https://ira.lib.polyu.edu.hk/handle/10397/115319)

### Inferences
- Sonomyography measures muscle geometry and deformation (mechanical), including deep finger flexors that surface EMG cannot isolate. This is physiologically complementary to sEMG (electrical activation of superficial muscle), so it is a strong candidate for genuinely new information about individual fingers.
- Complementary failure modes are documented: ultrasound is weaker at "rest" detection and sEMG is stronger there, which is exactly the pattern where fusion helps.
- Ultrasound follows muscle deformation, so it lags the electrical onset seen in EMG (electromechanical delay); it is better for "which finger / how far" than for "earliest onset".
- Brain fUS is not available to an individual and not non-invasive in practice as of late 2026.

### Gaps
- Cost of wearable A-mode sonomyography hardware and open-hardware designs: no source retrieved. Background (unsourced): single-element transducers plus pulser/receiver front-ends can be built for a few hundred USD; handheld B-mode probes cost roughly USD 1,000–3,000; no well-known turnkey open sonomyography kit was identified.
- No published sEMG + A-mode ultrasound fusion accuracy on identical hardware and subjects was retrieved, although such hybrid armbands are reported in the literature. Background (unsourced).
- Cross-session robustness of sonomyography (probe shift sensitivity) and gel/coupling requirements for long wear: not retrieved.
- Details of the 2026 intact-skull fUS paper (subjects, sensitivity, whether single-trial decoding was possible).

---

## 4. Mechanical and electrical tissue sensing at the wrist/forearm (FMG, MMG-mechanical, EIT, pressure/tendon, PPG, radar, HD-sEMG)

### Takeaway
Force myography (pressure on the band) has the best published evidence of any cheap add-on for improving sEMG gesture decoding: several studies show fusion gains, especially across subjects and under fatigue. Wrist electrical impedance tomography reaches above 90% within a session but collapses across sessions and users. Meta's sEMG wristband result (20.9 words per minute handwriting, calibration-free across people) sets the bar for sEMG alone.

### Cited Findings
**Force myography (FMG) + sEMG fusion**
- Cross-subject validation study: FMG+EMG fusion gave 42% higher average recognition accuracy across three tasks; authors conclude the two modalities carry complementary information — [On the Benefit of FMG and EMG Sensor Fusion... Cross-Subject Validation](https://vufind-test.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-c385t-5976428118e76e62fd75c264c8c06166bb44a6f5474cb66fbd8f422a31c6b1063)
- Multimodal bracelet (Sensors, 2024): all modalities combined reached 92.3% ± 2.6% average accuracy, reducing misclassifications by 37% versus sEMG alone and 22% versus FMG alone — [Sensors 24(19) 6214 (DOAJ)](https://doaj.org/article/c51cc1498e1b4534b467a9bc6af28129)
- Attention-driven CNN fusing sEMG and FMG for 15 dynamic gestures: 96% accuracy, 12 points above sEMG alone and 3.3 points above FMG alone — [sEMG-FMG attention CNN](https://vufind-test.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-c247t-54dab2b186097fa5b2d9c7ac8740b554dbdae86924d29765f3e60c9dd9ff1c8c3)
- Under muscle fatigue (IEEE Trans. Fuzzy Systems, 2024): FMG is resilient to fatigue and sEMG+FMG fusion significantly reduces fatigue-related accuracy loss — [Portsmouth research portal](https://researchportal.port.ac.uk/en/publications/a-hybrid-semg-fmg-sensor-fusion-approach-under-muscle-fatigue-usi/)
- Co-located sEMG + pressure-FMG armband under varying limb position (IEEE Sensors J., 2024): about 88% for nine gestures with CNN decision-level fusion versus 83% for LDA (snippet-level figure, unverified) — [IEEE record 10506463](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_ieee_primary_10506463)

**Pressure / tendon / pneumatic mechanomyography at the wrist**
- WristFlex (MIT): force-sensitive resistors around the wrist distinguish subtle finger pinch gestures at over 80% accuracy — [WristFlex paper](https://typeset.io/pdf/wristflex-low-power-gesture-input-with-wrist-worn-pressure-430zqyxn69.pdf)
- Capacitive pressure array tracking wrist tendons (IEEE Sensors J., 2018): over 90% for three gestures; recalibration needed when the band is re-worn or the user changes — [IEEE record 8531689](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_ieee_primary_8531689)
- Pneumatic mechanomyography on the wrist tendon group (2023): 98.12% average accuracy versus 93.89% for an sEMG system in the same study — [pMMG study record](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_2918032158)

**Electrical impedance tomography (EIT) wristbands**
- EITWatch (Northwestern; 2026 PREPRINT): eight planar electrodes in a 31 mm ring on a smartwatch case-back, 35 impedance measurements at 48 Hz; within-session accuracy 91.4% / 92.5% (window / trial) for six macro-gestures; cross-session 73.2% / 70.4% and leave-one-user-out 63.1% / 55.3% (macro / micro gestures) — [arXiv 2608.29415](https://arxiv.org/pdf/2608.29415); press coverage: [EurekAlert](https://www.eurekalert.org/news-releases/1150334), [Hackster](https://www.hackster.io/news/smartwatches-can-now-read-your-hand-gestures-8dbc8fe5540b)
- UCL 16-electrode wristband EIT (2020): eight gestures at 97.9%; 3D EIT better separates gestures with similar muscle contractions — [UCL Discovery](https://discovery.ucl.ac.uk/10110624/1/FINAL%20VERSION_eit%20hand%20gesture.pdf)
- 16-electrode wristband (IEEE Sensors J., 2022): 90% for gross hand gestures and 93% for pinch gestures — [HKSYU repository](https://ra.lib.hksyu.edu.hk/jspui/handle/20.500.11861/10462)
- Cross-session weakness (Front. Neurorobotics, 2021): 12-gesture cross-session accuracy rose only from 19.55% to 30.45% with model changes, and to 39–56% with calibration methods — [DOAJ record](https://doaj.org/article/d444411f6d094eb09f39dd0048e863d8)
- Reported EIT gesture accuracies range from 76.7% to 100% across papers and are hard to compare because accuracy determination is often unclear — [TU Hamburg](https://tore.tuhh.de/bitstreams/ee23d77a-52f9-41cf-85e4-f3abf8749127/download)

**PPG / IMU at the wrist**
- OpenWatch (2026 PREPRINT): benchmark pairing six-axis IMU and PPG from 50 participants for smartwatch gesture recognition — [arXiv 2605.04791](https://arxiv.org/pdf/2605.04791.pdf)

**sEMG wristband state of the art (reference point)**
- Meta Reality Labs, Nature 2025 (vol. 645, pp. 702–711): generic sEMG wristband decoders working across people without calibration; closed-loop medians of 20.9 words per minute handwriting, 0.88 discrete gesture detections per second, 0.66 target acquisitions per second; personalisation improves handwriting decoding by 16% — [Nature record (IDEAS)](https://ideas.repec.org/a/nat/nature/v645y2025i8081d10.1038_s41586-025-09255-w.html); [CSHL repository](https://repository.cshl.edu/id/eprint/42049/); [The Register](https://www.theregister.com/2025/07/23/meta_wristband_ui_control/)

### Inferences
- FMG, pressure/tendon sensing, pneumatic MMG, EIT and ultrasound all measure the mechanical or volumetric consequence of contraction (shape, stiffness, tissue cross-section), whereas sEMG measures electrical drive. They share the same underlying intention but have largely independent noise: FMG/EIT are immune to sweat, electrode impedance and fatigue-related spectral shift, while being sensitive to strap tension and limb posture. That independence explains the consistent fusion gains.
- FMG is the cheapest add-on with fusion evidence: force-sensitive resistors cost a few USD each (price unsourced), and it works with the same armband. For a finger-EMG project it is the highest evidence-per-dollar addition.
- EIT is attractive in form factor but its cross-session collapse (19–56% in one study; 73% in EITWatch) means it needs per-session calibration; it should not be relied on alone.
- Mechanical signals trail EMG onset by tens of milliseconds; they add discrimination, not earlier detection.

### Gaps
- Wrist-worn mmWave/radar gesture sensing, optical myography, stretch/strain sensor bands: no sources retrieved. Background (unsourced): desk-mounted radar (Google Soli-type, 60 GHz) recognises micro-gestures; wrist-worn radar and strain-sensor skins are research prototypes with within-session accuracies typically reported above 90%.
- Accelerometer/microphone-based mechanomyography (as opposed to pressure-based) fused with sEMG: not retrieved.
- High-density sEMG motor-unit decomposition and non-invasive peripheral nerve recording: not retrieved. Background (unsourced): HD-sEMG decomposition yields individual motor-unit spike trains (a "neural interface" view) and Meta's wristband paper reports single motor-unit detection; cuff-less nerve recording at the wrist is not established.
- No head-to-head EIT + sEMG fusion result was found.
- PPG-based finger gesture accuracy numbers were not retrieved (only the existence of the OpenWatch benchmark).

---

## 5. Ear- and face-worn sensing (in-ear EEG, earable PPG/pressure/bioimpedance, glasses EOG/EMG/EEG, facial sensing)

### Takeaway
In-ear EEG is a mature research topic with signals reported as qualitatively comparable to nearby scalp EEG, but it only covers temporal regions and has no standard validation; it is a more wearable subset of EEG, not a new variable.

### Cited Findings
- 2023 J. Neural Eng. review: ear-EEG produces results comparable to conventional scalp methods and is promising for wearable use — [PubMed 37748474](https://pubmed.ncbi.nlm.nih.gov/37748474/)
- 2025 review: in-ear EEG can record signals qualitatively comparable to scalp EEG; open challenges are spatial resolution, inter-individual ear-canal anatomy, ergonomics and motion artefacts — [PMC12158196](https://pmc.ncbi.nlm.nih.gov/articles/PMC12158196); [Chalmers record](https://research.chalmers.se/en/publication/547020)
- 2025 Wearable Technologies review (Yu et al.): motion artefacts and miniaturisation are key problems — [Cambridge Core](https://www.cambridge.org/core/product/490217E61E9C8916E8929FD2B33D3E34)
- A 2025 PRISMA-style review identifies the lack of standardised validation protocols, limited embedded autonomy and under-explored closed-loop architectures as barriers; trend is toward compact wireless ear-EEG with on-device machine learning (URL attribution uncertain) — [UTS repository](https://opus.lib.uts.edu.au/handle/10453/195573)
- Ear anatomy limits electrode placement, so signals come mainly from temporal regions, limiting spatial resolution and whole-brain coverage (Chinese-language 2025 review) — [review PDF](https://cjournal.hep.com.cn/1671-024X/CN/PDF/Y2025/V44/I03/80)

### Inferences
- Ear-EEG is a spatially restricted copy of scalp EEG. It does not sample motor cortex well, so for movement intention it adds little to a system that already has scalp EEG. Its value is convenience (auditory/temporal responses, drowsiness, attention), not new information.
- Earables are, however, a good mounting point for other variables (PPG, IMU, ear-canal deformation from jaw/facial muscle activity) which could offer hands-free discrete "click" gestures independent of forearm EMG.

### Gaps
- No quantitative ear-EEG BCI accuracy or information-transfer figures were retrieved.
- In-ear PPG, ear-canal pressure sensing, earable bioimpedance, glasses-integrated EOG/EMG/EEG and facial bioimpedance/capacitive sensing: not searched within the tool budget. Background (unsourced): ACM IMWUT/UIST/CHI prototypes report ear-canal pressure or acoustic sensing of jaw, tongue and facial gestures at above 90% within-user accuracy; commercial glasses with EOG (JINS MEME) and research glasses with EMG/EEG exist; consumer in-ear EEG products (e.g., from NextSense, IDUN, Naox) are at early commercial stage. Verify before use.

---

## 6. Newer or speculative approaches 2023–2026: what is demonstrated in people versus claimed

### Takeaway
Of the speculative modalities checked, NV-diamond magnetometry has only just reached human heart signals with heavy averaging (preprint, 2026), event-camera eye tracking is real and fast but mostly shown offline or by vendors, and intact-skull functional ultrasound is preliminary. None of these is ready for an individual's intent-decoding project except, potentially, event-camera gaze.

### Cited Findings
**NV-diamond (quantum) magnetometry**
- First human magnetocardiography with NV-diamond sensors (Mainz/Stuttgart/Q.ANT; January 2026 PREPRINT): contactless, gradiometric, but required averaging over a few hundred to several thousand heartbeats — [arXiv 2601.18843](https://arxiv.org/abs/2601.18843v1)
- Living-rat MCG with a diamond sensor: sensitivity 9 pT/√Hz in 10–200 Hz using flux concentration (PREPRINT) — [arXiv 2405.02376](https://arxiv.org/pdf/2405.02376)
- Best cited millimetre-scale NV sensitivity: 460 fT/√Hz (Barry et al., 2023, as cited in the rat paper) — [arXiv 2405.02376](https://arxiv.org/html/2405.02376v1)
- A single-centre feasibility clinical study of an NV-based MCG kit is registered — [ClinicalTrials.gov NCT07908173](https://clinicaltrials.gov/study/NCT07908173)

**Event cameras for eye tracking**
- Spiking-network event-based pupil tracking evaluated at 1 kHz on the 3ET+ dataset, with projected (not measured) latency of about 3–8 ms at 3.9–4.9 mW (PREPRINT; hardware projections) — [arXiv 2512.09969](https://arxiv.org/abs/2512.09969v1)
- JaneEye 12 nm ASIC accelerator: about 2,000 frames/s, 0.5 ms end-to-end latency, 18.9 µJ per frame (PREPRINT) — [arXiv 2510.01213](https://arxiv.org/html/2510.01213v2)
- Microcontroller-only event-based eye tracker for smart glasses (PREPRINT) — [arXiv 2508.13244](https://web3.arxiv.org/pdf/2508.13244)
- Prophesee GenX320: under 2 mW sensing, over 1 kHz sampling, under 1 ms latency; used in a 7invensun wearable tracker (VENDOR CLAIM) — [Prophesee](https://www.prophesee.ai/event-based-vision-eye-tracking/)

**Functional ultrasound reading through the skull** — see Section 3: demonstrated in humans only through an implanted acoustic window; one 2026 intact-skull report; a start-up claim — [Caltech preprint](https://www.vis.caltech.edu/documents/34924/Lydia_biorxiv_2026.pdf); [Vanderbilt](https://www.vanderbilt.edu/valiant/2026/04/29/towards-transcranial-functional-ultrasound-imaging-through-the-adult-skull/); [Pulse 2.0](https://pulse2.com/bridge-neurotech-raises-13-5-million-to-develop-non-invasive-brain-computer-interface-using-ultrasound/)

**TMR magnetic wristbands** — see Section 2: company prototypes under NDA, no independent validation — [BusinessWire](https://www.businesswire.com/news/home/20251124984102/en)

### Inferences
- NV-diamond sensitivity (picotesla-level per root hertz) is orders of magnitude short of what single-trial brain or muscle signals need; the fact that heart signals (the strongest biomagnetic source) need hundreds to thousands of averages shows it is not usable for intent decoding in 2026.
- Event-camera eye tracking measures the same variable as webcam gaze but with roughly 10–100 times better time resolution; it would add saccade onset, micro-saccade and pupil dynamics that a 30–60 Hz webcam cannot resolve. It is the one "new" modality here that sharpens an existing channel rather than adding a new variable.

### Gaps
- Not searched within budget (no sources): dry/tattoo/printed high-density EEG electrodes; temporal-interference or focused-ultrasound "reading" claims; acousto-electric and magneto-electric imaging; photoacoustic imaging of human brain or muscle; capacitive/non-contact electric potential sensors; radar for heartbeat/respiration/micro-motion; thermal cameras. Background (unsourced, verify): temporal interference and focused ultrasound are stimulation methods, with no accepted human "reading" demonstration; acousto-electric brain imaging is at phantom/animal stage; human functional photoacoustic imaging has been shown through hemicraniectomy windows or in superficial tissue only; non-contact capacitive ECG/EEG works but is highly motion- and noise-sensitive; radar vital-sign sensing is well demonstrated and cheap (60 GHz modules); thermal imaging of nose-tip temperature tracks stress/workload slowly (tens of seconds).
- Price of event-camera evaluation kits: not retrieved. Background (unsourced): low-resolution event sensor kits cost roughly a few hundred USD to over a thousand.

---

## 7. Which modalities are independent of EEG / EMG / gaze, and which are slower or noisier copies?

### Takeaway
The clearest evidence of independent, additive information is (a) haemodynamic brain sensing added to EEG and (b) mechanical/structural muscle sensing (FMG, ultrasound, pressure, EIT) added to sEMG. Magnetic sensing (MEG/MMG) and ear-EEG measure the same sources as EEG/EMG and mainly change the noise and convenience, not the information.

### Cited Findings
- Haemodynamic + electrical brain: EEG+fNIRS fusion yields about +5 to +10 points on motor imagery — [Hong & Khan 2017](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5522881/); [IEEE Access 2023](https://doaj.org/article/ad3cc2c6cfa8437c825a3e0c22306a3c)
- Mechanical + electrical muscle: FMG+sEMG fusion reduces misclassification by 37% versus sEMG alone; authors explicitly state complementary information — [Sensors 2024](https://doaj.org/article/c51cc1498e1b4534b467a9bc6af28129); [cross-subject FMG+EMG study](https://vufind-test.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-c385t-5976428118e76e62fd75c264c8c06166bb44a6f5474cb66fbd8f422a31c6b1063)
- FMG is resilient to fatigue, which degrades sEMG — [IEEE TFS 2024 via Portsmouth](https://researchportal.port.ac.uk/en/publications/a-hybrid-semg-fmg-sensor-fusion-approach-under-muscle-fatigue-usi/)
- Ultrasound sees deep musculature that sEMG cannot, and the two have opposite strengths (gesture discrimination versus rest detection) — [University of Waterloo](https://uwspace.uwaterloo.ca/handle/10012/13994)
- OPM-MMG activation patterns closely resemble EMG, with lower SNR (PREPRINT) — [bioRxiv 2025.12.23.696299](https://www.biorxiv.org/content/10.64898/2025.12.23.696299.full.pdf)
- Ear-EEG is comparable to scalp EEG but restricted to temporal regions — [PubMed 37748474](https://pubmed.ncbi.nlm.nih.gov/37748474/)
- MEG roughly halves character error rate relative to EEG for typing decoding (32% versus 67%) — [DAIR.AI summary of Brain2Qwerty](https://academy.dair.ai/papers/brain-to-text-decoding-a-non-invasive-approach-via-typing)

### Inferences
Classification for fusion planning (researcher's synthesis of the cited findings):

| Modality | Biological variable | Relation to existing EEG/EMG/gaze | Speed | Individual-budget feasibility |
|---|---|---|---|---|
| fNIRS (CW) | Cortical blood oxygenation | Independent physiology and noise; slow | Seconds | Yes (about USD 200–450 open builds) |
| Fast optical signal | Neuronal scattering change | Would be independent, but detectability disputed | Milliseconds (if real) | No |
| TD-fNIRS / HD-DOT | Same as fNIRS, better depth/resolution | Independent; slow | Seconds | No (price not public) |
| OPM-MEG | Same neural currents as EEG, magnetic | Higher-fidelity copy of EEG source | Milliseconds | No (shielding) |
| OPM / TMR MMG | Same muscle currents as EMG, magnetic | Contactless copy of EMG; lower SNR | Milliseconds | Not yet (prototypes) |
| Sonomyography | Muscle shape/depth incl. deep flexors | Complementary to sEMG | Tens of ms after EMG | Possibly (A-mode DIY; cost unsourced) |
| FMG / pressure / pMMG | Volume/stiffness change, tendon motion | Complementary to sEMG; different noise | Tens of ms after EMG | Yes (cheapest) |
| EIT wristband | Tissue impedance cross-section | Complementary; poor cross-session | 48 Hz frame rate reported | Yes technically; unstable |
| Ear-EEG | Temporal-lobe scalp potentials | Subset of EEG | Milliseconds | Emerging products |
| Event-camera gaze | Eye motion at kHz | Faster version of gaze | Sub-ms to ms | Possibly (kit cost unsourced) |
| NV-diamond | Magnetic fields | Not yet sensitive enough | — | No |
| Brain fUS | Cerebral blood volume | Independent, slow, needs skull window | About 1 s | No |

- "Slower/noisier copies": MMG (of EMG), ear-EEG (of EEG), NV magnetometry (of everything magnetic). "New variable, slow": fNIRS, fUS. "New variable, fast enough for control": FMG, pressure/tendon, sonomyography, EIT.

### Gaps
- No single study was found that quantifies mutual information or error correlation between these modalities and EEG/EMG/gaze directly; independence is inferred from physiology and from fusion gains.

---

## 8. Best-evidenced cheap sensor combinations, and multimodal wearable datasets

### Takeaway
The best-supported cheap combination for adding to gaze + finger EMG + EEG is sEMG + force myography (repeated fusion gains, pennies-per-sensor hardware), followed by EEG + fNIRS (consistent 5–10 point gain, about USD 200–450). No public dataset was found that contains EEG, EMG, eye tracking and fNIRS together; partial combinations exist.

### Cited Findings
**Combinations with fusion evidence**
- sEMG + FMG: 92.3% combined; 37% fewer errors than sEMG alone (Sensors 2024); +12 points over sEMG for 15 dynamic gestures (attention CNN); 42% higher cross-subject accuracy; robustness to fatigue — [Sensors 2024](https://doaj.org/article/c51cc1498e1b4534b467a9bc6af28129); [attention CNN](https://vufind-test.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-c247t-54dab2b186097fa5b2d9c7ac8740b554dbdae86924d29765f3e60c9dd9ff1c8c3); [cross-subject](https://vufind-test.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-c385t-5976428118e76e62fd75c264c8c06166bb44a6f5474cb66fbd8f422a31c6b1063); [fatigue](https://researchportal.port.ac.uk/en/publications/a-hybrid-semg-fmg-sensor-fusion-approach-under-muscle-fatigue-usi/)
- EEG + fNIRS: 83.28% versus 73.38% EEG alone (two-class motor imagery); +5% (Fazli 2012); +5–10% (Xu 2023) — [Hong & Khan 2017](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5522881/); [IEEE Access 2023](https://doaj.org/article/ad3cc2c6cfa8437c825a3e0c22306a3c)
- sEMG versus ultrasound on the same subjects: ultrasound 95.88% versus sEMG 90.14% for 14 finger motions (comparison, not fusion) — [Portsmouth](https://researchportal.port.ac.uk/en/publications/ultrasound-based-sensing-models-for-finger-motion-classification/)

**Datasets**
- Meta generic neuromotor interface: over 100 hours of sEMG wristband recordings from 300 participants across handwriting, discrete gestures and wrist control; code at github.com/facebookresearch/generic-neuromotor-interface — [The Register](https://www.theregister.com/2025/07/23/meta_wristband_ui_control/); [CSHL repository](https://repository.cshl.edu/id/eprint/42049/)
- Simultaneous brain, eye and hand dataset during visuomotor tasks (Scientific Data, 2025): 34-electrode EEG + 44-channel fNIRS (frontal and parietal) + eye movements + behaviour; no EMG apparent — [record](https://library.kab.ac.ug/Record/doaj-art-f681e77eb3e44d68b627f9c655184a73/Description)
- High-density EEG (64 channels) + EMG from 13 upper-limb muscles during prehension (Lomelé et al., Scientific Data, 2026) — [Insubria repository PDF](https://irinsubria.uninsubria.it/retrieve/318a2cb5-b5bd-4a7e-8698-9c48d541eeb6/Lomele%282026%29SciData.pdf)
- EEG + eye tracking + high-speed camera dataset (Scientific Data, 2025) — [PDF](https://rcastoragev2.blob.core.windows.net/aa4e9e6ea78cc98f0535ec1f35b3fba4/41597_2025_Article_5286.PMC12144169.pdf)
- Open-access EEG + fNIRS dataset, 30 adults, cognitive, motor (passive movement, imagery, execution) and cognitive-motor tasks (2026 PREPRINT) — [arXiv 2603.22933](https://arxiv.org/pdf/2603.22933)
- Multimodal fNIRS-EEG dataset for unilateral limb motor imagery (2026 PREPRINT) — [arXiv 2602.04299](https://arxiv.org/pdf/2602.04299)
- Shin et al. (2017/2018) open hybrid EEG + fNIRS benchmark, with 4-channel EOG — [Scientific Data](https://link.springer.com/10.1038/sdata.2018.3); [PMC5810421](https://pmc.ncbi.nlm.nih.gov/articles/PMC5810421/)
- OpenWatch: IMU + PPG smartwatch gestures, 50 participants (2026 PREPRINT) — [arXiv 2605.04791](https://arxiv.org/pdf/2605.04791.pdf)
- Brain2Qwerty v1 MEG/EEG typing dataset and code released on GitHub; v2 dataset embargoed (TRADE PRESS) — [The Next Web](https://thenextweb.com/news/meta-brain2qwerty-v2-non-invasive-brain-to-text)

### Inferences
- Ranked recommendation for a small-budget project that already has webcam gaze + finger sEMG + scalp EEG:
  1. Add FMG (force-sensitive resistors or a pressure array on the same forearm/wrist band). Strongest fusion evidence, lowest cost, different noise (fatigue, sweat), fast enough for selection. Main risk: strap-tension and posture dependence.
  2. Add a few channels of fNIRS over motor/prefrontal cortex via an open design. Independent brain variable; use as a slow gating/confidence signal, not as a click.
  3. Consider single-element (A-mode) ultrasound on the forearm if single-finger discrimination is the bottleneck; evidence says it beats sEMG on finger identity, but build cost and coupling are unverified.
  4. Upgrade gaze timing (higher-rate or event-based eye camera) rather than adding more brain sensors if latency of selection is the bottleneck.
- Do not prioritise: MMG, NV-diamond, brain fUS, fast optical signal, ear-EEG (for motor intent). They are either inaccessible, unvalidated, or redundant with what the project already records.
- Because no public dataset has gaze + EMG + EEG + (FMG or fNIRS) together, the project would need to collect its own synchronised data; partial datasets above can pre-train per-modality encoders.

### Gaps
- Whether emg2qwerty and emg2pose are part of, or separate from, the Nature 2025 data release was not confirmed in this session. Background (unsourced): they are separate Meta sEMG datasets (typing and hand pose) released in 2024.
- No study was found that fuses gaze + sEMG + FMG (or gaze + EEG + fNIRS) specifically for on-screen selection intent; evidence for these combinations is pairwise only.
- Ninapro-family datasets (sEMG with kinematics, some with IMU/eye tracking) and hybrid sEMG + ultrasound datasets were not searched.
- Component prices for FMG sensors, A-mode ultrasound front-ends and event cameras were not sourced.
