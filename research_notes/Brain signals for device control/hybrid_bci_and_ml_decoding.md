# Hybrid and multimodal brain–computer interfaces and the ML methods used to decode them (state as of November 2026)

Reading notes for the report writer:
- Every finding carries a source link. Labels used: **[peer-reviewed]**, **[preprint]**, **[company claim]**, **[secondary]** (press, aggregator, or a search-result summary of a paper whose full text I did not open), **[background]** (well-known fact cited to its canonical page, which I did not re-open in this session).
- Many numbers below were taken from abstracts or search-result summaries, not from full texts. Where that matters I say so. PubMed Central and Nature pages blocked automated fetching, so several papers could only be read at abstract level.
- ITR figures are not comparable across papers without care: they depend on target count, whether gaze-shift time is included, and whether the test was online or offline.

---

## 1. What hybrid systems exist (gaze + EEG, gaze + EMG, EEG + EMG, all three)? Has a three-way gaze + EEG + EMG system been published?

### Takeaway
Pairwise hybrids are well established: gaze + SSVEP spellers reach about 184–191 bits/min in healthy users, and SSVEP + EMG spellers reach about 84–159 bits/min. The only three-signal system I found (Zhang et al. 2019) uses electrode-based EOG rather than a camera eye tracker, switches between modes rather than fusing them, controls a robot hand rather than a screen, and was tested on six healthy people. I found no published system that fuses camera gaze + EEG + EMG for cursor or screen control, and almost no hybrid was tested on disabled users or outside the lab.

### Cited Findings

**Gaze + EEG (visual evoked potentials)**
- Mannan et al. 2020 (Sensors) **[peer-reviewed]**: eye tracker + SSVEP speller with 48 targets coded by only six flicker frequencies. Gaze picks one of eight 3×2 sub-matrices; SSVEP (plain CCA, 3 harmonics, no per-user SSVEP training) picks the target inside it. 20 healthy adults. Hardware was research grade: SR Research EyeLink 1000 (250 Hz) and g.tec g.USBamp with 8 parieto-occipital channels. Selection time 1.5 s (0.5 s gaze shift + 1 s stimulus; some users needed 1.75–2.0 s). Cued accuracy 90.35 ± 3.60%, ITR 184.06 ± 12.76 bits/min; free spelling 190.73 ± 17.85 bits/min at 35.79 characters/min. Lab only, no disabled users. — [Mannan et al. 2020, PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7039291)
- Gaze-controlled robotic arm with SSVEP (Frontiers in Neurorobotics 2023) **[peer-reviewed; read at snippet level]**: simultaneous gaze+SSVEP mode gave 90.50% accuracy and 60.02 bits/min at 0.9 s stimulus; sequential mode gave 90.47% and 45.38 bits/min at 1.4 s. — [Frontiers in Neurorobotics 2023](https://www.frontiersin.org/journals/neurorobotics/articles/10.3389/fnbot.2023.1146415/pdf)
- SSVEP + EOG-based eye movement hybrid (Frontiers in Human Neuroscience 2023) **[peer-reviewed; snippet level]**: 20 targets, mean accuracy 94.75%, mean ITR 108.63 bits/min. Uses electrodes (EOG), not a camera. — [Frontiers in Human Neuroscience 2023](https://frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2023.1103935/pdf)
- Sequential gaze → 4-class SSVEP in VR (Ma/Yao et al., IEICE Trans. 2018) **[peer-reviewed; snippet level]**: an eye-tracking accessory selects a 4-target block, then a 4-class SSVEP BCI selects within it. ITR not retrieved. — [IEICE Transactions 2018](https://global.ieice.org/en_transactions/information/10.1587/transinf.2018EDL8122/_p)

**Gaze + EEG (P300)**
- Kalika, Collins, Caves & Throckmorton 2017 (J. Neural Eng. 14:056010) **[peer-reviewed; abstract level]**: eye-tracker data and P300 speller EEG collected in parallel and combined in a Bayesian framework, built on BCI2000. Accuracy improved for non-disabled participants across estimated, medium and high gaze-variance configurations; offline simulations suggest the hybrid is more robust than gaze alone. Authors state validation in ALS is still needed. — [Duke Scholars record](https://scholars.duke.edu/publication/1306672)
- Kalika's Duke dissertation reports 15 non-disabled participants, with the hybrid improving accuracy and reducing time per character. — [Duke dissertation](https://dukespace.lib.duke.edu/items/9e9f5c3d-8bcb-4724-9f98-5dc6268af244)

**Gaze + EEG (motor imagery or a "mental click")**
- Gaze–motor imagery hybrid (University of Essex) **[peer-reviewed; snippet level]**: the eye tracker maps directly to the cursor as a search device; left/right-hand motor imagery supplies the select command. — [Essex repository](https://repository.essex.ac.uk/24047/1/Exploring%20gaze-motor%20imagery%20hybrid%20brain-computer%20interface%20design.pdf)
- Hybrid gaze + BCI click evaluated with Fitts' law (ETRA 2020) **[peer-reviewed; snippet level]**: best condition reached only 0.59 bits/s throughput, 2650 ms selection time, 14.6% error rate. — [MacKenzie lab, ETRA 2020](https://yorku.ca/mack/etra2020.html)
- Reddy, Wong-Lin & Meena 2026, "A Hybrid Gaze-Motor Imagery BCI Framework for Effective Decision Communication" **[preprint; accepted at IEEE SMC 2026]**: asynchronous design, eye tracking selects and motor imagery confirms; 16-channel EEG; 15 healthy participants; abstract claims "up to 100% accuracy" for the hybrid and SVM scores of 0.58 (reduced channels) vs 0.54 (full montage), metric not stated. No ITR, no disabled users. — [arXiv 2609.20273](https://arxiv.org/abs/2609.20273)
- NeuroGaze (Coutray, Barbel, Groth & LaViola 2025) **[preprint]**: Meta Quest Pro eye tracking (72 Hz) aims, a consumer Emotiv EPOC X (14 electrodes) "pull" mental command selects. 20 healthy adults, 360° cube-selection task. Completion time 29.23 s vs 9.25 s (VR controllers) and 15.02 s (eye + hand pinch); errors 2.25 vs 4.15 and 5.30. Classifier is Emotiv's proprietary software; calibration used Wizard-of-Oz feedback; throughput not reported. — [arXiv 2509.07863](https://arxiv.org/html/2509.07863v1)

**Gaze + passive EEG (fixation-related potentials, intention detection)**
- The "eye-brain-computer interface" line (Shishkin et al. 2016, following Ihme & Zander 2011 and Protzak et al. 2013) tries to separate intentional from spontaneous gaze dwells using EEG recorded during the fixation, to solve the Midas-touch problem without a deliberate mental command. The informative component is a slow negative deflection. — [Frontiers in Neuroscience 2016](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2016.00528/pdf)
- Reported performance is modest: AUC 0.75 averaged over 8 participants with amplitude + wavelet features; online classification from 300 ms EEG segments was above chance but limited by a high false-positive rate. A later paper reports EEGNet with tuned hyperparameters improved on earlier results by 16%. — [Search summary of Shishkin-group papers](https://www.pubmed.gov/27917105/); [CyberLeninka paper on frequency components](https://cyberleninka.ru/article/n/improving-eye-brain-computer-interface-performance-by-using-electroencephalogram-frequency-components) **[snippet level]**
- MEG extension (2021): voluntary vs spontaneous fixations classified at group AUC about 0.66–0.67 from 700 ms segments; authors say this is not yet sufficient for online single-trial use. — [Frontiers in Neuroscience 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7892913)

**Gaze + EEG error potentials** (see also section 3)
- Kalaganis et al. 2018 (Scientific Reports) **[peer-reviewed; abstract level]**: gaze keyboard with two error detectors, one on the eye-transition pattern and one on EEG error-related potentials (linear SVMs). 10 participants, spontaneous typing. The bimodal detector "significantly reduce[s] the typesetting time." — [Scientific Reports 2018](https://link.springer.com/article/10.1038/s41598-018-31425-2)
- Mehdizadeh et al. 2023 (IEEE EMBC, Microsoft Research) **[peer-reviewed conference; abstract level]**: wrong predictive-text suggestions evoke responses measurable in both EEG and pupillometry, varying with the user's reliance on the system; proposed as a basis for a passive hybrid BCI. No detection accuracy on the page. — [Microsoft Research](https://www.microsoft.com/en-us/research/?p=1143710)

**Gaze + EMG**
- Mateo et al. 2008 **[peer-reviewed; snippet level]**: gaze pointing combined with facial EMG clicking in a Fitts-style task; gaze pointing was faster than mouse pointing and EMG clicking was not significantly different from a mouse button. — [ACM record via Unpaywall](https://unpaywall.org/10.1145%2F1358628.1358804); [COGAIN deliverable D4.9](https://www.wiki.cogain.info/images/d/d1/COGAIN-D4.9.pdf)
- Gaze + pinch (camera-tracked hand, not EMG) in VR, Mutasim et al. 2021 **[peer-reviewed; snippet level]**: pinch was slightly slower and more error-prone than a button click but not significantly; dwell had fewest errors but was significantly slower with lower throughput. — [SFU VVISE lab](https://vvise.iat.sfu.ca/user/data/papers/pinchclickdwell.pdf)
- A targeted search for a 2024–2025 academic study combining gaze pointing with a wrist sEMG click returned nothing. — [search set anchored on COGAIN D4.9](https://www.wiki.cogain.info/images/d/d1/COGAIN-D4.9.pdf)

**EEG + EMG**
- Lin et al. 2016 (J. Neural Eng.) **[peer-reviewed; snippet level]**: 60-target SSVEP + EMG speller, 10 subjects, 81.0% accuracy and 83.6 bits/min; EMG alone 30.7 and SSVEP alone 60.2 bits/min. — [record of "An online hybrid BCI system based on SSVEP and EMG"](https://bohrium.dp.tech/paper/arxiv/bf56977768397152f57254992ebe0d06b3885b328804b05c2465803f6e743357)
- Calibration-free high-frequency SSVEP + sEMG speller (IEEE TNSRE 2023) **[peer-reviewed; snippet level]**: 32 targets; sEMG selects one of two groups, SSVEP selects within. 12 online subjects, 93.52 ± 1.66%, 93.50 ± 3.10 bits/min, no system calibration. — [DOAJ record](https://doaj.org/article/257b3bc89e0b4192b8aeeada88c556b0)
- High-rate hybrid, high-frequency SSVEP + sEMG (IEEE JBHI 2023) **[peer-reviewed; snippet level]**: 88.07 ± 1.43%, 159.12 ± 4.31 bits/min. — [AMiner record](https://www.aminer.org/pub/651fa2193fda6d7f06ee9ffb/a-high-rate-hybrid-bci-system-based-on-high-frequency-ssvep-and)
- Modified SSVEP + EMG speller (J. Integrative Neuroscience 2024) **[peer-reviewed; snippet level]**: 36 characters from nine flickers × four muscle states; 91.2%, 96.1 bits/min. — [IMR Press](https://www.imrpress.com/journal/JIN/23/4/10.31083/j.jin2304073)
- Low-cost SSVEP + facial EMG (Wang et al., Johns Hopkins, 2025) **[preprint]**: 8-channel g.tec Unicorn headset + Arduino Grove EMG sensors on cheek and neck. SSVEP (CCA on 3 s windows, two frequencies) chooses which object to control; EMG (logistic regression, 200 ms windows) drives it. 12 able-bodied adults. Live EMG decoding 95%; EEG accuracy and ITR not reported; hybrid and EMG-only completion times were the same (medians 24.29 s vs 24.67 s). No motor-impaired users. — [arXiv 2502.10904](https://arxiv.org/html/2502.10904v1)
- Rehabilitation-oriented EEG + EMG fusion **[search summary; individual attributions not confirmed]**: one study reports fusion at 87.54% vs EEG 83.03% and EMG 84.13% in spinal-cord-injury patients (sit-to-stand), and 94.33% vs 73.89% / 89.16% in healthy subjects; a hybrid in patients with complete hand paralysis was significantly more accurate than EEG alone. — [Frontiers in Neuroscience 2025](https://frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2025.1532099/pdf); [Tecnalia record](https://scienceportal.tecnalia.com/en/publications/a-hybrid-eeg-emg-bmi-improves-the-detection-of-movement-intention/)
- Bayesian confidence-weighted EEG + EMG fusion for gait **[peer-reviewed; snippet level]**: the hybrid degrades gracefully when EMG weakens, keeping more than 75% accuracy at 30% EMG amplitude where EMG alone fell below 60%. — [Frontiers in Neurorobotics 2020](https://www.frontiersin.org/journals/neurorobotics/articles/10.3389/fnbot.2020.582728/pdf)

**All three (EEG + EMG + eye signal)**
- Zhang et al. 2019 (Frontiers in Neurorobotics) **[peer-reviewed; full text read]**: EEG (left/right motor imagery, 2 commands), EOG from the EEG cap electrodes (look left/right, double blink), and EMG from a Myo armband (6 gestures) control a soft robot hand. The three are **not fused**: a double blink cycles EOG → EEG → EMG. Six healthy subjects, one session. Accuracy and ITR by mode: EOG 94.23% / 33.84 bits/min; EEG 91.46% / 3.34 bits/min; EMG 96.38% / 97.48 bits/min; multimodal 93.83% / about 47 bits/min (17 actions/min). EOG and EEG training took under 2 minutes (10 trials per mode). Multimodal ITR is below EMG alone; the gain is the number of commands. — [Zhang et al. 2019, PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6449448)
- A direct search for "eye tracking + EEG + EMG cursor control" returned no system combining all three for cursor control; results were pairwise only. — [search set, e.g. NeuroGaze](https://arxiv.org/html/2509.07863v1)

### Inferences
- The specific combination in the planned project (camera gaze for pointing + one finger's EMG/movement for clicking + EEG for a third role, driving a computer screen at low cost) appears unpublished. The nearest neighbours each miss something: Zhang 2019 has three signals but EOG, mode switching, a robot, six healthy users; Mannan 2020 has real fusion but two signals and roughly US$30k+ research hardware; NeuroGaze and the JHU preprint are low cost but two signals each.
- In every hybrid that reports per-modality numbers, EEG is the slow, weak channel (3.34 bits/min for motor imagery vs 97.48 for EMG in Zhang 2019; 0.59 bits/s for a gaze + BCI click vs about 2 bits/s for gaze + dwell). The published evidence does not support using EEG as the click when a working finger EMG exists.
- The roles for EEG that are least explored in a gaze + EMG system, and so the most defensible gaps, are passive ones: (a) error-potential detection to undo wrong selections, (b) fixation-related intent detection as a prior on whether a dwell is deliberate, (c) a fallback channel when the muscle fatigues or fails.
- Testing with disabled users is itself a gap: none of the gaze + EEG or SSVEP + EMG systems above reported motor-impaired participants.

### Gaps
- Minati et al. 2016 (hybrid robot-arm control by EOG, EMG, EEG and head movement) is a second known three-signal system from background knowledge; I did not retrieve it this session, so no figures are given.
- Kalika 2017 and Kalaganis 2018 exact accuracy and time-saving numbers could not be extracted (paywall / bot check).
- Two claims surfaced in search summaries without a traceable source and should not be used without checking: that a review found EEG + eye tracker to have the highest ITR among hybrid classes; and that adding EEG to gaze cursor control improved target-reaching directness by 17% and cut collisions by 64%. A claim that input-level fusion of gaze and BCI outperforms sequential use probably comes from the de Sa lab paper at [pages.ucsd.edu](https://pages.ucsd.edu/~desa/JNE2020.pdf), not confirmed.
- No peer-reviewed study of gaze + wrist-sEMG click throughput was found, despite a commercial sEMG wristband existing (section 8).

---

## 2. Best reported performance by paradigm, and comparison with invasive systems, eye tracking and a mouse

### Takeaway
Non-invasive visual BCIs (SSVEP/c-VEP) reach roughly 2.5–5.3 bits/s in healthy users under lab conditions, but they depend on gaze and on flicker; P300 and motor imagery are an order of magnitude slower. Invasive cursor BCIs are claimed at 8–11 bits/s (company figures, not peer-reviewed), speech implants at 32–78 words/min, a mouse at about 3–5 bits/s and gaze pointing at about 2–4.7 bits/s, which means plain eye tracking already matches or beats almost every non-invasive BCI for users who can move their eyes.

### Cited Findings

**SSVEP**
- Chen et al. 2015 (PNAS): 60 characters/min, ITR up to 5.32 bits/s (about 319 bits/min), claimed at the time as the highest for any BCI speller. — [PMC4640776](https://pmc.ncbi.nlm.nih.gov/articles/PMC4640776) **[peer-reviewed; snippet level]**
- Nakanishi et al. 2014: mean 166.91 bits/min across 13 subjects, individual maximum 192.26 bits/min (simulated online). — [IJNS 2014](https://sccn.ucsd.edu/~yijun/pdfs/IJNS14.pdf)
- A 2022 review states the highest speller ITR is SSVEP-based at 325.33 bits/min with joint frequency and phase coding. — [Frontiers in Human Neuroscience 2022 review](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2022.1077717/full) **[snippet level]**
- Deep network on public data (offline): 265.23 bits/min on the Tsinghua Benchmark and 196.59 bits/min on BETA with 0.4 s of stimulation and 64 channels. — [arXiv 2011.08562](https://arxiv.org/pdf/2011.08562v2) **[preprint at time of retrieval; offline]**
- Shi, Gao et al. 2024 (NeuroImage): an information-theoretic estimate puts the ceiling of a white-noise visual BCI near 63 bits/s; their broadband (1–30 Hz white noise) BCI is reported to beat SSVEP by 7 bits/s and reach a "record of 50 bps", decoding 40 classes from 0.1 s of data. The arXiv abstract calls this a peak *theoretical* ITR. — [arXiv 2308.13232](https://arxiv.org/pdf/2308.13232) **[peer-reviewed in NeuroImage; treat 50 bps as a best-case offline figure, not a usable typing rate]**

**c-VEP**
- Spüler et al. 2012: 96% accuracy and 144 bits/min with ErrP-based online adaptation. — [PLoS ONE 2012](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3517594/)
- Thielen et al. zero-training c-VEP: nine participants, online copy spelling, 99.7% accuracy and 67.9 bits/min with eight channels and no calibration. — [review, PMC8870265](https://pmc.ncbi.nlm.nih.gov/articles/PMC8870265) **[secondary citation of the original]**
- Calibration-free c-VEP with narrow-band random sequences (2024): 78.56 ± 37.03 bits/min online, 35 subjects. — [record](https://bohrium.dp.tech/paper/arxiv/65fd3cd413fb2c6cf6d5465b) **[snippet level]**

**P300**
- Typical online results: mean about 32 bits/min at about 80% accuracy with a best subject at 92 bits/min; a later version mean 47.26, max 97.57 bits/min. — [University of Málaga repository](https://riuma.uma.es/bitstreams/51722f1d-149b-4876-890e-c3576fc58cae/download) **[snippet level]**
- One 2013 paper claims sustained error-free online ITR above 3 bits/s with six channels; this is a single-study outlier. — [arXiv 1212.0469](https://arxiv.org/pdf/1212.0469.pdf) **[preprint]**
- In users with severe motor impairment, an eye tracker beat a visual P300 BCI: median ITR 12.72 vs 9.04, System Usability Scale 80 vs 71.25, workload 33.53 vs 49.75 (12 patients). Authors conclude P300 usability "remains inferior to eye tracking" but BCIs may help people who lose gaze control. — [Pasqualotto et al. 2015, PubMed](https://www.pubmed.gov/25753951/); [medians from Sapienza record](https://iris.uniroma1.it/handle/11573/794554)

**Motor imagery and motor decoding from EEG**
- Ding et al. 2025 (Nature Communications, Bin He lab): real-time robotic hand control at single-finger level; 80.56% online accuracy for two-finger and 60.61% for three-finger motor imagery, 21 able-bodied *experienced* BCI users, deep network with per-session fine-tuning. — [PMC12209421](https://pmc.ncbi.nlm.nih.gov/articles/PMC12209421/); [CMU news](https://www.cmu.edu/ni/news-events/2025/bci-robotic-hand-control)
- In a three-mode system, the motor-imagery mode delivered 3.34 bits/min (5.9 actions/min) at 91.46% two-class accuracy. — [Zhang et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6449448)
- Lee et al. 2025 (Nature Machine Intelligence, UCLA): EEG decoded with a CNN + ReFIT-like Kalman filter plus an AI "copilot"; a participant with paralysis achieved 3.9× higher target hit rate in cursor control and completed a robot-arm pick-and-place that was impossible without the copilot. Four participants, one paralysed. — [UCLA Samueli](https://samueli.ucla.edu/ai-co-pilot-boosts-noninvasive-brain-computer-interface-by-interpreting-user-intent/) **[peer-reviewed paper; details from press release]**

**Error-potential and intent detection**
- Single-trial ErrP detection: 89.1% mean accuracy (AUC 0.90), 11 participants, online. — [Schmidt et al. 2012](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3315432/)
- Intentional-vs-spontaneous fixation from EEG: AUC about 0.75 offline. — [Frontiers in Neuroscience 2016](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2016.00528/pdf)

**Invasive comparison points**
- Neuralink **[company claim, not peer-reviewed]**: first participant reached 4.6 bits/s in his first session and later about 8 bits/s on the Webgrid task; thread retraction initially reduced performance. — [Neuralink blog, May 2024](https://neuralink.com/blog/prime-study-progress-update-user-experience/); [Decrypt](https://decrypt.co/230021/neuralink-implant-patient-gaming-sets-bci-record)
- Neuralink later reported 11.32 bits/s for another participant after pretraining encoders on more than 50,000 hours of unlabeled recordings; not independently verified. — [Let's Data Science report](https://letsdatascience.com/news/neuralink-reports-1132-bps-cursor-control-record-9e4805db) **[secondary report of company claim]**
- Neuralink participant counts reported by secondary sources: 3 at end of 2024, 12 in September 2025, 21 in January 2026, 26 as of June 2026. No peer-reviewed PRIME results found. — [ElonX statistics](https://www.elonx.net/?p=13108); [liveinthefuture.org](https://liveinthefuture.org/stories/bci-bandwidth-race) **[secondary]**
- Synchron COMMAND study (endovascular Stentrode): six patients with severe bilateral upper-limb paralysis, no device-related serious adverse events causing death or permanent disability over 12 months, motor intent converted to "digital motor outputs" (switch-like commands). — [BusinessWire, 30 Sep 2024](https://businesswire.com/news/home/20240930433219/en) **[company claim]**
- Speech neuroprostheses **[peer-reviewed]**: Willett et al. 2023, 62 words/min; Metzger et al. 2023, median 78 words/min at 25% word error rate; Card et al. 2024 (NEJM), 97.5% word accuracy sustained over 8.4 months at about 32 words/min in self-paced conversation, 99.6% on day one with a 50-word vocabulary. — [Willett 2023, Nature](https://www.nature.com/articles/s41586-023-06377-x.pdf); [Metzger 2023](https://www.Gwern.net/doc/psychology/neuroscience/2023-metzger.pdf); [Card 2024 record](https://profiles.wustl.edu/en/publications/an-accurate-and-rapidly-calibrating-speech-neuroprosthesis/)

**Eye tracking, mouse and muscle baselines**
- Fitts' law throughput in a head-mounted display: mouse 3.24, head pointing 2.47, gaze pointing 2.13 bits/s. — [MacKenzie, ETRA 2018](https://www.yorku.ca/mack/etra2018.html)
- 2026 study, 69 participants: hand 5.17 vs gaze 4.73 bits/s, error 1.8% vs 19.1%, and lower workload for hand. — [arXiv 2603.15991](https://arxiv.org/html/2603.15991) **[preprint]**
- Gaze selection methods (ETRA 2026): blink 2.11, dwell 1.95, wink 1.56 bits/s; dwell judged best overall. — [MacKenzie, ETRA 2026](https://www.yorku.ca/mack/etra2026a.pdf)
- Meta's wrist sEMG interface (Nature 2025) **[peer-reviewed; numbers from press coverage]**: closed-loop medians of 0.66 target acquisitions/s, 0.88 gesture detections/s and 20.9 words/min handwriting, with a generic decoder that needs no per-user calibration; personalisation improves handwriting decoding by about 16%. — [Nature citation record](https://ideas.repec.org/a/nat/nature/v645y2025i8081d10.1038_s41586-025-09255-w.html); [The Register](https://www.theregister.com/2025/07/23/meta_wristband_ui_control/)

### Inferences
- Unit conversion for comparison: Mannan's gaze + SSVEP hybrid at 184–191 bits/min is about 3.1 bits/s, similar to a mouse in the same Fitts framework, but ITR and Fitts throughput are different measures and should not be equated in the report without that caveat.
- Rough ordering for an eye-capable user: mouse/hand (3–5 bits/s) ≥ gaze pointing (2–4.7 bits/s, but with much higher error) ≈ best lab SSVEP/c-VEP (2.5–5 bits/s, healthy users, flicker) >> P300 (about 0.2–0.8 bits/s typical) >> motor imagery (well under 0.1 bits/s in the one hybrid that reports it). Invasive cursor claims (8–11 bits/s) exceed all of these.
- The high gaze error rate (19.1% vs 1.8% for hand) is the concrete weakness a second and third signal can target: a reliable click (EMG) and an error check (EEG).

### Gaps
- No peer-reviewed bits/s figure for Neuralink; all are company statements. A secondary source mentions a Paradromics claim of 200 bits/s; I could not verify what was measured and it should not be compared directly.
- I did not find an authoritative 2024–2026 table of motor-imagery ITR; modern MI papers report accuracy rather than ITR.
- Words-per-minute for dwell-free eye typing was not retrieved.
- The Meta Nature paper could not be opened directly (redirect to login), so its numbers rest on press reports of the paper.

---

## 3. How are error-related potentials used to auto-correct or adapt a BCI online, and with what benefit?

### Takeaway
ErrPs are used in three ways: to undo or auto-correct a just-made selection, to supply labels for adapting the main classifier without supervision, and as a second detector alongside behavioural cues. Single-trial detection is typically reported around 60–90% and net benefit ranges from none at group level to a 49% spelling-speed gain; the benefit is largest when the primary interface is error-prone and the ErrP detector has high specificity.

### Cited Findings
- Schmidt et al. 2012 (BMC Neuroscience), gaze-independent Center Speller, online, 11 participants: ErrPs detected with 89.1% mean accuracy (AUC 0.90); spelling speed rose 49.0% on average, most for low-accuracy spellers. — [PMC3315432](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3315432/)
- Perrin et al. 2012, P300 speller with automatic correction (replace with second-best candidate): at group level correction neither improved nor worsened accuracy, but gave a higher bit rate than respelling; participants with high ErrP specificity gained about 4% accuracy. — [Advances in Human-Computer Interaction 2012](https://doaj.org/article/99d5e3f4296a49118d438552d8c9b0af)
- Cruz et al. 2018, double ErrP detection (a second ErrP checks the automatic correction): about 5% improvement, reaching 89.9% spelling accuracy at 2.92 symbols/min. — [record](https://ersearch2.cvtisr.sk/vufind/SummonRecord/FETCH-LOGICAL-c323t-afd5620f90585963c4b7b419159ccfcfc1b8b5d2784d60f85f864f24546b59403?lng=en) **[snippet level]**
- Multiclass integration study (2012): mean gains of 11% in classification accuracy, 9% in ITR and 10% in a utility metric for the best strategy. — [SciTePress 2012](https://scitepress.org/Papers/2012/41837/pdf/index.html)
- Earlier results cited by Schmidt et al.: Dal Seno et al. 2010 had ErrP detection near 60% with three subjects; Spüler's matrix-speller work reported bit-rate gains of about 30% (healthy) and 36% (patients). — [PMC3315432](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3315432/)
- ErrPs as labels for adaptation: Spüler, Rosenstiel & Bogdan 2012 adapted a c-VEP BCI online using ErrP detections and reached 96% and 144 bits/min; they also showed the BCI can be calibrated solely from ErrP detections with no true labels. — [PLoS ONE 2012](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3517594/)
- ErrPs with gaze input: Kalaganis et al. 2018 fuse an ErrP detector with a gaze-pattern error detector in a gaze keyboard; the bimodal detector beats ErrP alone and significantly reduces typing time (10 participants, linear SVMs). — [Scientific Reports 2018](https://link.springer.com/article/10.1038/s41598-018-31425-2)
- Error responses to predictive-text mistakes appear in both EEG and pupil size. — [Microsoft Research, EMBC 2023](https://www.microsoft.com/en-us/research/?p=1143710)
- The NER 2015 Kaggle challenge framed ErrP detection explicitly as a cross-subject generalisation problem. — [IEEE EMBS NER 2015 BCI Challenge](https://neuro.embs.org/2015/bci-challenge/)

### Inferences
- Whether ErrP correction pays off is an arithmetic question: it helps when (primary error rate × ErrP sensitivity × cost of manual correction) exceeds (primary accuracy × ErrP false-positive rate × cost of a wrongly undone selection). With a reliable EMG click, primary errors come mostly from gaze mis-targeting (up to about 19% in the 2026 Fitts study), which is in the range where the 2012 studies saw gains.
- All strong quantitative ErrP results are from 2012–2018 P300/c-VEP spellers. ErrP correction in a gaze + muscle-click pointer is essentially unstudied apart from Kalaganis 2018, which makes it a credible contribution.
- Combining EEG ErrP with cheap non-EEG error cues (gaze transition pattern, pupil) is supported by two independent groups and fits a low-cost design where EEG quality is limited.

### Gaps
- No 2024–2026 quantitative review of ErrP decoding accuracy (especially cross-subject, dry-electrode or consumer-headset) was retrieved.
- ErrP-driven reinforcement learning (Iturrate, Chavarriaga, Millán and others) is known from background but I retrieved no source this session, so no figures are given.
- No evidence was found on ErrP detection latency budgets in fast pointing (ErrP arrives roughly 200–500 ms after feedback; whether this is acceptable in a click interface was not addressed by any retrieved source).

---

## 4. Which ML methods are standard, what is new, and do deep and foundation models beat classical methods?

### Takeaway
Independent benchmarks through 2026 agree: on typical BCI dataset sizes, Riemannian covariance-based pipelines match or beat deep networks, and EEG foundation models give at most small gains over compact CNNs when fully fine-tuned, fail with frozen features, and show no clear scaling law. Their best case is few-shot adaptation and large pooled populations.

### Cited Findings

**Classical and compact baselines (the standard toolkit)**
- The MOABB benchmark (Chevallier et al. 2024, J. Neural Eng.) re-implemented 30 pipelines: 11 raw-signal (e.g. CSP + LDA, CCA/TRCA for SSVEP, xDAWN for ERP), 13 Riemannian (covariance → tangent space → linear classifier, MDM variants) and 6 deep (ShallowConvNet, DeepConvNet, EEGNet-8,2, EEGTCNet, EEGITNet, EEGNeX), across 36 public datasets (14 motor imagery, 15 P300, 7 SSVEP). — [arXiv 2404.15319](https://arxiv.org/html/2404.15319v1); [HAL](https://hal-ecp.archives-ouvertes.fr/LISN/hal-04537061v1)
- Its headline result: "Riemannian approaches utilizing spatial covariance matrices exhibit superior performance", and deep learning needs "significant data volumes" to be competitive. — [arXiv 2404.15319 abstract](https://arxiv.org/abs/2404.15319v1)
- Details: deep pipelines generally ranked below 9th except ShallowConvNet; ShallowConvNet, EEGNet-8,2 and DeepConvNet beat the newer EEGTCNet, EEGITNet and EEGNeX; augmented-covariance + tangent space + SVM and tangent space + elastic net were consistently top for motor imagery. Deep models generally needed more than 150 trials per class (the three classic CNNs about 50), while Riemannian and raw pipelines worked with fewer than 50 for right-hand-vs-feet. — [arXiv 2404.15319](https://arxiv.org/html/2404.15319v1)
- Stated limitations of that benchmark: within-session cross-validation with shuffled epochs only (an upper bound on online performance), deep hyperparameters untuned and no augmentation, no cross-session or cross-subject evaluation. — [arXiv 2404.15319](https://arxiv.org/html/2404.15319v1)
- Systems in section 1 confirm what is used in practice: CCA for SSVEP (Mannan 2020; JHU 2025), linear SVMs for ErrP (Kalaganis 2018), logistic regression for EMG (JHU 2025). — [Mannan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7039291); [arXiv 2502.10904](https://arxiv.org/html/2502.10904v1)
- EEGNet is the reference compact CNN (about 2.4k parameters in one comparison). — [EEGNet, arXiv 1611.08024](https://arxiv.org/pdf/1611.08024); [Lee et al. 2025](https://arxiv.org/html/2507.01196v1)

**Foundation models and how they fare**
- Lee, Barmpas et al. 2025 (ICML 2025; workshop version at ICLR 2025): fully fine-tuned LaBraM gains about 0.9%, Neuro-GPT encoder 1.2% and full Neuro-GPT 0.5% mean accuracy over the best conventional model (EEGInception), despite 5.8M and 78.5M parameters vs 22.4k. Freezing the backbone and training only the head costs 8–10 points relative to traditional models. LoRA (rank 2 on LaBraM: 67.7k trainable parameters) matches full fine-tuning. Conclusion: current large brainwave models are "inefficient" and need redesign. — [arXiv 2507.01196](https://arxiv.org/html/2507.01196v1); [ICML 2025 poster](https://icml.cc/virtual/2025/poster/45713)
- Yang, Sun, Li & Van Hulle (ICLR 2026), "Are EEG Foundation Models Worth It?": across multiple datasets and six protocols with statistical testing, fine-tuned foundation models do well in data-rich, population-level settings but "often fail to significantly outperform compact neural networks or even classical non-neural decoders in data-scarce scenarios"; "linear probing remains consistently weak"; "no clear scaling law". — [ICLR 2026 poster page](https://iclr.cc/virtual/2026/poster/10011450)
- Liu, ..., Dongrui Wu 2026 (arXiv v1 Jan 2026 titled "EEG Foundation Models: Progresses, Benchmarking, and Open Problems"; v3 Aug 2026 retitled "EEG-FM-Compass", journal reference National Science Review 2026): reviews 55 models and evaluates 12 open-source foundation models plus specialist baselines (including CSP + LDA and EEGNet) on 13 datasets and nine paradigms under leave-one-subject-out and within-subject few-shot protocols. Findings: "linear probing is frequently insufficient"; "specialist models trained from scratch remain competitive across many tasks"; "larger FMs do not necessarily yield better generalization". — [arXiv 2601.17883](https://arxiv.org/abs/2601.17883)
- AdaBrain-Bench (2025) compares BIOT, EEGPT, LaBraM and CBraMod with EEGNet, Conformer and others on 7 BCI tasks. — [arXiv 2507.09882](https://arxiv.org/html/2507.09882v2) **[preprint]**
- EEG-Bench (ETH Zurich, 2025; 14 clinical datasets) concludes simpler models (LDA/SVM on handcrafted features) often remain competitive. — [arXiv 2512.08959 summary](https://www.alphaxiv.org/abs/2512.08959.md) **[preprint]**
- REVE (NeurIPS 2025): masked-autoencoder model pretrained on more than 60,000 hours from 92 datasets and 25,000 subjects, designed for arbitrary electrode layouts; authors report state of the art on 10 downstream tasks including motor imagery. Code and weights released. This is the authors' own evaluation. — [NeurIPS 2025 proceedings](https://proceedings.nips.cc/paper_files/paper/2025/hash/20a917f77773ac0fa8bea2bdd6606b66-Abstract-Conference.html)
- Canonical references for the named models **[background; not re-opened this session]**: BENDR — [arXiv 2101.12037](https://arxiv.org/abs/2101.12037); BIOT — [arXiv 2305.10351](https://arxiv.org/abs/2305.10351); Neuro-GPT — [arXiv 2311.03764](https://arxiv.org/abs/2311.03764); LaBraM (ICLR 2024) — [arXiv 2405.18765](https://arxiv.org/abs/2405.18765); CBraMod (ICLR 2025) — [arXiv 2412.07236](https://arxiv.org/abs/2412.07236).
- Invasive-side parallel **[company claim]**: Neuralink attributes its 11.32 bits/s result to pretraining on more than 50,000 hours of unlabeled recordings. — [Let's Data Science](https://letsdatascience.com/news/neuralink-reports-1132-bps-cursor-control-record-9e4805db)
- In muscle decoding, scale does work: Meta's generic sEMG decoder trained on thousands of participants generalises to new users without calibration. — [Scimex summary of the Nature paper](https://www.scimex.org/newsfeed/could-you-swap-your-mouse-and-keyboard-for-a-smart-bracelet)

### Inferences
- For a low-cost system with few channels and minutes of data per user, the evidence favours: CCA/filter-bank CCA or TRCA for any SSVEP component, xDAWN or covariance + tangent space + logistic regression for ErrP/ERP, and EEGNet/ShallowConvNet only once there are more than about 50–150 trials per class. A foundation model is justified only as an experiment (LoRA fine-tuning, few-shot), not as the baseline.
- Three independent benchmark groups (Imperial/ICML 2025, KU Leuven/ICLR 2026, HUST/2026) reach the same conclusion with different model sets, which makes it a robust finding rather than one lab's opinion. Model authors' own papers (e.g. REVE) continue to report state of the art; the report should present that tension explicitly.
- None of the benchmarks covers consumer-grade or sub-16-channel EEG, ErrP in pointing tasks, or multimodal EEG + gaze + EMG inputs, so their conclusions transfer only by analogy.

### Gaps
- Per-pipeline numeric scores from the MOABB benchmark tables (e.g. mean AUC for TS + EL vs EEGNet) were not extractable from the HTML; only rankings and qualitative results are given above.
- The 12 models, 13 datasets and numeric tables of the Liu et al. 2026 benchmark, and the named classical decoders in Yang et al. 2026 (whether Riemannian), were not retrieved.
- EEGPT, NeuroLM, CSBrain, LUNA and other 2024–2026 models were not individually verified; no source retrieved.
- Results of the NeurIPS 2025 EEG Foundation Challenge were not found.
- No independent benchmark of transformers vs compact CNNs specifically for SSVEP or ErrP was retrieved.

---

## 5. How are multiple signals fused, and what is gained?

### Takeaway
Published hybrids overwhelmingly use role division or sequential/hierarchical selection rather than joint probabilistic fusion. Where gains are measured, hybridisation mainly buys more targets per flicker frequency, robustness when one signal degrades, and fewer errors; it rarely raises raw speed above the best single modality.

### Cited Findings
- **Role division / hierarchical selection**: gaze picks a region, SSVEP picks within it, giving 48 targets from six frequencies. — [Mannan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7039291). sEMG picks one of two groups, SSVEP picks within. — [TNSRE 2023 record](https://doaj.org/article/257b3bc89e0b4192b8aeeada88c556b0). SSVEP picks the object, EMG drives it. — [arXiv 2502.10904](https://arxiv.org/html/2502.10904v1). Gaze points, an EEG command clicks. — [NeuroGaze](https://arxiv.org/html/2509.07863v1); [arXiv 2609.20273](https://arxiv.org/abs/2609.20273)
- **Mode switching**: a double blink cycles through EOG, EEG and EMG modes, each in its own thread; multimodal ITR (about 47 bits/min) sits between EEG (3.34) and EMG (97.48). — [Zhang 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6449448)
- **Simultaneous vs sequential**: running gaze and SSVEP simultaneously gave 60.02 bits/min at 0.9 s vs 45.38 bits/min at 1.4 s sequentially, at equal accuracy (about 90.5%). — [Frontiers in Neurorobotics 2023](https://www.frontiersin.org/journals/neurorobotics/articles/10.3389/fnbot.2023.1146415/pdf)
- **Bayesian evidence fusion**: gaze position used as evidence alongside P300 classifier scores in a Bayesian speller; improved accuracy and reduced flashes/time per character in non-disabled users; more robust to gaze noise than gaze alone in simulation. — [Kalika et al. 2017](https://scholars.duke.edu/publication/1306672); [Duke dissertation](https://dukespace.lib.duke.edu/items/9e9f5c3d-8bcb-4724-9f98-5dc6268af244)
- **Confidence-weighted (Bayesian) decision fusion of EEG and EMG**: keeps more than 75% accuracy when EMG amplitude is reduced to 30%, where EMG alone drops below 60%. — [Frontiers in Neurorobotics 2020](https://www.frontiersin.org/journals/neurorobotics/articles/10.3389/fnbot.2020.582728/pdf)
- **Decision-level fusion of two error detectors** (EEG ErrP + gaze transition pattern) outperforms ErrP alone. — [Kalaganis 2018](https://link.springer.com/article/10.1038/s41598-018-31425-2)
- **Fusion gain in EEG + EMG movement decoding**: 87.54% fused vs 83.03% / 84.13% single-modality in patients; 94.33% vs 73.89% / 89.16% in healthy subjects (mutual-information-based fusion). — [Frontiers in Neuroscience 2025](https://frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2025.1532099/pdf) **[attribution from search summary]**
- **Shared control**: AI copilots that infer the goal from the scene and blend with decoded EEG gave a paralysed participant 3.9× higher cursor target hit rate; an outside commentator warned that shared autonomy risks overriding user intent. — [UCLA Samueli](https://samueli.ucla.edu/ai-co-pilot-boosts-noninvasive-brain-computer-interface-by-interpreting-user-intent/); [Technology Networks](https://www.technologynetworks.com/tn/news/ai-aided-brain-computer-interface-improves-speed-and-task-accuracy-404202)
- **Hybrid taxonomy**: Choi et al. 2017 (PLoS ONE systematic review) classify hybrids by pairing (brain + brain, brain + other input such as an eye tracker) and by simultaneous vs sequential operation; Hong & Khan 2017 note that combining more than two modalities is an emerging trend. — [Choi et al. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5409179); [Hong & Khan 2017](https://www.frontiersin.org/journals/neurorobotics/articles/10.3389/fnbot.2017.00035/pdf)
- In the JHU low-cost hybrid, adding SSVEP to EMG produced no speed gain (median 24.29 s vs 24.67 s); the claimed benefit was lower self-reported physical demand. — [arXiv 2502.10904](https://arxiv.org/html/2502.10904v1)

### Inferences
- No retrieved paper applies a single sequential-decision or evidence-accumulation model across gaze, muscle and brain signals together (e.g. a posterior over on-screen targets updated by gaze likelihood, EMG click likelihood and EEG intent/error likelihood, with a stopping rule). Kalika's Bayesian gaze + P300 speller is the closest precedent and is two-signal. This is a clear methodological gap.
- The honest expected gain from adding EEG to gaze + EMG is accuracy and robustness (fewer false clicks, automatic undo, graceful degradation), not bits per second. Published numbers support robustness gains (Bayesian EEG + EMG) and error-reduction gains (NeuroGaze errors 2.25 vs 5.30 for eye + pinch, at a 2× time cost).
- Late (decision-level) fusion is the pattern that fits heterogeneous sampling rates and latencies (gaze about 60–250 Hz, EMG 200–2000 Hz with ~100 ms response, EEG ErrP arriving 200–500 ms after feedback) and is what almost all prior systems use; early feature-level fusion appears mainly in EEG + EMG movement decoding.

### Gaps
- No controlled comparison of early vs late fusion for gaze + EEG or gaze + EMG interfaces was found.
- No study quantifying the marginal benefit of a third modality over the best pair was found.
- Sequential decision-making literature from RSVP/P300 typing systems with language-model priors was not retrieved this session.

---

## 6. Cross-subject and cross-session transfer, calibration-free decoding, online adaptation, and minutes of calibration

### Takeaway
Calibration-free operation is already practical for stimulus-locked paradigms (CCA-based SSVEP, zero-training c-VEP) and for population-trained sEMG, and takes from about 1.5 to 7 minutes for ERP paradigms; motor imagery and ErrP remain subject- and session-specific, with alignment methods (Euclidean/Riemannian) and few-shot fine-tuning narrowing but not closing the gap.

### Cited Findings
- **SSVEP without EEG calibration**: Mannan's hybrid used template-free CCA with no individual SSVEP training (only eye-tracker calibration and familiarisation blocks). — [Mannan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7039291). The TNSRE 2023 SSVEP + sEMG speller ran with no system calibration at 93.5 bits/min. — [DOAJ record](https://doaj.org/article/257b3bc89e0b4192b8aeeada88c556b0)
- **c-VEP**: most c-VEP BCIs need a calibration session for templates and ITR "under limited calibration usually stays around 100 bpm"; zero-training c-VEP reached 99.7% / 67.9 bits/min (9 users) and a narrow-band random-sequence design reached 78.56 bits/min with no calibration (35 users). — [PMC8870265](https://pmc.ncbi.nlm.nih.gov/articles/PMC8870265); [2024 record](https://bohrium.dp.tech/paper/arxiv/65fd3cd413fb2c6cf6d5465b)
- **P300 calibration**: a generic-model-set approach cut calibration time by 70.7%, with the best-matching model needing 81 s. — [Essex repository](https://repository.essex.ac.uk/30517/1/The_Study_of_Generic_Model_Set_for_Reducing_Calibration_Time_in_P300-Based_BrainComputer_Interface.pdf). One fast P300 study used a full training session of about 6.5 minutes including breaks. — [arXiv 1212.0469](https://arxiv.org/pdf/1212.0469.pdf)
- **Motor imagery / EOG in a hybrid**: under 2 minutes of training (10 trials per mode) sufficed for two-class EOG and motor-imagery modes in six healthy subjects. — [Zhang 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6449448)
- **Data needs by method**: Riemannian and CSP pipelines reach good performance with fewer than 50 trials per class on easy motor-imagery contrasts; deep networks generally need more than 150 per class. — [MOABB benchmark](https://arxiv.org/html/2404.15319v1)
- **Alignment for transfer**: Euclidean Alignment (He & Wu) whitens each subject's trials by their mean covariance, needs only unlabeled trials from the new user, and outperformed Riemannian alignment in offline and simulated-online motor imagery and ERP tests. — [arXiv 1808.05464](https://arxiv.org/abs/1808.05464v2). A 2025 revisit confirms consistent gains over no alignment. — [arXiv 2502.09203](https://arxiv.org/html/2502.09203v2) **[preprint]**
- A combined Euclidean + Riemannian alignment method reports 75.96% cross-subject motor-imagery accuracy with no labeled target data. — [record](https://ersearch2.cvtisr.sk/vufind/SummonRecord/FETCH-LOGICAL-i204t-574ac532a1fad6d5fa73c265b4e40debe5fe7e96ec4da6316cffa6e84cc8b5923?lng=en) **[snippet level]**
- Tangent-space alignment improved accuracy by 2.7% over Riemannian Procrustes Analysis across 18 BCI databases. — [Frontiers in Human Neuroscience 2022](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2022.1049985/pdf) **[snippet level]**
- **Online adaptation without labels**: ErrP-driven and unsupervised adaptation of a c-VEP classifier; calibration from ErrP detections alone is possible. — [Spüler et al. 2012](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3517594/)
- **Per-session fine-tuning** of a deep decoder improved online finger-level EEG decoding. — [Ding et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12209421/)
- **Foundation models and calibration**: benchmarks evaluate leave-one-subject-out and within-subject few-shot; foundation models help most in few-shot settings but specialists stay competitive. — [arXiv 2601.17883](https://arxiv.org/abs/2601.17883); [ICLR 2026](https://iclr.cc/virtual/2026/poster/10011450)
- **Muscle signals**: Meta's sEMG decoder, trained on thousands of people, works out of the box on new users; personalisation adds about 16% for handwriting. — [The Register](https://www.theregister.com/2025/07/23/meta_wristband_ui_control/). By contrast, the consumer Myo armband needed a custom profile and recalibration whenever repositioned. — [Zhang 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6449448)
- **Non-stationarity is still the named core problem**: a model trained on one session or subject "often performs poorly when the conditions change". — [Cecotti et al. 2025 review](https://arxiv.org/pdf/2512.15941v1) **[preprint]**
- An older review cites roughly 15–30% of users unable to control a BCI ("BCI illiteracy"). — [arXiv 1901.03442](https://arxiv.org/pdf/1901.03442) **[2019 source]**
- The largest reproducibility benchmark did not evaluate cross-session or cross-subject transfer at all. — [MOABB benchmark](https://arxiv.org/html/2404.15319v1)

### Inferences
- A sensible calibration budget for the planned system, based on published precedents: eye-tracker calibration (seconds to about a minute), a small EMG threshold/profile step, and an ErrP/ERP calibration of a few minutes, with Euclidean alignment plus pooled other-user data to start and ErrP- or behaviour-labelled online adaptation thereafter. Anything requiring more than about 5–7 minutes of EEG calibration is out of line with the best current ERP systems.
- Implicit labels are unusually rich in a gaze + EMG + EEG system: a user's manual undo, a repeated click, or a gaze return are behavioural ground truth for whether the last selection was wrong, which can label ErrP epochs for continuous adaptation at no user cost. I found no paper exploiting this in a three-signal system.

### Gaps
- No source giving a typical motor-imagery calibration duration (the commonly quoted 20–30 minutes) was retrieved; this figure is unverified here.
- No quantified within-session → cross-session → cross-subject accuracy drop for a standard dataset was retrieved.
- Cross-subject ErrP transfer accuracy and calibration needs on low-channel or dry EEG were not found.

---

## 7. Public datasets and tools

### Takeaway
There is abundant open EEG data for single paradigms (MOABB now indexes about 200 datasets) and good open tooling, plus one large simultaneous EEG + eye-tracking set (EEGEyeNet) and several EEG + EMG movement sets, but I found no public dataset recording EEG, eye tracking and EMG together during computer control, and ErrP data is small.

### Cited Findings

**Benchmarks and loaders**
- MOABB dataset summary page lists 206 datasets: 104 motor imagery, 70 P300/ERP, 18 SSVEP, 8 c-VEP, 3 resting state (metadata marked experimental). The 2024 benchmark paper used 36. — [MOABB dataset summary](https://moabb.neurotechx.com/docs/dataset_summary.html); [arXiv 2404.15319](https://arxiv.org/abs/2404.15319v1)

**Motor imagery / execution**
- BCI Competition IV 2a (MOABB `BNCI2014_001`, hosted by BNCI Horizon 2020): 9 subjects, 22 EEG + 3 EOG channels, 4 classes, 288 training + 288 test trials, 250 Hz, 2 sessions. — [MOABB](https://moabb.neurotechx.com/docs/dataset_summary.html)
- BCI Competition IV 2b (`BNCI2014_004`): 9 subjects, 3 EEG channels (+3 EOG), 2 classes, 250 Hz, 5 sessions. — [MOABB](https://moabb.neurotechx.com/docs/dataset_summary.html)
- PhysioNet EEG Motor Movement/Imagery (EEGMMIDB): 109 subjects, 64 channels, 160 Hz, 14 runs each (two baselines plus executed and imagined fist/feet tasks), recorded with BCI2000, 3.4 GB (1.9 GB zipped), Open Data Commons Attribution License v1.0, open access. — [PhysioNet](https://physionet.org/content/eegmmidb/1.0.0/)
- OpenBMI (Lee 2019): 54 subjects, 62 EEG channels, 1000 Hz, 2 sessions, three paradigms on the same people: motor imagery (2 classes, 200 trials), ERP, SSVEP (4 classes). — [MOABB](https://moabb.neurotechx.com/docs/dataset_summary.html)
- Others: Cho2017 (52 subjects, 64 ch), Schirrmeister2017 High-Gamma (14 subjects, 128 ch), Dreyer2023 (87 subjects, 27 EEG ch). — [MOABB](https://moabb.neurotechx.com/docs/dataset_summary.html)

**SSVEP / c-VEP / P300**
- Tsinghua Benchmark (Wang et al.): 35 subjects, 40 targets at 8–15.8 Hz in 0.2 Hz steps, 64 channels, 6 blocks. BETA: 70 subjects, 40 targets, 64 channels, 4 blocks, recorded outside a shielded room. eldBETA: 100 older subjects, 9 targets at 8–12 Hz. Download from the Tsinghua BCI lab site; licence terms not checked. — [BETA paper, PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7324867); [SSVEP Analysis Toolbox docs](https://ssvep-analysis-toolbox.readthedocs.io/en/latest/API_pages/API_datasets.html); [eldBETA, Scientific Data 2024](https://www.nature.com/articles/s41597-024-03023-7.pdf)
- Small SSVEP sets: Nakanishi2015 (10 subjects, 8 ch, 12 classes), Kalunga2016 (12 subjects, 8 ch, 4 classes). c-VEP sets: Castillos burst/c-VEP and Martínez-Cagigal 2023. P300: Brain Invaders BI2012–BI2015b (24–64 subjects each, 16–32 channels). — [MOABB](https://moabb.neurotechx.com/docs/dataset_summary.html)

**Error-related potentials**
- BNCI 2015-013 (Chavarriaga & Millán 2010): 6 subjects, 64 channels, 512 Hz, cursor-monitoring with 20% or 40% error probability, multiple sessions; CC BY-NC-ND 4.0 on NEMAR. — [NEMAR nm000168](https://nemar-website.pages.dev/dataset/nm000168); [MOABB](https://moabb.neurotechx.com/docs/dataset_summary.html)
- BCI Challenge @ NER 2015 (Kaggle): feedback-locked ErrP from a P300 speller, 56 electrodes, 600 Hz; 26 subjects per most sources (one analysis says 16, probably the training split). — [IEEE EMBS NER 2015](https://neuro.embs.org/2015/bci-challenge/); [TIB dataset record](https://service.tib.eu/ldmservice/dataset/bci-challenge-error-related-negativity--ern--dataset)

**Simultaneous EEG + eye tracking**
- EEGEyeNet (NeurIPS 2021 Datasets & Benchmarks): 356 adults, 128-channel EEG with synchronized infrared video eye tracking, more than 47 hours, with a benchmark for predicting gaze from EEG. — [NeurIPS D&B 2021](https://datasets-benchmarks-proceedings.neurips.cc/paper/2021/hash/a3c65c2974270fd093ee8a9bf8ae7d0b-Abstract-round1.html); [arXiv 2111.05100](https://arxiv.org/abs/2111.05100v2)
- ZuCo (Scientific Data 2018): 12 native English speakers reading for 4–6 hours each; 1,107 sentences, 21,629 words, 154,173 fixations with EEG. — [ZuCo, PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6289117/)

**Simultaneous EEG + EMG**
- Garro et al. 2025 (Scientific Data): high-density EEG + surface EMG during standardized reaching with and without an exoskeleton, 40 healthy participants, BIDS format. — [DOAJ record](https://doaj.org/article/024bd82d7239483fa19b8770a9cded02)
- Lomele et al. 2026 (Scientific Data): 64-channel EEG + 13 upper-limb EMG channels, 14 healthy participants, three grip types including thumb–index precision grip. — [Insubria repository](https://irinsubria.uninsubria.it/retrieve/318a2cb5-b5bd-4a7e-8698-9c48d541eeb6/Lomele%282026%29SciData.pdf)
- WAY-EEG-GAL: 12 participants, 32-channel EEG at 500 Hz + 5-channel EMG, grasp and lift. — [arXiv 2207.08650](https://arxiv.org/pdf/2207.08650) **[secondary description]**

**EMG only**
- Meta released more than 100 hours of wrist sEMG from 300 participants with its 2025 Nature paper. — [Scimex](https://www.scimex.org/newsfeed/could-you-swap-your-mouse-and-keyboard-for-a-smart-bracelet) **[secondary]**

**Tools**
- Lab Streaming Layer (Kothe et al. 2025, Imaging Neuroscience, CC BY): network time-synchronised recording of multiple streams with per-sample timestamps; supports more than 150 device classes; cannot measure or correct device-internal input delays. — [Kothe et al. 2025](https://neuromechanist.github.io/papers/lsl/Kothe2025_LSL.pdf); [LSL docs](https://labstreaminglayer.readthedocs.io/info/getting_started.html)
- BCI2000 was the recording platform for EEGMMIDB and for Kalika's gaze + P300 speller. — [PhysioNet](https://physionet.org/content/eegmmidb/1.0.0/); [Duke Scholars](https://scholars.duke.edu/publication/1306672)
- SSVEP Analysis Toolbox provides loaders for Benchmark, BETA and eldBETA. — [toolbox docs](https://ssvep-analysis-toolbox.readthedocs.io/en/latest/API_pages/API_datasets.html)
- MOABB wraps scikit-learn-style pipelines and was used to benchmark pyRiemann-based Riemannian pipelines and Braindecode-style deep models. — [arXiv 2404.15319](https://arxiv.org/html/2404.15319v1)
- Project home pages **[background; not re-opened this session]**: [MNE-Python](https://mne.tools), [Braindecode](https://braindecode.org), [pyRiemann](https://pyriemann.readthedocs.io), [BCI2000](https://www.bci2000.org), [OpenViBE](https://openvibe.inria.fr), [BNCI Horizon 2020 database](https://bnci-horizon-2020.eu/database/data-sets).

### Inferences
- Pretraining or baseline-building for each component is possible from open data: ErrP (BNCI 2015-013, NER 2015), gaze-from-EEG and fixation-locked EEG (EEGEyeNet, ZuCo), motor execution of the hand/fingers (EEGMMIDB, EEG + EMG reaching/grasp sets), and sEMG (Meta's release). The combined gaze + EEG + EMG recording during screen control would have to be collected, and releasing it would itself be a contribution.
- OpenBMI is the best open resource for testing whether one decoder family transfers across paradigms and sessions in the same 54 people.
- LSL is the standard way to time-align an eye tracker, an EMG sensor and an EEG amplifier; its stated blind spot (device-internal latency) matters for ErrP epoching and needs a hardware timing test.

### Gaps
- Hosting location and licence of EEGEyeNet and ZuCo, and the Tsinghua datasets' licence terms, were not confirmed.
- MOABB version number and whether MOABB exposes EMG channels for any dataset could not be read from the page.
- No public simultaneous EEG + eye-tracking + EMG dataset was found; absence is based on search, not proof.
- Tool feature claims for MNE-Python, Braindecode, pyRiemann and OpenViBE were not re-verified this session.

---

## 8. What recent reviews call unsolved, promising directions, and what has reached users and products

### Takeaway
Reviews from 2024–2026 keep naming the same blockers: non-stationarity and recalibration, between-user variability, fatigue, artifacts, and the near absence of severely disabled users in validation. What has actually shipped is muscle and gaze input (a consumer sEMG wristband, OS-level switch access for implanted BCIs); non-invasive EEG for control remains in research devices and small trials.

### Cited Findings

**Open problems named by reviews**
- EEG non-stationarity and covariate shift across sessions and subjects, with domain adaptation and transfer learning as the main responses and unresolved challenges listed. — [Cecotti et al. 2025](https://arxiv.org/pdf/2512.15941v1) **[preprint]**
- Long calibration sessions, computational cost, data security risks and neural-signal variability are the main obstacles for AI-enhanced closed-loop BCIs. — [JMIR Biomedical Engineering 2025 systematic review](https://biomedeng.jmir.org/2025/1/e72218)
- For eye-controlled keyboards for motor-impaired users (2026 systematic review): signal artifacts, inter-subject variability, user fatigue, and "limited inclusion of individuals with severe motor disabilities in experimental validation". — [IIETA 2026](https://www.iieta.org/download/file/fid/192637) **[snippet level]**
- Home and clinical use by people with complex communication needs still faces barriers including caregiver involvement, motivation and calibration. — [Frontiers research topic](https://frontiersin.org/research-topics/67976/brain-computer-interface-challenges-and-solutions-for-communication-and-cognitive-linguistic-development-or-assessment)
- Concurrent EEG + eye tracking is argued to give more robust state monitoring (fatigue, drowsiness) than either alone. — [Rivas-Vidal et al., Frontiers in Neuroergonomics 2026](https://public-pages-files-2025.frontiersin.org/journals/neuroergonomics/articles/10.3389/fnrgo.2025.1736672/pdf) **[snippet level]**
- Foundation-model benchmarks list the open problems on the ML side: no universal features yet, weak linear probing, no scaling law, need for larger datasets and reproducible benchmarks. — [ICLR 2026](https://iclr.cc/virtual/2026/poster/10011450); [arXiv 2601.17883](https://arxiv.org/abs/2601.17883)
- Benchmarks themselves are optimistic: within-session shuffled cross-validation is an upper bound on online performance; pseudo-online benchmarking is proposed as future work. — [MOABB benchmark](https://arxiv.org/html/2404.15319v1)
- Shared autonomy raises a user-autonomy risk if AI assistance overrides intent. — [Technology Networks](https://www.technologynetworks.com/tn/news/ai-aided-brain-computer-interface-improves-speed-and-task-accuracy-404202)

**Promising directions named in recent work**
- Shared control / AI copilots (3.9× hit rate for a paralysed EEG user). — [UCLA Samueli](https://samueli.ucla.edu/ai-co-pilot-boosts-noninvasive-brain-computer-interface-by-interpreting-user-intent/)
- Finger-level decoding from EEG with fine-tuned deep networks; the lab's stated next goal is typing. — [CMU](https://www.cmu.edu/ni/news-events/2025/bci-robotic-hand-control)
- Calibration-free visual BCIs and broadband (white-noise) stimulation. — [arXiv 2308.13232](https://arxiv.org/pdf/2308.13232); [PMC8870265](https://pmc.ncbi.nlm.nih.gov/articles/PMC8870265)
- Population-scale pretraining where data exists (sEMG; invasive recordings). — [Nature citation record](https://ideas.repec.org/a/nat/nature/v645y2025i8081d10.1038_s41586-025-09255-w.html); [Let's Data Science](https://letsdatascience.com/news/neuralink-reports-1132-bps-cursor-control-record-9e4805db)
- Passive hybrid BCIs that monitor errors in AI-assisted text entry. — [Microsoft Research](https://www.microsoft.com/en-us/research/?p=1143710)

**What has reached users or products**
- Apple announced a BCI Human Interface Device (HID) protocol on 13 May 2025, extending Switch Control on iOS, iPadOS and visionOS so a BCI is treated as a native input device; Synchron said it would be first to integrate. — [BusinessWire, 13 May 2025](https://www.businesswire.com/news/home/20250513927084/en) **[company claim]**
- In August 2025 Synchron showed an ALS patient controlling an iPad through the protocol with the implanted Stentrode. — [MassDevice](https://www.massdevice.com/synchron-debuts-bci-controlled-ipad-apple/) **[trade press]**
- Synchron had implanted 10 patients (US and Australia) under investigational exemption; approval may be years away; a pivotal trial was planned to follow COMMAND. — [MassDevice](https://www.massdevice.com/synchron-bci-integration-apple-tech/); [BusinessWire 2024](https://businesswire.com/news/home/20240930433219/en)
- Meta Ray-Ban Display with the Meta Neural Band (wrist sEMG, reported as 16 channels, about 18 h battery, IPX7) launched in the US on 30 September 2025 at US$799 including the band; gestures include swipe, click and finger-traced handwriting with the hand at rest. — [UploadVR](https://www.uploadvr.com/meta-ray-ban-display-glasses-officially-announced/); [Neowin](https://www.neowin.net/amp/meta-launches-ray-ban-display-glasses-and-neural-band-for-799/); [heise](https://heise.de/-10660811) **[press]**
- The underlying research is peer-reviewed: "A generic non-invasive neuromotor interface for human-computer interaction", Nature 645:702–711 (2025). — [Nature citation record](https://ideas.repec.org/a/nat/nature/v645y2025i8081d10.1038_s41586-025-09255-w.html)
- Cognixion: non-invasive EEG headset (Axon-R) with AR and generative-AI communication software in a late-stage ALS feasibility trial (NCT06810219, up to 10 participants, about three months, outcomes include ITR and SUS), integrated with Apple Vision Pro; sold as a research platform from US$25,000; a pivotal trial would be needed for FDA clearance. — [MassDevice](https://www.massdevice.com/cognixion-launches-trial-bci-ai-als/); [trial listing](https://www.findatrial.com/trial/using-augmented-reality-to-improve-communication-for-late-stage-als-patients-NCT06810219); [IEEE Spectrum](https://spectrum.ieee.org/als)
- Consumer EEG has been used in research hybrids (Emotiv EPOC X in NeuroGaze; g.tec Unicorn in the JHU system) but limited to a binary command or two SSVEP frequencies because of low signal-to-noise. — [arXiv 2509.07863](https://arxiv.org/html/2509.07863v1); [arXiv 2502.10904](https://arxiv.org/html/2502.10904v1)
- Neuralink's implant count grew from 3 (end 2024) to 26 (June 2026) per secondary reports, with no peer-reviewed outcomes found. — [ElonX statistics](https://www.elonx.net/?p=13108) **[secondary]**

### Inferences
- The products that reached people chose the highest-SNR signal available to the user: muscle for the general public (Neural Band), gaze + pinch in headsets, and switch-like "digital motor outputs" for implanted users mapped onto existing accessibility scanning. None ships non-invasive EEG as a primary control signal. A design that makes gaze and one finger carry the control load and gives EEG a supporting role is aligned with where deployed systems have landed.
- Apple's Switch Control route shows the practical integration target for an assistive system: emit standard switch/HID events and let the OS accessibility layer do the rest, rather than building custom applications.
- The three most defensible gaps for the planned low-cost system, combining sections 1–7: (1) no published camera-gaze + EEG + EMG fusion for screen control; (2) no joint probabilistic/sequential fusion across the three signals, with ErrP or fixation-related EEG used passively; (3) no open three-modality dataset and no evaluation with motor-impaired users or on sub-US$1,000 hardware with standard Fitts-law metrics alongside ITR.

### Gaps
- A second-hand claim that Apple "shipped" the BCI HID protocol in early 2026 could not be confirmed against Apple documentation; current availability to third-party non-invasive devices is unknown. — [liveinthefuture.org](https://liveinthefuture.org/stories/apple-bci-protocol-fewer-than-100-users) **[unverified secondary]**
- No comprehensive 2024–2026 peer-reviewed review dedicated to hybrid (gaze + EEG, EEG + EMG) BCIs was found; the standard hybrid reviews are from 2017–2022.
- Status of Synchron's pivotal trial in 2026, and results of Cognixion's ALS trial, were not found.
- No current information was retrieved on other consumer EEG products (Neurable, OpenBCI Galea, Muse) or other EMG wristbands; the search returned nothing usable.
- Meta's Orion prototype (eye tracking + EMG band) was searched for and nothing citable was returned, so the one known commercial-grade gaze + EMG pairing is undocumented here.
