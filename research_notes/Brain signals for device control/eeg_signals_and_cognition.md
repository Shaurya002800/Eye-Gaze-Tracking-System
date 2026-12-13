# EEG signals measurable from the scalp and the mental processes they reflect (state of knowledge, late 2026)

Researcher notes. Conventions used below:
- "Snippet-level" = the claim comes from a search-result summary of the linked page; the page itself was not opened, so the number should be re-checked before it is quoted in a final report.
- "Preprint" = not peer reviewed.
- Dates of older findings are given so the writer can separate textbook facts (pre-2015) from recent results (2023-2026).
- Anything I could not source in this session is in a Gaps list, not in Cited Findings.

## 1. Main EEG rhythms (delta, theta, alpha, mu, beta, gamma): what each tracks, typical frequencies and amplitudes

### Takeaway
Scalp EEG is a 10-100 µV signal whose rhythms are robust markers of global state (eyes closed/relaxed = posterior alpha up; drowsy = theta and alpha up; memory load = frontal-midline theta up and parietal alpha down; movement preparation = central mu/beta down, then beta rebound). They change over seconds, not milliseconds, and the same band moves in the same direction for different reasons (alpha rises with both relaxation and fatigue), so rhythms are good for slow state monitoring and for a binary "motor" switch, and poor as a fast, multi-command control channel.

### Cited Findings

Amplitude and origin
- A typical adult scalp EEG is about 10-100 µV (20-100 µV in the healthy-range wording); it mainly reflects summed synchronous dendritic currents of aligned cortical pyramidal neurons, "thousands to millions" of cells; a single neuron is undetectable. Gyral-crest cortex facing the skull contributes most; sulcal, midline and deep structures (cingulate, hippocampus) contribute far less — [Wikipedia: Electroencephalography](https://en.wikipedia.org/wiki/Electroencephalography) (tertiary source; consistent with textbooks)
- Power falls with frequency: faster rhythms (beta, gamma) have lower amplitude than slow ones, attributed to smaller, more local generating networks — [NeuroAnalyzer tutorial](https://neuroanalyzer.or.h7530498.hostingrd.pl/tutorials/oscillations_intro.html) (tutorial, not peer reviewed; heuristic only)
- Band boundaries are conventions and differ between sources (beta given as 12-30 or 13-30 Hz; gamma lower edge 25-32 Hz) — [Wikipedia: Electroencephalography](https://en.wikipedia.org/wiki/Electroencephalography)

Band-by-band associations
- Delta (<4 Hz): high amplitude; normal in adult slow-wave sleep and in infancy; in waking adults associated with lesions/encephalopathy — [Wikipedia: Electroencephalography](https://en.wikipedia.org/wiki/Electroencephalography)
- Theta (4-7 Hz): drowsiness, idling, response inhibition; also linked to attention and memory — [Wikipedia: Electroencephalography](https://en.wikipedia.org/wiki/Electroencephalography); [PMC5897150, Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC5897150/table/T1)
- Frontal-midline theta increases in magnitude with working-memory load, while a slow parieto-central alpha signal decreases with load (Gevins et al., 1997, high-resolution EEG, n-back-type tasks) — [Cerebral Cortex 7(4):374](https://academic.oup.com/cercor/article-pdf/7/4/374/9752583/070374.pdf) (snippet-level)
- Alpha (8-12 Hz): posterior, largest in relaxed wakefulness with eyes closed — [Wikipedia: Electroencephalography](https://en.wikipedia.org/wiki/Electroencephalography)
- Alpha is currently interpreted as functional inhibition of task-irrelevant cortex, which routes processing to task-relevant areas — [PMC7618721](https://pmc.ncbi.nlm.nih.gov/articles/PMC7618721); the "inhibition-timing" account ties alpha to attentional suppression and selection (Klimesch, 2012) — [PMC3507158](https://pmc.ncbi.nlm.nih.gov/articles/PMC3507158). A 2026 review, "The alpha rhythm: from physiology to behavior", exists but was not opened — [PubMed 41633382](https://pubmed.ncbi.nlm.nih.gov/41633382/)
- Mu (8-12 Hz over sensorimotor cortex): present when the motor system is at rest; suppressed by movement — [Wikipedia: Electroencephalography](https://en.wikipedia.org/wiki/Electroencephalography); functional review by Pineda — [Pineda, "The functional significance of mu rhythms"](https://bci.ucsd.edu/Papers_files/Pineda,%20J.A.%C2%A0%20The%20functional%20significance%20of%20mu%20rhythms.pdf) (not opened)
- Beta (13-30 Hz): low amplitude, symmetric, most evident frontally; associated with active thinking, focus, alertness, anxiety; also with state maintenance and motor inhibition — [Wikipedia: Electroencephalography](https://en.wikipedia.org/wiki/Electroencephalography); [PMC5897150, Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC5897150/table/T1)
- Sensorimotor beta power drops during movement preparation and rebounds after movement ends — [iMotions overview](https://imotions.com/blog/neural-oscillations/) (vendor blog); the post-movement beta rebound begins roughly 300-500 ms after movement ends and lasts about a second — [PeerJ 4492](https://peerj.com/articles/4492.pdf) (snippet-level)
- Gamma (>~30 Hz): associated with perceptual binding, memory, language, visual awareness; power rises during demanding tasks — [PMC5897150, Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC5897150/table/T1); [iMotions overview](https://imotions.com/blog/neural-oscillations/)
- The causal role of rhythms is debated; some may be epiphenomenal — [NeuroAnalyzer tutorial](https://neuroanalyzer.or.h7530498.hostingrd.pl/tutorials/oscillations_intro.html)

State markers and their ambiguity
- Workload: frontal theta rises with working-memory load (lane-change + n-back study); alpha-to-theta and theta-to-alpha ratios have been evaluated as workload indexes — [arXiv 2202.12937](https://arxiv.org/pdf/2202.12937) (preprint)
- Drowsiness/fatigue: a systematic review of driver EEG reports increased occipital alpha and increased frontal theta (frontal theta in 36.2% of findings) and that increased parietal alpha characterises mental fatigue in most studies; the same review advises that EEG detection of fatigue and drowsiness "should be done with caution", and at least one study found no time-on-task effect on theta — [J Res Clin Med systematic review](https://jrcm.tbzmed.ac.ir/FullHtml/jrcm-34638) (snippet-level)
- Resting alpha measures are among the most stable EEG traits: alpha ICC above 0.8 across 3 sessions spanning 30 days (Wang et al., 2022, n=60); 7-9 Hz power ICC above 0.94 (Meghdadi et al., 2024) — both as reported in [Inter- and Intra-Subject Variability in EEG: A Systematic Survey, arXiv 2602.01019](https://arxiv.org/html/2602.01019v1) (2026 preprint)

### Inferences
- Alpha goes up with eyes closed, with relaxation and with fatigue, and goes down with load and visual attention; theta goes up with both load (frontal midline) and drowsiness. A single band-power number therefore cannot identify a state without context (task, time on task, eyes open/closed). For the device this means band power can serve as a slow "user state" gauge (seconds to tens of seconds) but should not trigger discrete commands.
- The only rhythm change that is volitional, fast enough (about 0.5-2 s) and spatially specific enough to act as a command is mu/beta desynchronisation over the hand area (C3/C4), and it is strongest for a real or attempted movement. Because the planned system already uses a real finger movement, the mu/beta ERD and beta rebound accompanying that movement are available "for free" as a confirmation signal.
- Scalp gamma should be treated as unusable in a low-cost system: it is the smallest-amplitude band and overlaps the frequency range of muscle activity (the low-pass filtering at 35-70 Hz used to remove EMG, noted in the Wikipedia article, also removes most gamma).

### Gaps
- I did not find a peer-reviewed table of per-band scalp amplitudes (e.g. "alpha 20-100 µV eyes closed, beta <20 µV, mu <50 µV") in this session; the StatPearls "Normal EEG waveforms" page that carries such numbers was blocked by a browser check. Only the overall 10-100 µV range is sourced.
- Individual alpha frequency (peak frequency, its slowing with age) is described in the 2026 survey as reliable but without numbers in the part I could read.
- Pfurtscheller & Lopes da Silva (1999, Clin Neurophysiol), the canonical ERD/ERS timing source (ERD onset about 2 s before self-paced movement, contralateral then bilateral), was not retrieved; those timings are textbook values that I could not source here.

## 2. Event-related potentials and evoked responses: meaning, latency, amplitude, sites, single-trial detectability, reported accuracies

### Takeaway
Averaged ERPs are a few microvolts (about 1-10 µV) against 10-100 µV background EEG, so almost none is reliable on one trial; the practically usable ones are those where the stimulus is under system control and can be repeated (P300: about 5 repetitions for ~97% in a speller; SSVEP/c-VEP: 0.5-4 s of gaze for >90-95%) or where 75-85% single-trial accuracy is tolerable because the signal only vetoes or confirms (ErrP, about 80%). Motor imagery is the weakest mainstream control signal (about 70% two-class accuracy, roughly half of users below 70%).

### Cited Findings

Reference amplitudes and latencies (ERP CORE, Kappenman et al., NeuroImage 2021; 40 young adults, 30-channel lab-grade EEG; values are difference waves) — [PMC7909723](https://pmc.ncbi.nlm.nih.gov/articles/PMC7909723/)

| Component | Psychological meaning (task) | Site | Window (ms) | Mean amplitude µV (SD) | Peak latency ms (SD) | Effect size dz |
|---|---|---|---|---|---|---|
| N170 | face/object perception (faces vs cars) | PO8 | 110-150 | -3.37 (2.71) | 131 (13) | 1.24 |
| MMN | automatic auditory change detection (passive oddball) | FCz | 125-225 | -1.86 (1.22) | 188 (19) | 1.52 |
| N2pc | covert shift of visual attention to a lateral target | PO7/PO8 | 200-275 | -1.14 (1.15) | 253 (19) | 1.00 |
| N400 | semantic mismatch (unrelated vs related word) | CPz | 300-500 | -7.61 (3.27) | 370 (49) | 2.33 |
| P3 (P3b) | rare task-relevant target (active visual oddball) | Pz | 300-600 | 6.29 (3.39) | 409 (70) | 1.86 |
| LRP | hand-specific response preparation (response-locked) | C3/C4 | -100 to 0 | -2.40 (0.94) | -50 (16) | 2.56 |
| ERN | own error detected (response-locked, flankers) | FCz | 0-100 | -9.26 (5.90) | 54 (13) | 1.57 |

- Size and timing of these effects "varied widely across participants" even in a homogeneous young-adult sample; baseline noise also varied markedly; authors do not present the values as population norms — [PMC7909723](https://pmc.ncbi.nlm.nih.gov/articles/PMC7909723/)
- Follow-up work on the same data (standardized measurement error, SME) shows data quality differs strongly across components, participants and scoring method, and latency scores are noisier than amplitude scores — [PMC10245912](https://pmc.ncbi.nlm.nih.gov/articles/PMC10245912.1) (snippet-level)

P300 (P3a / P3b)
- P3b: parietal maximum, elicited by task-relevant targets; reflects "context updating" (revision of the mental model of the stimulus environment) and attention/memory operations; latency indexes stimulus-evaluation speed. P3a: fronto-central maximum, elicited by novel/distracter stimuli; stimulus-driven frontal attention. Generators: frontal (P3a) and temporo-parietal junction (P3b); P3a linked to dopamine, P3b to the locus-coeruleus noradrenaline system (largely animal evidence) — [Polich 2007, Clin Neurophysiol, PMC2715154](https://pmc.ncbi.nlm.nih.gov/articles/PMC2715154/)
- Amplitude grows as target probability falls and shrinks with short target-to-target intervals (probability effects vanish at intervals of 6-8 s or longer), with divided attention/dual tasks, with higher memory load and with low arousal; passive viewing gives smaller P300 than active tasks — [Polich 2007](https://pmc.ncbi.nlm.nih.gov/articles/PMC2715154/)
- Test-retest reliability 0.50-0.80 for amplitude, 0.40-0.70 for latency; highly similar in monozygotic twins — [Polich 2007](https://pmc.ncbi.nlm.nih.gov/articles/PMC2715154/)
- Single trial: the P300's low SNR makes it "almost undetectable in a single trial", so spellers repeat the flash sequence and average; accuracy can be traded between inter-stimulus interval and number of repetitions — [Artzi & Shriki, arXiv 1901.03299](https://arxiv.org/pdf/1901.03299v1.pdf)
- Benchmark: 54 subjects, 6x6 speller, 5 sequences of 12 flashes (80 ms flash, 135 ms ISI): 96.7% character accuracy, about 21 bits/min; 11.1% of users below 90% — [Lee et al. 2019, GigaScience](https://academic.oup.com/gigascience/article/8/5/giz002/5304369)
- Dynamic stopping (stop repeating once classifier confidence is sufficient) significantly increased accuracy and communication rate across 26 users — [ETSU BCI lab, dynamic stopping](https://oupub.etsu.edu/cas/psychology/bcilab/documents/dynstop.pdf) (snippet-level)

N2 / N2pc, MMN
- N2pc: about 1 µV, 200-275 ms, contralateral posterior sites; the smallest of the seven ERP CORE effects (dz = 1.00) — [PMC7909723](https://pmc.ncbi.nlm.nih.gov/articles/PMC7909723/)
- MMN: about -1.9 µV at FCz, peak about 190 ms, elicited passively (no task) by deviant sounds — [PMC7909723](https://pmc.ncbi.nlm.nih.gov/articles/PMC7909723/)

Error signals: ERN, Pe, FRN, ErrP
- ERN: fronto-central negativity about 50-100 ms after an erroneous response, followed by a centro-parietal positivity (Pe). FRN: 200-300 ms after negative feedback. In BCI use (watching a machine err), the error-minus-correct wave at FCz shows a positive peak near 200 ms, a larger negativity near 250 ms and a larger positivity near 320 ms. Variants: response, feedback, observation, interaction ErrPs — [Chavarriaga, Sobolewski & Millán 2014, Front Neurosci](https://www.frontiersin.org/articles/10.3389/fnins.2014.00208/full)
- Single-trial decoding accuracy is "typically about 80%" (studies range from ~70% to 91%; one cross-subject result near chance); classifiers favour the "correct" class because errors are the minority (~20%) in training; classifiers kept performance several months after calibration in two studies — [Chavarriaga et al. 2014](https://www.frontiersin.org/articles/10.3389/fnins.2014.00208/full)
- ErrPs persist at 40-50% error rates but with smaller amplitude; monitoring (passive watching) yields smaller ErrPs than active control; attention/engagement modulate amplitude — [Chavarriaga et al. 2014](https://www.frontiersin.org/articles/10.3389/fnins.2014.00208/full)
- Used as a corrective channel: motor-imagery error reduced from ~30% to under 9% (2 subjects, Ferrez & Millán 2008); MI accuracy ~70% to 80% online (13 subjects, Kreilinger 2009); about 40% gain in P300-speller writing speed (12 subjects, Schmidt 2012) — [Chavarriaga et al. 2014](https://www.frontiersin.org/articles/10.3389/fnins.2014.00208/full)
- A 2023 survey comparing pipelines on 11 datasets found ErrP detection accuracy varies widely across studies and depends mainly on the task and on signal quality (morphology, SNR); shrinkage-regularised LDA was the most robust classifier — [Yasemin et al., survey (arXiv 2301.06555 mirror)](https://bohrium.dp.tech/paper/arxiv/2301.06555); [poster](https://web.isr.uc.pt/wp-content/uploads/2022/08/OpenDay-ISR-Poster-YaseminMine.pdf) (snippet-level)
- A 2022 editorial lists the open problems as "low accuracy of single-trial detection, calibration requirement, low generalization" — [Pires et al. 2022, Front Hum Neurosci](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2022.984254/pdf); ErrPs are classifiable in stroke users but need user- and session-specific calibration — [PMC8472485](https://pmc.ncbi.nlm.nih.gov/articles/PMC8472485)

Language components: N400 / P600
- N400: monophasic negativity 200-600 ms, peaking near 400 ms, centro-parietal, larger for less expected words (indexes meaning processing/semantic expectancy) — [Kutas & Federmeier review, PMC4052444](https://pmc.ncbi.nlm.nih.gov/articles/PMC4052444) (snippet-level); ERP CORE: -7.6 µV, peak 370 ms at CPz — [PMC7909723](https://pmc.ncbi.nlm.nih.gov/articles/PMC7909723/)
- P600: parietal positivity associated with syntactic reanalysis/anomaly and inferential processing — [Kaan 2007 overview](https://www.ehu.eus/HEB/KEPA/kaan2007.pdf) (snippet-level)

Slow preparatory potentials: CNV, readiness potential, LRP
- CNV (Walter et al., 1964): slow negativity between a warning and an imperative stimulus, related to expectancy, attention and preparation — [McMaster ERP tutorial (after Fabiani, Gratton & Coles)](https://brain.mcmaster.ca/ERP.tutorial/ERP%20Components.htm) (snippet-level)
- LRP: -2.4 µV at C3/C4 in the last 100 ms before the response, peak about 50 ms before it; the largest effect size of the ERP CORE set (dz = 2.56) — [PMC7909723](https://pmc.ncbi.nlm.nih.gov/articles/PMC7909723/)
- Movement-related cortical potentials (readiness potential family) begin about 1.5-2 s before movement onset — [Front Neurosci 2015, fnins.2015.00527](https://www.frontiersin.org/articles/10.3389/fnins.2015.00527/full) (snippet-level; see section 3)

Visual evoked channels: SSVEP and c-VEP
- SSVEP benchmark, 54 subjects, 4 targets (5.45, 6.67, 8.57, 12 Hz), 4 s windows, CCA, no subject training: 95.1% accuracy; 10.2% of users below 90% — [Lee et al. 2019](https://academic.oup.com/gigascience/article/8/5/giz002/5304369)
- High-speed SSVEP spelling (Chen et al., PNAS 2015): up to 5.32 bits/s, about 60 characters/min, at the time the highest of any BCI speller including invasive — [MedicalXpress summary of Chen 2015](https://medicalxpress.com/news/2015-10-fast-noninvasive-brain-computer-interface.html)
- Later cued-spelling figures: ~267 bits/min (Chen) and ~325 bits/min (Nakanishi, TRCA) as cited by a 2019 Scientific Reports paper, which also argues cued-spelling rates overestimate free communication — [Sci Rep 2019, s41598-019-55166-y](https://link.springer.com/content/pdf/10.1038/s41598-019-55166-y.pdf) (snippet-level); a 2020 study reported an online average of 330.4 bits/min and peak 420.2 bits/min — [Sensors 2020, PMC7435370](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7435370/) (snippet-level; attribution of the number to this paper should be verified)
- c-VEP: 2021 literature review (Martínez-Cagigal et al., J Neural Eng) concludes c-VEP BCIs give accurate control with many commands, high selection speed and in some designs no calibration — [UVaDOC accepted manuscript](https://uvadoc.uva.es/handle/10324/66001) (snippet-level)
- c-VEP calibration trade-off (2025): 95% average accuracy within a 2 s decoding window required 28.7 ± 19.0 s of calibration for binary codes (148.7 ± 72.3 s for non-binary); best binary checkerboard condition exceeded 95% with 7.3 s calibration — [Reevaluating performance in c-VEP BCIs, UVaDOC](https://uvadoc.uva.es/handle/10324/80692) (snippet-level)
- Under limited calibration, c-VEP ITR "usually stays around 100 bits per minute" — [High-performance cVEP-BCI under minimal calibration, arXiv 2311.11596 (via index)](https://arxiv.deeppaper.ai/papers/2311.11596v1/similar?locale=en) (preprint, snippet-level)
- Wet electrodes outperformed dry electrodes on accuracy and ITR in a c-VEP speller (8 subjects, 2023) — [Front Hum Neurosci 2023](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2023.1288438/pdf) (snippet-level)
- Broadband "white-noise" VEP claim: 40 classes decoded from 0.1 s of EEG and a "record of 50 bps" versus an estimated channel maximum of ~63 bps — [arXiv 2308.13232](https://arxiv.org/abs/2308.13232) (2023 preprint; see caution in section 6)

Sensorimotor rhythm (SMR) desynchronisation: executed, attempted, imagined movement
- ERD/ERS occur without overt movement (motor imagery), generally weaker than for executed movement — [Front Psychol 2020, fpsyg.2020.00057](https://www.frontiersin.org/articles/10.3389/fpsyg.2020.00057) (snippet-level)
- In people with cervical spinal cord injury, attempted or imagined movement of impaired limbs produced reduced motor-cortex activity compared with able-bodied controls (MEG, 2017) — [PMC5646191](https://pmc.ncbi.nlm.nih.gov/articles/PMC5646191) (snippet-level)
- Two-class left/right hand motor imagery, 54 subjects, CSP+LDA: 71.1% mean accuracy; 53.7% of users below the 70% "control" threshold — [Lee et al. 2019](https://academic.oup.com/gigascience/article/8/5/giz002/5304369)
- Second large dataset (25 subjects x 5 days): best within-session accuracy 68.8% (FBCNet); cross-session 53.7% (near chance); 78.9% after cross-session adaptation — [Ma et al. 2022, Sci Data, PMC9436944](https://pmc.ncbi.nlm.nih.gov/articles/PMC9436944/)
- A 2024 J Neural Eng benchmark (MOABB pipelines) found no significant difference between deep CNNs (EEGNet, Shallow/Deep ConvNet) and Riemannian-geometry classifiers in within-session, cross-session or cross-subject evaluation — [Eder, Xu & Grosse-Wentrup 2024](https://eprints.cs.univie.ac.at/8125) (snippet-level)

### Inferences
- Ranking by usability for a low-cost screen-control system (my synthesis of the numbers above):

| Signal | Usable for control? | Why |
|---|---|---|
| SSVEP / c-VEP | Yes, best non-invasive channel | >95% in 2-4 s with no or seconds-to-minutes of calibration, ~90% of users; occipital electrodes only; but needs flickering targets and is gaze-dependent |
| P300 (P3b) | Yes, slow | ~97% after ~5 repetitions (several seconds per selection, ~21 bits/min); works with few parietal electrodes; attention- and fatigue-sensitive |
| Mu/beta ERD with real finger movement | Yes, as confirmation | Real movement gives the strongest ERD and an LRP; EMG/switch already supplies the command, EEG can corroborate |
| ErrP | Yes, as veto/"undo" or adaptation signal only | ~80% single trial, needs a discrete, time-locked machine action and per-user calibration |
| Motor imagery (no movement) | Marginal | ~70% two-class, about half of naive users below threshold, collapses across days without recalibration |
| LRP / readiness potential | Marginal as early predictor | Large effect when averaged, but single-trial detection 60-80% TPR with high false positives (section 3) |
| N2pc, MMN, N400, P600, CNV | No (for control) | 1-8 µV effects needing tens to hundreds of averaged trials, and tied to specific stimulus designs; useful only as research probes or passive indicators |

- In the P300 and VEP paradigms the selection is made by where the user looks/attends. A system that already tracks gaze gets target identity from the eye tracker faster than from EEG; the EEG contribution worth having is the intent/confirmation dimension (attended vs merely looked-at, error after a wrong selection).
- ERP CORE values come from gel electrodes in a shielded lab with artifact rejection. Low-cost dry-electrode systems should expect smaller effective effect sizes; the 2023 c-VEP wet-vs-dry result points the same way.

### Gaps
- Number of trials needed to resolve each ERP by averaging (e.g. Boudewyn et al. 2018 guidance) was not retrieved; ERP CORE's per-condition trial counts were not in the text I could read.
- No sourced amplitude for the feedback-related negativity or the CNV; no sourced single-trial accuracies for N2pc, MMN or N400 decoding.
- P3a/P3b explicit latency ranges (P3a ~250-300 ms vs P3b ~300-600 ms) are textbook values not given numerically in the Polich text I could read; only the 250-500 ms example window and the ERP CORE P3 peak (409 ms) are sourced.
- The Chen 2015 figures conflict across secondary sources (5.32 bits/s ≈ 319 bits/min vs "~267 bits/min"); most likely one is the best-subject peak and the other the group mean, but I did not open the PNAS paper to confirm.
- I found no confirmed, peer-reviewed 2025-2026 record for SSVEP/c-VEP ITR; the highest measured speller figure I can source is the 2020 result (330 bits/min mean, cue-guided).
- Typical SSVEP amplitude in µV and the dependence of SSVEP/c-VEP on overt gaze (performance loss under covert attention) were not sourced in this session.

## 3. What the brain does before a voluntary action, and how early intention can be detected

### Takeaway
A slow negative potential over motor areas (readiness potential, RP) starts 1.5-2 s before self-paced movement in averaged data, but since Schurger et al. (2012) it is no longer safe to read it as "the brain's decision": it may be the average of ongoing noise that happened to cross a threshold, and as of 2023 early-decision and late-decision models are judged "equally plausible". In practice, single-trial EEG detects an upcoming movement only a few hundred milliseconds ahead (roughly 200-500 ms) with 60-85% true-positive rates and substantial false positives.

### Cited Findings
- The RP is a slow, negative-going EEG signal over motor-related regions, visible "even hundreds of ms before the time of the conscious decision to move"; first described by Kornhuber & Deecke (1965); Libet et al. (1983) used it to argue the brain "decides" before awareness — [Bogler, Grujičić & Haynes 2023, Front Psychol](https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1271180/full)
- Movement-related cortical potentials begin about 1.5-2 s before movement onset — [fnins.2015.00527](https://www.frontiersin.org/articles/10.3389/fnins.2015.00527/full) (snippet-level)
- Schurger, Sitt & Dehaene (PNAS 2012): a leaky stochastic accumulator (constant "urgency"/imperative input + Gaussian noise + leak) with a threshold reproduces the RP's shape and the waiting-time distribution; on this account the RP is the back-averaged trace of fluctuations that crossed threshold, so the decision is late and the RP is pre-decisional, not a decision signal — [Schurger et al. 2012, PNAS](https://doi.org/10.1073/pnas.1210467109); described in [Bogler et al. 2023](https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1271180/full)
- Schurger, Hu, Pak & Roskies (2021, Trends Cogn Sci) argue this reinterpretation "undermines its relevance for classic arguments against free will" — [Trends Cogn Sci 2021](https://doi.org/10.1016/j.tics.2021.04.001) (snippet-level)
- Counter-arguments (2023): no directly measured evidence that stochastic fluctuations generate the RP (they are latent model variables); a linear ballistic accumulator with no within-trial noise (an early-decision model) fits RP and waiting-time data equally well; in the model the deterministic imperative is "quantitatively the dominant input" (mean input 0.7 vs noise ≈ 0); conclusion: "both early and late decision models appear to be equally plausible" and "the debate ... is still not settled" — [Bogler et al. 2023](https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1271180/full)
- Meta-analysis of Libet-style experiments (Braun, Wessler & Friese, Neurosci Biobehav Rev 2021): the temporal pattern is largely consistent with Libet's, but only six studies address the key comparison (brain activity vs reported intention), the pooled effect is highly uncertain, and some of Libet's findings are "more fragile than anticipated" — [Saarland University repository](https://universaar.uni-saarland.de/handle/20.500.11880/36676?locale=en) (snippet-level)
- The reported time of conscious intention (W) is shaped by the procedure: participants with prior experience reporting movement time gave significantly earlier W reports — [Bredikhin et al., summarised in search with Braun et al.](https://neurosciencenews.com/libet-free-will-23756/) (news summary, snippet-level)
- A 2021 review ("the rise and fall of the readiness potential and Libet's clock") covers the replications and the view that the RP may be partly an artifact of back-averaging — [PubMed 34325185](https://pubmed.ncbi.nlm.nih.gov/34325185/) (snippet-level)
- Deliberate vs arbitrary choices: Maoz et al. (eLife 2019) tested whether the RP generalises from arbitrary (Libet-type) to deliberate, consequential decisions; the RP was present for arbitrary choices and absent/strongly reduced for deliberate ones — [Maoz et al. 2019, eLife](https://people.socsci.tau.ac.il/mu/mudriklab/files/2020/09/elife_2019.pdf) (result stated from prior knowledge of the paper; not re-read this session)

How early intention is detectable on single trials
- Stroke patients, closed-loop exoskeleton (2016): true-positive rate 62.7 ± 21.4% (day 4) and 67.1 ± 14.6% (day 5), false-positive rate near 28%, intent detected 367 ± 328 ms before movement onset — [Front Neurosci 2016, fnins.2016.00122](https://www.frontiersin.org/articles/10.3389/fnins.2016.00122/full) (snippet-level)
- Healthy subjects, ballistic MRCP (2015): TPR ~70% at a detection latency of ~200 ms — [fnins.2015.00527](https://www.frontiersin.org/articles/10.3389/fnins.2015.00527/full) (snippet-level; sign convention of "latency" relative to onset not checked)
- Xu et al. (IEEE TBME 2014): locality-preserving projection + LDA gave TPR 79 ± 11% vs 68 ± 10% for a matched filter, with fewer false positives — [Xu et al. 2014](https://typeset.io/pdf/enhanced-low-latency-detection-of-motor-intention-from-eeg-3g17ev68g3.pdf) (snippet-level)
- Best case in a thesis: TPR 85 ± 17% for fast, forceful movements, detected about 0.5 s before onset — [Aalborg University MSc thesis](https://projekter.aau.dk/projekter/files/63486180/Report.pdf) (not peer reviewed, snippet-level)

### Inferences
- The averaged RP's 1-2 s lead does not translate into a 1-2 s single-trial prediction: the early part is tiny, slow (<1 Hz, where drift and skin potentials dominate, worst with dry electrodes) and, under the accumulator view, not yet a commitment. Realistic lead time for a control system is a few hundred ms, with a false-positive rate (tens of percent in the sourced studies) that is too high to act on alone.
- For this system the natural design is the reverse: use the finger sensor as the ground-truth trigger and use pre-movement EEG (LRP/ERD in the final ~200-500 ms) only to pre-arm or corroborate, e.g. to reject accidental finger twitches not preceded by preparation. The sourced numbers do not support replacing the finger with an EEG "intent click".
- Whichever model is right, both agree the last ~100-200 ms before movement carries the most decodable, lateralised signal (LRP dz = 2.56 when averaged).

### Gaps
- Libet's canonical numbers (RP onset about -550 ms for unplanned acts, reported intention W about -200 ms, EMG at 0) and Schultze-Kraft et al. (PNAS 2016; "point of no return" about 200 ms before movement in an EEG-BCI duel) were not retrieved from primary sources in this session; treat as well-known but unverified here.
- Typical RP amplitude at Cz (textbook: roughly 5-10 µV averaged) not sourced.
- I found no 2025-2026 primary paper that resolves early vs late decision models; the 2023 Frontiers paper is the latest assessment I can cite.
- No sourced figure for false positives per minute during rest for asynchronous ("brain switch") detection.

## 4. Passive decoding of mental states (attention, workload, fatigue, drowsiness, emotion, surprise) and its practical reliability

### Takeaway
Within one person and one session, workload/fatigue classifiers report 85-98%, but accuracy falls by roughly 15-20 points (or to chance) on a new day or a new person, and EEG emotion recognition in particular is undermined by data leakage and non-standard evaluation: leaky splits yield 88-99% where subject-grouped evaluation collapses to chance. Reliable passive use today is limited to coarse, slowly varying states (alert vs drowsy, low vs high load) with per-user calibration, plus event-locked "surprise/error" responses.

### Cited Findings
- Workload: inter-session and inter-subject variation is listed as a main open gap in a systematic review of deep-learning workload detection — [arXiv 2309.07163](https://export.arxiv.org/pdf/2309.07163) (preprint); passive-BCI models show high cross-subject variability and per-user calibration is the standard workaround — [Albuquerque et al. 2022, Front Artif Intell](https://frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2022.992732/pdf) (snippet-level)
- Within- vs cross-session: 98.5% (n-back) and 95.5% (arithmetic) within session vs 80.5% and 74.4% across sessions even with feature adaptation — [2025 preprint](https://storage.prod.researchhub.com/uploads/papers/2025/11/22/755033v1.full.pdf) (preprint, snippet-level); 97.7% training vs 83.3% on a new session — [Sharma, Neuroergonomics 2021](https://neuroergonomicsconference.um.ifi.lmu.de/wp-content/uploads/submissions/Sharma-Mental%20workload%20classification-220.pdf) (conference abstract, snippet-level); about 50% on a three-level cross-session task (chance 33%) in the 2021 passive-BCI hackathon — [Bolton, Neuroergonomics 2021](https://neuroergonomicsconference.um.ifi.lmu.de/wp-content/uploads/submissions/Bolton-EEG%20Mental%20Workload%20Classification%20with%20Random%20Forest-222.pdf) (snippet-level); cross-task accuracy 68.6% after domain adaptation with wireless EEG — [Adewale & Panoutsos 2021](https://www.scitepress.org/Papers/2021/102513/102513.pdf) (snippet-level)
- Fatigue/drowsiness markers (alpha and theta increases) are inconsistent across studies and should be used "with caution" — [driver-EEG systematic review](https://jrcm.tbzmed.ac.ir/FullHtml/jrcm-34638) (snippet-level)
- Vigilance and P300: lower vigilance decreases P300 amplitude and increases latency; the amplitude loss could be restored by motivation (monetary reward), the latency increase could not — [Front Hum Neurosci 2020, fnhum.2020.00207](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2020.00207/full) (snippet-level)
- Surprise/novelty and error: P3a to novel distracters, P3b to rare targets — [Polich 2007](https://pmc.ncbi.nlm.nih.gov/articles/PMC2715154/); MMN to unattended auditory deviants — [ERP CORE](https://pmc.ncbi.nlm.nih.gov/articles/PMC7909723/); ErrP/FRN to perceived errors, ~80% single trial — [Chavarriaga et al. 2014](https://www.frontiersin.org/articles/10.3389/fnins.2014.00208/full)
- Emotion — leakage: a 2025 preprint on EEG deep-learning evaluation argues data leakage is "undermining the domain with potentially overestimated performance claims" and that non-nested validation favours overfit large models — [arXiv 2505.13021](https://arxiv.org/pdf/2505.13021v1.pdf) (preprint; covers BCI and clinical EEG, not emotion only)
- Emotion/stress — size of the effect: with subject leakage, relax-vs-stress accuracy reaches 88.2-99.2%; under subject-grouped evaluation it collapses to chance or below — [Preprints.org 202609.1327](https://www.preprints.org/manuscript/202609.1327) (2026 preprint, snippet-level; stress, not discrete emotion)
- A 2025 review of 101 studies on the DEAP dataset states that "the reliability of affective state estimation using EEG data is in question" given the variability in reported performance and lack of standard evaluation protocols — [via Emergent Mind index of arXiv 2508.02417](https://www.emergentmind.com/papers/2508.02417) (preprint, snippet-level; attribution of the quote to this arXiv ID should be verified)
- Cross-subject (leave-one-subject-out) evaluation is the hardest and most practically relevant setting; subject-dependent splits are the most favourable and give the highest scores — [EEGFuseNet, arXiv 2102.03777](https://arxiv.org/pdf/2102.03777) (snippet-level)

### Inferences
- A defensible reading of the literature: any EEG emotion/"mental state" accuracy above ~90% should be assumed to come from within-subject or leaky splits until shown otherwise. Emotion labels (self-report of valence/arousal while watching videos) are themselves noisy, and facial/neck muscle and eye activity co-vary with emotion, so part of the "EEG" signal may be EMG/EOG. I could not source this last point this session; it is flagged as an inference.
- What is usable passively in a low-cost device: (a) a slow drowsiness/engagement index from theta/alpha trends normalised to the same user's baseline that day; (b) a load index from frontal theta vs parietal alpha if frontal and parietal sites are available; (c) event-locked error/surprise detection around the system's own actions. Valence/emotion decoding should be labelled as not reliable.
- Because all passive markers drift across days, each session needs a short baseline (eyes open/closed, rest) for normalisation.

### Gaps
- No single meta-analysis quantifying the cross-session/cross-subject accuracy drop for workload was found; the figures above are individual studies of mixed quality (several conference abstracts/preprints).
- I did not find a late-2026 peer-reviewed audit giving a consensus "true" cross-subject accuracy for valence/arousal on DEAP/SEED; the specific numbers in the DEAP review were not retrieved.
- Attention decoding per se (e.g. sustained-attention lapses, auditory attention decoding) was not specifically sourced.

## 5. Individual differences, "BCI illiteracy/inefficiency", day-to-day drift, effects of age, fatigue and attention

### Takeaway
Between-person differences dominate: about 10-30% of users (up to ~50% by a 70% criterion in naive users) cannot control a motor-imagery BCI, versus about 10% for P300 and SSVEP, and ability in one paradigm barely predicts ability in another. Signals also drift across days (motor-imagery classifiers fall from ~69% to ~54% on a different day without adaptation), while P300 amplitude declines with age, low arousal and fatigue.

### Cited Findings
- Lee et al. 2019 (54 subjects, 2 days): share below threshold — motor imagery 53.7% (threshold 70%), P300/ERP 11.1% (threshold 90%), SSVEP 10.2% (threshold 90%); only 27.8% (15/54) were "literate" in all three; none failed all three. Cross-paradigm correlations were weak (MI vs ERP r = -0.04, MI vs SSVEP r = 0.06, SSVEP vs ERP r = 0.34). Subject-to-subject SD: about 15-20 points for MI, 5-6 for ERP, 9-11 for SSVEP. Session means did not differ significantly — [Lee et al. 2019, GigaScience](https://academic.oup.com/gigascience/article/8/5/giz002/5304369)
- Berlin group estimate: 15-30% of users do not reach control with SMR/motor-imagery BCIs (Vidaurre & Blankertz 2010) — [Brain Topography 2010](https://link.springer.com/article/10.1007/s10548-009-0121-6) (snippet-level)
- Large SMR screening study: prevalence "in general established to be 10-50%"; about 20% of users gain no control and another 30% only poor control; the authors prefer "BCI inefficiency" (the system's failure to handle the user's signals) to "illiteracy" — [PMC6347432](https://pmc.ncbi.nlm.nih.gov/articles/PMC6347432) (snippet-level)
- No survey of MI-BCI inefficiency rates in motor-impaired patients was found by a 2020 review — [Brain Science Advances 2020](https://https-sage-cnpereading-com-443.webvpn1.xju.edu.cn/doi/10.26599/BSA.2020.9050021) (snippet-level)
- Day-to-day drift (25 subjects, 5 days, 2-3 days apart, left/right hand MI): within-session 68.8% vs cross-session 53.7%; with adaptation on half of the new session's data 70.5%, with all of it 78.9%; one subject reached 90% cross-session — [Ma et al. 2022, Sci Data](https://pmc.ncbi.nlm.nih.gov/articles/PMC9436944/)
- Non-stationarity makes "frequent recalibration unavoidable" in many BCIs — [Non-Stationarity in Brain-Computer Interfaces, arXiv 2512.15941](https://arxiv.org/html/2512.15941v1) (2025 preprint, snippet-level)
- Variance decomposition (Melnik et al. 2017, N=4): subjects 32% of variance, recording system 9%, session 1%; electrode placement varies 3.9-7.2 mm between subjects (Scrivener & Reader 2022) — as reported in [arXiv 2602.01019](https://arxiv.org/html/2602.01019v1) (2026 preprint survey)
- ErrP classifiers stayed usable months later in two studies, but other work finds user- and session-specific calibration is needed — [Chavarriaga et al. 2014](https://www.frontiersin.org/articles/10.3389/fnins.2014.00208/full); [PMC8472485](https://pmc.ncbi.nlm.nih.gov/articles/PMC8472485)
- Age: P300 latency shortens through childhood and lengthens with normal ageing; amplitude declines with ageing — [Polich 2007](https://pmc.ncbi.nlm.nih.gov/articles/PMC2715154/); lifespan target ranges — [bioRxiv 2021.10.25.465715](https://www.biorxiv.org/content/10.1101/2021.10.25.465715.full.pdf) (preprint, snippet-level)
- Arousal/attention: low-arousal individuals show smaller P300; dual tasks and memory load reduce amplitude; a P3a is observed in only about 10-15% of normal young adults in a plain auditory oddball task — [Polich 2007](https://pmc.ncbi.nlm.nih.gov/articles/PMC2715154/)
- Fatigue: reduced vigilance lowers P300 amplitude and delays latency; motivation restores amplitude only — [fnhum.2020.00207](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2020.00207/full) (snippet-level)
- Reliability: P300 test-retest 0.50-0.80 (amplitude), 0.40-0.70 (latency) — [Polich 2007](https://pmc.ncbi.nlm.nih.gov/articles/PMC2715154/); resting alpha ICC > 0.8 over 30 days — [arXiv 2602.01019](https://arxiv.org/html/2602.01019v1)
- Sensor type matters: wet electrodes beat dry on c-VEP accuracy and ITR — [Front Hum Neurosci 2023](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2023.1288438/pdf) (snippet-level)

### Inferences
- "Share of users affected" depends almost entirely on the threshold and paradigm: ~10% for stimulus-driven paradigms (P300, SSVEP), 15-30% (classic estimate) to ~50% (70% threshold, naive users, short calibration) for motor imagery. Report it as a range with the definition attached.
- Since paradigm abilities are nearly uncorrelated and nobody failed all three in Lee et al., a multimodal system that lets each user fall back on whichever signal works for them is well supported; so is the plan to combine EEG with non-brain channels (gaze, finger), which do not have an "illiteracy" problem of this size.
- Design requirement implied by the drift data: a per-session calibration or online adaptation step is not optional for motor-imagery-type features; evoked responses (SSVEP/c-VEP) need seconds to a couple of minutes.

### Gaps
- Quantitative effects of age on SSVEP amplitude and on motor-imagery ERD, and of time of day, were not found in the parts of the 2026 survey I could read.
- No sourced estimate of within-session decline (e.g. accuracy loss per 30 min of use) for SSVEP or P300 spellers.
- Whether "inefficiency" persists with modern adaptive/deep decoders and longer training (co-adaptive training reportedly rescues some users) was not sourced with numbers.

## 6. Physical limits of scalp EEG, and what experts say is impossible versus merely hard

### Takeaway
The skull spatially low-pass filters cortical activity so that raw scalp potentials resolve sources only at about 5-9 cm (2-3 cm with surface-Laplacian processing), deep and sulcal sources are strongly attenuated, and signals are microvolts against larger noise; as a result the best non-invasive control channels are visual evoked responses at up to roughly 5 bits/s under ideal cued conditions, while content-level decoding (words, imagined speech, free text) from EEG remains unreliable — EEG typing-decoding reached only a 67% character error rate in 2025 versus 32% for MEG, and several "EEG-to-text" results did no better than noise inputs.

### Cited Findings
Spatial and temporal blurring
- Scalp-potential spatial resolution is "around 5 to 9 cm"; volume-conduction mixing by the skull and other tissues is "the main cause of the poor spatial resolution"; potentials look similar at electrodes up to 7 cm apart — [Burle et al. 2015, Int J Psychophysiol, PMC4548479](https://pmc.ncbi.nlm.nih.gov/articles/PMC4548479/)
- Surface Laplacian / current source density improves this to about 2-3 cm (distinct time courses at electrodes 2.5 cm apart) — [Burle et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4548479/); a modelling study of the forward problem also puts the limit near 2 cm — [CMMM 8(3)](https://emis.univie.ac.at/journals/HOA/CMMM/Volume8_3/690504.pdf) (snippet-level)
- Spatial smearing also degrades effective timing: in simulation a true 150 ms latency difference between two sources appeared as 73 ms at the scalp (144 ms after CSD) — [Burle et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4548479/) (two-dipole, noise-free simulation; magnitude is configuration-dependent)
- Three limiting factors: distortion by the head volume conductor, low signal-to-noise ratio, limited spatial sampling; denser arrays help mainly when noise is low — [Pizzagalli, Handbook of Psychophysiology chapter](https://depressioninstitute.uci.edu/wp-content/uploads/sites/37/pizzagalli_handbookphysiology07.pdf) (snippet-level)
- Depth: field strength falls with the square of distance; deep/midline structures contribute little; no unique source can be reconstructed from scalp data (inverse problem); action potentials are not captured — [Wikipedia: Electroencephalography](https://en.wikipedia.org/wiki/Electroencephalography)

Information-rate ceilings
- Highest well-documented speller rates are visual-evoked: up to 5.32 bits/s (~60 characters/min) in Chen et al. 2015 — [MedicalXpress on Chen 2015 PNAS](https://medicalxpress.com/news/2015-10-fast-noninvasive-brain-computer-interface.html); 330 bits/min mean (5.5 bits/s) online, cue-guided, in 2020 — [PMC7435370](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7435370/) (snippet-level)
- Cued-spelling ITRs likely overestimate free communication speed — [Sci Rep 2019](https://link.springer.com/content/pdf/10.1038/s41598-019-55166-y.pdf) (snippet-level)
- A 2019 preprint reported >1200 bit/min in a non-spelling discrimination task but 175 bit/min for actual spelling — [bioRxiv 546986](https://www.biorxiv.org/content/10.1101/546986v1.full.pdf) (preprint, snippet-level)
- A 2023 preprint estimates the maximum information rate of the visual-evoked EEG channel at ~63 bps with white-noise stimulation and claims a "record of 50 bps" — [arXiv 2308.13232](https://arxiv.org/abs/2308.13232) (preprint; no journal reference on the arXiv page; no independent confirmation found; the figure is ~10x published speller ITRs, so it is evidently a different quantity from Wolpaw speller ITR and must not be compared directly)
- Other paradigms for scale: P300 speller ~21 bits/min at 96.7% accuracy; two-class motor imagery ~71% accuracy — [Lee et al. 2019](https://academic.oup.com/gigascience/article/8/5/giz002/5304369)

What is not (yet) decodable non-invasively
- Typing decoded from brain activity (Meta "Brain2Qwerty", Feb 2025, 35 volunteers typing memorised sentences): MEG character error rate 32% (best subject 19%, worst 45%); EEG character error rate 67% — [arXiv 2502.17480](https://arxiv.org/html/2502.17480v1) (preprint at time of search; snippet-level). Note this decodes the motor act of typing, not thought.
- "Are EEG-to-Text Models Working?" (Jo et al., 2024): open-vocabulary EEG-to-text models performed similarly or better on pure noise than on real EEG, and earlier studies inflated scores through implicit teacher forcing at evaluation — [arXiv 2405.06459](https://arxiv.org/abs/2405.06459) (preprint)
- Imagined speech: fewer than 6% of studies report real-time decoding (J Neural Eng systematic review, 2025) — [PubMed 40490003](https://pubmed.ncbi.nlm.nih.gov/40490003/) (snippet-level); invasive methods "more easily exceeded" the 70% usability threshold, unlike non-invasive ones (2022 review) — [PMC9086783](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9086783/) (snippet-level); a 2026 narrative review says transfer learning has not resolved "restricted vocabularies, inconsistent evaluation" — [IJACSA 2026](https://thesai.org/Downloads/Volume17No1/Paper_36-EEG_Based_Imagined_Speech_Decoding.pdf) (snippet-level, lower-tier venue)
- Non-invasive BCIs lag invasive ones on communication rate, partly from limited data volume and quality — [arXiv 2510.24733](https://arxiv.org/pdf/2510.24733) (2025 preprint, snippet-level)

### Inferences
- "Never" versus "hard today" (my synthesis; no source states it in exactly these terms):
  - Physically excluded for scalp EEG: single-neuron or small-population activity; sources separated by less than ~2 cm; reliable signals from deep structures (hippocampus, amygdala, brainstem); broadband high-gamma (the carrier of most invasive speech/motor decoding) at usable SNR. These follow from volume conduction, 1/r² fall-off and the need for large synchronous populations, none of which better algorithms change.
  - Therefore very unlikely ever from scalp EEG alone: open-vocabulary inner speech, arbitrary "thought content", individual finger kinematics at invasive-like fidelity.
  - Hard today but improving: day-to-day and cross-user generalisation (adaptation, large pretrained models), dry-electrode evoked-response BCIs with seconds of calibration, coarse state monitoring, error/intent corroboration.
- Rate arithmetic for the design: a gaze + finger-click interface delivers selections far faster than 5 bits/s only with respect to pointing; EEG cannot compete as the primary pointer. Its defensible roles are (1) confirmation/veto (ErrP, ~80% single trial), (2) intent corroboration (pre-movement ERD/LRP, attention-modulated VEP/P300 to distinguish "looking at" from "wanting"), (3) slow adaptation of the interface to fatigue/load.
- The 5-9 cm blur means a low-cost headset needs few electrodes if they are in the right places: occipital (O1/Oz/O2) for VEPs, parietal-central midline (Pz/Cz) for P300, C3/C4 for mu/beta and LRP, FCz for ErrP/ERN. More channels help mostly via spatial filtering (Laplacian/CSP) when noise is low.

### Gaps
- I found no peer-reviewed information-theoretic "ceiling" for scalp-EEG ITR; the only quantitative estimate is the 2023 preprint above, which I could not verify.
- No retrieved position paper (Wolpaw, Millán, Lotte, Müller/Blankertz) explicitly listing what "can never" be decoded non-invasively; the never/hard split above is my inference from the physics and the 2024-2026 negative results.
- Later Brain2Qwerty updates (a reported ~29% MEG CER in a follow-up) came only from secondary blogs with inconsistent dates and were not verified.
- No sourced late-2026 results on EEG foundation models changing these limits.
- Typical single-trial SNR figures in dB for each signal were not found.
