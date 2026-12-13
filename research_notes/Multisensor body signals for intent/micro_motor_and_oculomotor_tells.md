# Micro-motor and oculomotor "tells" of attention, preparation and intention (state of knowledge, Nov 2026)

Reading notes for the writer:
- Evidence grades used below: **[AVG]** = effect shown in trial-averaged / group data only; **[ST]** = some single-trial or real-time detection reported; **[UI]** = used as an interface input, with a reported performance figure.
- Many numbers come from abstracts and search-result summaries rather than full texts (several publisher pages could not be loaded). Where I could read the paper itself this is marked "(full text read)". Everything else should be treated as abstract-level.
- Items I could not source in this session are placed under Gaps, sometimes with "from background knowledge, unverified" so the writer can decide whether to chase them. They are NOT cited facts.

---

## 1. Oculomotor freezing: microsaccade inhibition and blink suppression before an anticipated event or prepared action, and the rebound afterwards

### Takeaway
Pre-event "oculomotor inhibition" (fewer microsaccades, saccades and blinks in the few hundred ms before a predictable, task-relevant event, with a rebound roughly 300 ms to 1 s afterwards) is one of the best-replicated effects in this whole survey, but it is a statistical change in the rate of a rare event (baseline about 1 to 2 per second), so on one trial it yields roughly one bit ("was there a microsaccade in the last N ms or not") and has only been shown with research-grade 500 to 1000 Hz trackers. Blink suppression is the part a webcam can realistically see; microsaccade inhibition is not.

### Cited Findings
- **Timing and size (full text read).** In a temporal-attention task (EyeLink 1000 at 1000 Hz; 30 datasets from 25 observers), microsaccade rate fell roughly linearly over the 500 ms before the first target, from about 1.7 Hz to about 0.2 Hz. Per-observer median latency of the last pre-target microsaccade ranged from -713 ms to -297.5 ms. Post-target rebound latencies ranged from 316 to 1069 ms across observers. **[AVG]** — [Denison, Yuval-Greenberg & Carrasco 2019, J Neurosci](https://pmc.ncbi.nlm.nih.gov/articles/PMC6325259)
- **Attention modulates it, but modestly.** When the first target was precued as task-relevant, the last pre-target microsaccade occurred about 37 ms earlier than on neutral trials (z-scored latency effect beta = 0.18, p < 0.001); rate differences were significant at about -357 to -207 ms. The rebound was also about 37 ms earlier (beta = 0.16). The study did not report single-trial classification. — [Denison et al. 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6325259)
- **Generalises across saccades, drift and blinks.** Saccades, ocular drift and blinks are all inhibited for a few hundred ms before a predictable relative to an unpredictable stimulus (summary statement in a 2023 paper from the same group). — [Tal-Perry & Yuval-Greenberg 2023, J Vision](https://pmc.ncbi.nlm.nih.gov/articles/PMC10697170)
- **Single-trial claim exists but accuracy not verified.** Amit, Abeles, Carrasco & Yuval-Greenberg (NeuroImage 184:279-292, 2019) state that the pre-target inhibition of saccades and blinks "enabled a trial-by-trial classification according to interval-regularity" (predictable vs unpredictable timing blocks). I could not retrieve the reported accuracy. **[ST, figure unverified]** — [Amit et al. 2019, abstract](https://cris.iucc.ac.il/en/publications/oculomotor-inhibition-reflects-temporal-expectations/)
- **It tracks expectation of *when*, not just arousal.** Pre-target inhibition is described as a correlate of cue-driven temporal prediction (more specific than EEG alpha suppression), reflects temporal orienting rather than mere certainty, and covaries with local sequential expectations. — [Amit et al. 2019](https://cris.iucc.ac.il/en/publications/oculomotor-inhibition-reflects-temporal-expectations/); [Sci Rep 2020](https://www.nature.com/articles/s41598-020-78189-2.pdf); [Tal-Perry & Yuval-Greenberg 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10697170)
- **Cross-modal.** Saccades and blinks are also inhibited before predictable auditory targets, so the freeze is a general perception-action preparation signature and not a purely visual one. — [Abeles et al. 2020, Nat Commun, abstract](https://cris.iucc.ac.il/en/publications/oculomotor-inhibition-precedes-temporally-expected-auditory-targe/)
- **Post-stimulus inhibition and rebound.** Stimulus onsets typically inhibit microsaccades within about 100 ms, followed by a rate rebound before return to baseline; oddball (target-like) stimuli prolong the inhibition. — [Frontiers in Systems Neuroscience 2016 (oddball microsaccade study)](https://www.frontiersin.org/journals/systems-neuroscience/articles/10.3389/fnsys.2016.00023/full); see also [White & Rolfs 2016](https://visionlab.neuroscience.barnard.edu/sites/default/files/content/White%20and%20Rolfs2016.pdf)
- **Before a manual action.** In an aiming/high-acuity alignment task, microsaccades were suppressed in the brief period before the trigger press, including in a control condition without gaze shifts between targets (abstract-level; exact window not given). The oddball paper points to Betta & Turatto (2006) as the primary reference for microsaccades and manual response preparation. **[AVG]** — [Microsaccades and attention in a high-acuity visual alignment task (index record)](https://ouci.dntb.gov.ua/works/45ADYaM4); [Frontiers 2016](https://www.frontiersin.org/journals/systems-neuroscience/articles/10.3389/fnsys.2016.00023/full)
- **Behavioural cost of not freezing.** In a tactile task, microsaccades shortly before, during and just after target onset were associated with slower and less accurate responses. — [PMC4779940 (as summarised in search results; article identity not verified from full text)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4779940)
- **Target recognition / familiarity (Bonneh group).** With barely visible faces (1 familiar among 8, 19 observers), familiar faces produced prolonged inhibition of both microsaccades and blinks and an earlier onset of microsaccade inhibition. A 2020 "mock terror" concealed-information study (25 volunteers, 13 with a concealed target) reports "high accuracy" at the individual level from these involuntary responses; that is per-person classification aggregated over many presentations, not one-trial detection, and I did not verify the accuracy figure. **[AVG; per-person classification]** — [Rosenzweig & Bonneh 2019, Sci Rep](https://pmc.ncbi.nlm.nih.gov/articles/PMC6395845); [Rosenzweig & Bonneh 2020, Sci Rep](https://pmc.ncbi.nlm.nih.gov/articles/PMC7463231)
- **Tracker quality.** Low-cost eye trackers use 30 to 120 Hz cameras, and reviews state that such sampling rates hinder robust saccade and microsaccade detection; a Tobii EyeX evaluation concluded that its low sampling rate and moderate precision limit suitability for microsaccades. Research alternatives reach about 570 Hz monocular with dedicated high-speed cameras. Webcam algorithms have been validated for fixation/saccade classification, not microsaccades. — [low-cost tracker review (PMC8190563)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8190563); [Tobii EyeX evaluation (PMC5429393)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5429393); [RemoteEye, Behav Res Methods 2020](https://www.hci.uni-tuebingen.de/assets/pdf/publications/hospBRM2020RemoteEye.pdf); [webcam saccade/fixation classification, IEEE](https://ieeexplore.ieee.org/document/10560724)

### Inferences
- Microsaccade inhibition is robust and near-universal as a group effect, and its timing (starting about 300 to 700 ms before, deepest in the last 100 to 200 ms) overlaps the "decide and click" window. But because the baseline rate is only about 1 to 2 per second, the absence of a microsaccade in a 200 to 300 ms window is expected by chance on well over half of trials. As a stand-alone single-trial intent detector it is necessarily weak; it is at best a low-weight feature ("no microsaccade and no blink in the last 300 ms") in a fused index.
- For this project's webcam, microsaccades (typically well under 1 degree, lasting tens of ms) are below both the spatial noise and the frame rate; the usable part of oculomotor freezing is (a) blink absence, (b) reduced gaze-sample dispersion and velocity during the final fixation, both of which a 30 to 60 Hz webcam can measure.
- The post-event rebound (about 300 ms to 1 s) arrives too late to help trigger a click but could serve as a post-hoc confirmation feature alongside the EEG error check.
- The Bonneh results suggest that prolonged post-stimulus inhibition marks "this item is meaningful to me", which is conceptually close to target recognition, but it has only been shown with brief flashed stimuli at fixation and a high-end tracker.

### Gaps
- Exact single-trial classification accuracy in Amit et al. 2019 and Rosenzweig & Bonneh 2020 was not retrieved.
- No study found that measures microsaccade rate locked to a self-paced click/keypress in an interface (as opposed to an experimenter-timed target). Betta & Turatto 2006 is the lead; not read.
- No study found testing whether EOG can resolve microsaccade inhibition. From background knowledge (unverified here): microsaccades do produce a detectable "saccadic spike potential" in periocular/frontal EEG/EOG channels, which is how some groups detect them without a tracker; whether that works on single events with dry consumer electrodes is unknown to me.
- No source found for a webcam (30 to 60 Hz) detecting microsaccades; the indirect evidence says it cannot.

---

## 2. Blinks: attention breakpoints, cognitive load, end of a decision; eyelid and periocular EMG

### Takeaway
Blink timing is a replicated, cheaply sensed marker of processing structure: people withhold blinks while information is awaited or being processed and release them at implicit breakpoints, typically around or just after the response. It is therefore mainly a late "decision closed" signal rather than an early predictor, and blink *rate* as a load index is direction-inconsistent across task types.

### Cited Findings
- **Breakpoints.** Viewers of the same video story blink in synchrony, at implicit breakpoints (conclusion of an action, absence of the main character, long shots, repeated scenes); no synchrony for a background video or an audio-only story. — [Nakano et al. 2009, Proc R Soc B](https://pmc.ncbi.nlm.nih.gov/articles/PMC2817301)
- **Attention release.** After blink onset during video viewing, dorsal attention network activity momentarily decreases while default-mode activity increases; physical blackouts of the video do not produce this (Nakano et al., PNAS 2013, secondary summary). — [summary of Nakano et al. 2013](https://mindblog.dericbownds.net/2013/01/our-brains-change-operating-modes.html)
- **Suppression until the response.** In choice-response tasks blinks are suppressed when new information is expected and during cognitive processing until the response is executed; they then cluster around/after response execution. The pattern is similar on no-go trials with no manual response, so it reflects closure of processing and not the hand movement. In a Stroop task blinks occurred preferentially around response execution (Oh et al. 2012, cited there). **[AVG; blink events are individually detectable]** — [Wascher et al. 2015, "Eye-blinks in choice response tasks uncover hidden aspects of information processing"](https://pmc.ncbi.nlm.nih.gov/articles/PMC4849103)
- **Load.** Blink rate decreases with higher cognitive and/or visual task demand; Drew (1951) found blinks just before and after periods of maximal difficulty with complete inhibition during them (as reviewed). — [Wascher et al. 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4849103)
- **Listening effort (2025).** Blink rate dropped while listening to sentences relative to just before and after, more so in the noisiest conditions. — [ScienceDaily report, Dec 2025](https://www.sciencedaily.com/releases/2025/12/251222043239.htm)
- **Disputed direction.** Some auditory oddball work reports blink rate *increasing* with cognitive load (Magliacano et al. 2020), and reviewers note most studies do not report luminance control. — [PMC12413523](https://pmc.ncbi.nlm.nih.gov/articles/PMC12413523/)
- **Blinks before predictable events** are suppressed together with saccades (see section 1). — [Abeles et al. 2020](https://cris.iucc.ac.il/en/publications/oculomotor-inhibition-precedes-temporally-expected-auditory-targe/)

### Inferences
- For a gaze + EMG-click interface, "no blink for the last ~0.5 to 1 s while fixating a target" is weak positive evidence of engagement; "blink shortly after the click" is evidence the user considers the action complete. A blink arriving *instead of* a click after a dwell may mark disengagement (attention released without selection). All of these are single-event detectable with a webcam (eye-aspect-ratio methods) or with the project's existing frontal EEG channels, where blinks are the largest artifact.
- Because spontaneous blink rate is only on the order of 10 to 20 per minute, blink absence over a sub-second window is, like microsaccade absence, expected by chance most of the time; the informative events are the blinks themselves (their presence vetoes or closes), not their absence.
- Blink *rate* as a load measure needs windows of tens of seconds and is confounded by luminance, dry eyes and screen reading; it is not useful on the timescale of one selection.

### Gaps
- No quantitative latency distribution (ms after response) for the post-response blink was retrieved; Wascher et al. should contain it.
- No source retrieved on eyelid/orbicularis oculi EMG as an intent or load sensor beyond blink detection; nothing found on periocular EMG preceding voluntary selection.
- No meta-analysis of blink rate versus cognitive load was found.

---

## 3. Vestigial ear muscles: auricular EMG and attention; oculo-auricular (Wilson's) phenomenon; use as an input

### Takeaway
Auricular muscle EMG is a real but small, group-averaged marker of auditory attention direction (posterior auricular) and listening effort (superior auricular); there is also an old, replicated coupling between lateral gaze and posterior/transverse auricular activity (Wilson's oculo-auricular phenomenon). No evidence was found that it signals visual selection intent, and no single-trial passive decoding results were found; as a deliberate, trained switch/steering channel it works for some users after training.

### Cited Findings
- **Auditory attention direction (2020).** Surface EMG from muscles that move or shape the pinna was larger on the side of the attended sound, both for reflexive orienting (novel sounds from four lateral speakers during reading) and for voluntary attention (attending one of two competing stories). Upward "perking" movement differed by side only in the voluntary condition; rearward folding of the upper-lateral pinna only in the reflexive condition. Sustained activity, described as a "neural fossil" pinna-orienting system. **[AVG]** — [Strauss, Corona-Strauss, Schroeer, Flotho, Hannemann & Hackley 2020, eLife 9:e54536](https://pmc.ncbi.nlm.nih.gov/articles/PMC7334025)
- **Listening effort (2025).** In 20 normal-hearing participants, superior auricular muscle activity was significantly larger in the high-effort listening condition than low/medium and was not affected by sound direction; posterior auricular activity was unaffected by effort but larger for sounds from behind than from the front. Authors caution it is unclear whether the activity affects hearing. **[AVG]** — [Schroeer et al. 2025, Front Neurosci 18:1462507](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2024.1462507/text); [press summary](https://www.news-medical.net/news/20250203/The-hidden-role-of-auricular-muscles-in-listening-effort.aspx)
- **Oculo-auricular phenomenon.** Described by Kinnier Wilson (1908): extreme lateral gaze produces a slight backward movement of the upper pinna, a synergy between the abducens-innervated lateral rectus and the facial-nerve-innervated posterior auricular muscle. EMG studies (1970s to 1993) confirm automatic, tonic, bilateral coactivation of external ear muscles during lateral gaze, absent after facial palsy or some brainstem lesions; auricular EMG also appears during chewing, coughing, swallowing and vestibular stimulation. — [Wikipedia summary](https://en.wikipedia.org/wiki/Oculo-auricular_phenomenon); [Schmidt & Thoden 1978](https://link.springer.com/doi/10.1007/BF00312492); [Urban, Marczynski & Hopf 1993 chapter](https://link.springer.com/chapter/10.1007/978-3-642-78172-8_17)
- **Deliberate control, 2-D cursor (full text read).** Five healthy adults (effectively naive) used bilateral superior auricular EMG (right = X, left = Y) over five 20 to 30 min sessions; success rate rose from about 52.8% to about 72.2% (single task) and reached about 66.7% under a visual dual task; performance had not plateaued; independence from neighbouring facial muscles not established; no bit rate reported. **[UI]** — [Pinheiro, Faber, Micera & Shokur 2023, Front Neurorobot](https://pmc.ncbi.nlm.nih.gov/articles/PMC10277645)
- **Wheelchair steering.** Dissertations report able-bodied and physically handicapped users operating simulations and a powered wheelchair by auricular control, and nine tetraplegic subjects trained for two weeks. A registered trial describes a two-step training paradigm (electrical stimulation, then EMG feedback) on the premise that most people cannot voluntarily contract ear muscles at first. Accuracy figures not retrieved. **[UI]** — [KIT dissertation](https://publikationen.bibliothek.kit.edu/1000062936/3956657); [Göttingen dissertation "Steer by ear"](https://ediss.uni-goettingen.de/handle/11858/00-1735-0000-002E-E450-D); [NCT02358915](https://clinicaltrials.gov/study/NCT02358915)
- **Signal quality argument.** Posterior auricular muscles are facial-nerve innervated with minimal crosstalk, which is the stated rationale for myoelectric control. — [J NeuroEng Rehabil 2019](https://jneuroengrehab.biomedcentral.com/counter/pdf/10.1186/s12984-019-0540-x.pdf)

### Inferences
- The oculo-auricular coupling means behind-the-ear electrodes will carry a gaze-direction-correlated signal during large horizontal gaze shifts. For this project that is mostly redundant with webcam gaze (and is a confound if auricular EMG is intended as an attention channel). Its possible value is as an independent, camera-free corroboration of large left/right gaze shifts, not as an intent marker.
- The attention effects are sustained, low-amplitude and shown only in averages across many seconds/trials in auditory tasks. Nothing supports using them to detect a visual "I intend to select this" within a fraction of a second.
- Behind-the-ear electrodes are nonetheless a cheap, unobtrusive site that simultaneously picks up posterior auricular EMG, jaw-clench (temporalis/masseter) EMG and horizontal EOG, so the site is useful even if the auricular attention effect itself is not.

### Gaps
- EMG amplitude (µV), onset latency relative to sound or gaze shift, and proportion of people showing the effect in Strauss 2020 / Schroeer 2025 were not retrieved (eLife page failed to load). Latency of auricular coactivation relative to saccade onset was not found in any source.
- No study found testing auricular EMG during purely visual covert attention or screen-target selection.
- No passive (untrained) auricular-EMG interface or single-trial decoding accuracy found; the hearing-aid steering idea (decode attended direction to steer microphones) appears in press coverage as a proposal, not a demonstrated system ([Hearing Review](https://hearingreview.com/inside-hearing/research/ear)).
- From background knowledge (unverified here): the post-auricular muscle reflex to abrupt sounds (latency on the order of 10 ms) is modulated by attention/affect; not searched.

---

## 4. Head and neck: eye-head coordination, small head movements, neck EMG before gaze shifts

### Takeaway
Neck muscle recruitment toward a target begins before, and predicts the timing of, the gaze shift, with strong evidence in monkeys and weaker, partial evidence in humans; I found no human interface study showing that head micro-movement or neck EMG improves selection-intent detection beyond gaze, although head pose is already an input to every webcam gaze estimator.

### Cited Findings
- **Human neck EMG predicts saccade timing.** In 28 humans making visually guided eye-head gaze shifts, splenius capitis activity became predictive of the reaction time of the ensuing saccade from about 70 ms after target appearance; targets were within the oculomotor range so head movement was optional. Stimulus-locked recruitment was weaker in human splenius than in monkeys. **[AVG / trial-wise correlation]** — [cross-species neck EMG study 2015 (PMC4533108)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4533108)
- **Monkey data.** Visual target onset recruits head-turning neck muscles within 60 to 90 ms; supplementary-eye-field stimulation evokes neck EMG about 30 ms after onset, leading gaze shifts by about 40 to 70 ms; neck motor units show accumulation-to-threshold activity before saccades even with the head restrained (2022). — [PMC4533108](https://pmc.ncbi.nlm.nih.gov/articles/PMC4533108); [Western University repository](https://ir.lib.uwo.ca/brainpub/131); [SEF stimulation study](https://next.sciencegate.app/document/10.1152/jn.00487.2011)
- **Human TMS.** TMS over the frontal eye field evokes larger splenius responses when that FEF is preparing a contralateral saccade, and larger still before short-latency saccades, i.e. covert oculomotor preparation leaks into the neck. — [Western University repository](https://ir.lib.uwo.ca/brainpub/124)
- **Ear-canal sensing of head gestures.** CochlearMotion (2025) senses ear-canal deformation with an off-the-shelf earbud microphone and reports over 95% accuracy for six head gestures (deliberate gestures, not micro-movements). **[UI]** — [CochlearMotion](https://citation.thinkst.com/talk/95146)

### Inferences
- In a seated screen task where targets lie within about 20 to 30 degrees, head contribution to gaze shifts is small and idiosyncratic, so head micro-movement is a weak, user-specific feature. It costs nothing to log (the webcam pipeline already estimates head pose) and is worth including as a candidate feature: a small head turn toward a target after the eyes arrive plausibly marks commitment rather than a glance. That is a hypothesis; I found no direct test.
- Neck EMG leads the gaze shift, not the click, so its natural use would be anticipating *where gaze will go* (tens of ms early), which gives negligible practical benefit over simply tracking gaze.

### Gaps
- No quantitative source retrieved on head contribution versus gaze amplitude for small (under 20 degree) shifts, or on head-stillness ("head freezing") before selection.
- No HCI study found that isolates the added value of head pose/velocity for dwell-versus-select classification on a desktop screen (VR studies combine it with other features; see section 9).
- Human neck-EMG onset relative to saccade onset in ms was not found.

---

## 5. Posture, anticipatory adjustments, "motor freezing", and activity in non-acting muscles

### Takeaway
Anticipatory postural adjustments (APAs) are robust and lead a fast voluntary limb movement by roughly 100 ms when self-paced, but shrink toward zero lead under reaction-time conditions and are established mainly for standing and large arm movements; I found no retrievable evidence for a usable postural or overflow signal before a seated finger click.

### Cited Findings
- **APA timing.** In standing, postural muscle activation changes are typically seen about 100 ms before a fast arm movement. — [review (PMC3094180)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3094180)
- **Depends on how the action is triggered.** APAs occur earlier relative to the focal movement in self-paced trials than in simple reaction-time trials, where they tend to coincide with focal movement onset; reaction time and APA onset are negatively correlated. — [Slijper, Latash & Mordkoff 2002](https://pure.psu.edu/en/publications/anticipatory-postural-adjustments-under-simple-and-choice-reactio/); [De Wolf, Slijper & Latash](https://pure.psu.edu/en/publications/anticipatory-postural-adjustments-during-self-paced-and-reaction-/)
- **Separate commands.** A preparatory-set manipulation changed focal muscle timing but not postural muscle timing, taken as evidence for separate postural and focal motor commands. — [Exp Brain Res](https://www.doi.org/10.1007/BF00247301)
- **APAs in smaller movements.** A 2021 Frontiers in Human Neuroscience review from the Milan group addresses APAs in the control of voluntary movement more broadly (identified but not read). — [Front Hum Neurosci 2021](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2021.709780/pdf)

### Inferences
- A self-paced click is the favourable case for APAs (lead of about 100 ms), but the perturbation caused by a finger flexion in a seated, arm-supported user is tiny, so any APA would have to be sought in forearm/wrist/shoulder stabilisers. The project's finger EMG sleeve could cheaply test whether proximal channels activate before the prime mover; this is an experiment to run, not an established signal.
- Even in the best case the lead is about 100 ms, comparable to the electromechanical lead that finger EMG already has over the mechanical click.

### Gaps
- No sources retrieved on reduced body sway / "freezing" during action preparation or attentive anticipation (webcam- or seat-pressure-measurable). From background knowledge (unverified here): reduced sway and heart-rate deceleration during threat anticipation and action preparation are described in the "freezing" literature (Roelofs and colleagues); effect is in sway averages over seconds.
- No sources retrieved on motor overflow / mirror EMG in the non-acting hand before movement in healthy adults. From background knowledge (unverified): mirror activity in healthy adults is small, grows with force and fatigue, and is usually studied during, not before, contraction.
- No sources retrieved on APAs preceding finger movements specifically (the Milan group has published on this; not read).

---

## 6. Physiological tremor and grip-force micro-fluctuations before movement

### Takeaway
I found no reliable sources in this session on tremor amplitude or grip-force micro-fluctuation changes before movement initiation; this key question is unanswered by cited evidence.

### Cited Findings
- None. The one search covering this topic returned only APA literature. — [search coverage note; nearest related source](https://pmc.ncbi.nlm.nih.gov/articles/PMC3094180)

### Inferences
- If the user holds a mouse or rests a finger on a key, pre-click changes in resting force are in principle measurable with a force-sensitive resistor or from the low-frequency envelope of the existing finger EMG at near-zero cost; whether they carry intent information earlier than EMG onset itself is an open empirical question for the project.

### Gaps
- From background knowledge (all unverified here, to be checked before use): (a) corticospinal excitability of the prime mover is suppressed during the foreperiod ("preparatory inhibition", TMS work by Duque, Greenhouse, Ivry), which is not visible in surface EMG at rest; (b) movement onsets have been reported to be phase-locked to the 8 to 12 Hz physiological tremor cycle (older work by Goodman & Kelso and others); (c) isometric force variability and beta-band corticomuscular coherence decrease just before a change in force. None of these has, to my knowledge, been used as a single-trial interface feature.

---

## 7. Face, jaw, tongue and silent speech

### Takeaway
Corrugator EMG is a replicated, fast (within about 200 ms) *post-error* marker that could complement the EEG error check; jaw/teeth/tongue gestures are reliable deliberate switches (around 90%+ for small gesture sets); silent-speech EMG has moved from about 20-word vocabularies (2018) to sentence-level and open-vocabulary decoding with roughly 9 to 40% word error rate depending on setup (2025 to 2026), and is a deliberate command channel, not an involuntary tell.

### Cited Findings
- **Error-related corrugator activity.** Corrugator supercilii EMG increases right after error responses in an inhibitory-control task and tracks the EEG error positivity (Pe) both between and within subjects; earlier work (Lindström et al.) found stronger corrugator EMG within 200 ms after an error than after a correct response. **[AVG, with within-subject covariation]** — [Elkins-Brown, Saunders & Inzlicht 2016, Psychophysiology](https://discovery.dundee.ac.uk/en/publications/error-related-electromyographic-activity-over-the-corrugator-supe/)
- **Time course.** In a Stroop-like task with corrugator and zygomaticus EMG, early negative facial responses to errors turned more positive over time (Dignath and colleagues). — [Leiden repository](https://scholarlypublications.universiteitleiden.nl/access/item%3A2981707/view)
- **Affect/frustration in HCI.** Frontalis, corrugator and zygomaticus EMG were used to recognise affective states for HCI (Philips Research, mid-2000s), using summary statistics over coarse windows, motivated by preventing user frustration. Old and not single-trial at sub-second scale. — [van den Broek et al.](https://www.facialemg.com/wp-content/uploads/ComputingEmotionAwareness.pdf)
- **Teeth/jaw gestures.** TeethTap reported 90.9% real-time classification of 13 teeth-tapping gestures (11 participants, lab). A 2019 EarComp paper detected jaw clenches from an earbud gyroscope (accuracy not retrieved). **[UI]** — [TeethTap, IUI 2021](https://www.doi.org/10.1145/3397481.3450645); [EarComp 2019 jaw clench](https://www.winlab.rutgers.edu/~gruteser/papers/EarComp%202019%20%20.pdf)
- **Tongue.** Earable TEMPO: an earphone with LED + phototransistor measures ear-canal shape change when the tongue presses the palate; one-bit hands-free switch after about one second of pressure (no accuracy figure). **[UI, slow]** — [Taniguchi et al. 2018, Sensors](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5876610/)
- **AlterEgo (MIT, 2018).** Jaw/face surface electrodes; reported median 92% accuracy on a small vocabulary (about 20 words / digit task, about 10 users); secondary sources differ on details. — [MIT Technology Review 2018](https://www.technologyreview.com/2018/06/27/141936/transcribing-the-voice-in-your-head/); [MIT Media Lab / PopSci](https://www.media.mit.edu/articles/mit-is-making-a-device-that-can-hear-the-words-you-say-silently/)
- **AlterEgo company (2025).** Spun out of MIT in 2025 (Kapur CEO); announced "Silent Sense" on 8 Sept 2025, claimed to detect spoken, mouthed or intended speech. This is a company announcement; no peer-reviewed accuracy figures were found, and pricing/funding were undisclosed. **Treat as unverified marketing.** — [The Debrief](https://thedebrief.org/mit-linked-startup-unveils-near-telepathic-wearable-device-for-silent-communication/); [Decrypt](https://decrypt.co/338527/near-telepathic-wearable-communicate-silently-devices)
- **Recent sEMG silent speech (2025 to 2026), not directly comparable across papers:** 88% word accuracy on a 67-word vocabulary but 56% phoneme error rate on a general English corpus ([arXiv 2502.05762, Feb 2025](https://arxiv.org/html/2502.05762v1)); 9.3% WER on continuous sEMG with a fixed vocabulary and synthetic augmentation ([IIT Kanpur](https://www.cse.iitk.ac.in/users/amitangshu/Silent_Speech_Recognition_using_Electromyography_Signals.pdf)); MONA LISA reduced open-vocabulary WER on the Gaddy 2020 benchmark from 28.8% to 12.2% (as cited in results); sentence-level recognition with single-channel EMG + EEG wearables ([Sensors 2025](https://www.mdpi.com/1424-8220/25/19/6168)); textile EMG electrodes in headphone earmuffs ([arXiv 2504.13921](https://arxiv.deeppaper.ai/papers/2504.13921v1)); sEMG + lipreading fusion at about 40% WER / 76% phone accuracy in multi-speaker settings ([arXiv 2606.09667, June 2026](https://arxiv.org/html/2606.09667v1)).
- **Adjacent benchmark for cheap EMG generalisation.** Meta's wrist sEMG band (Nature 645:702-711, 2025) decodes pinches and handwriting with generic cross-user models needing no per-user calibration; secondary reports give about 20.9 words per minute handwriting (not verified against the paper). — [Nature 2025 record](https://ideas.repec.org/a/nat/nature/v645y2025i8081d10.1038_s41586-025-09255-w.html); [UploadVR](https://uploadvr.com/meta-semg-wristband-gestures-nature-paper)

### Inferences
- Corrugator EMG is the one facial signal with a plausible role in the existing pipeline: it fires within a few hundred ms after a perceived error, has far higher signal-to-noise than scalp ERPs, and one forehead electrode pair (which the EEG headset may already cover as "artifact") could be fused with the EEG error-related potential for error checking. It is a post-action signal and does not help trigger selection earlier.
- Jaw clench, teeth tap and tongue press are deliberate alternatives to the finger click, relevant only if the hand is unavailable; they are slower or comparably fast and add fatigue. Jaw clench also contaminates EEG heavily.
- Silent speech is a separate command modality (large vocabulary, deliberate) and not a subtle tell of intent. A covert sub-vocal "yes/select" would be a deliberate two-class EMG switch, which is within 2018-level capability.

### Gaps
- No single-trial facial-EMG error/frustration classifier with reported accuracy in an interactive interface was found.
- No evidence retrieved on facial EMG (frontalis/corrugator) changes *before* a selection as an effort/intent marker on a sub-second scale.
- Peer-reviewed performance of the 2025 AlterEgo device is absent.

---

## 8. Middle ear and in-ear signals

### Takeaway
Voluntary tensor tympani contraction ("ear rumbling") is self-reported by a majority of surveyed people and objectively visible in about 80% of self-reported rumblers, but the only switch test so far is slow (mean about 1.6 s) with an obvious vendor interest; ear-canal deformation sensing (pressure, optical, electric-field, acoustic) reliably picks up deliberate jaw, face, tongue and head gestures and is cheap, but nothing shows it carries involuntary pre-selection information.

### Cited Findings
- **Prevalence (full text read; self-report, self-selected).** General population survey N = 1,853: 85% reported being able to rumble, 55% in isolation from other movements. Neurological conditions N = 170: 70% and 38%. MND subgroup N = 95: 20% in isolation. Authors call these upper bounds; recruitment included a rumbling-focused subreddit. — [Hoyle et al. 2024, J NeuroEng Rehabil 21:210](https://pmc.ncbi.nlm.nih.gov/articles/PMC11613744)
- **Objective validation.** USB otoscope in the ear canal; 22 of 92 volunteers excluded for obstructed eardrum view (mostly earwax); 56 of 70 (80%) showed visible eardrum movement on isolated rumbling (84% in those previously aware, 50% in the newly aware); inter-rater ICC 0.94. — [Hoyle et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11613744)
- **Switch performance.** 10 participants, non-personalised contour-motion threshold: mean response time 1.57 s (SD 1.4) in nine general-population users, 0.56 s in one participant with MS; mean 0.20 extra (false) hits; rated easy/very easy. Fatigue and long-term accuracy not measured. **[UI]** — [Hoyle et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11613744)
- **Conflict of interest and status.** EarSwitch Ltd holds the patent and co-applied for the funding; a co-author is affiliated. An earlier, much-quoted "75% can contract, 17% in isolation" figure came from an informal 100-person Mechanical Turk survey. A Phase B technical evaluation trial is registered. — [Hoyle et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11613744); [Hackaday project document](https://cdn.hackaday.io/files/1691107235202240/Hackaday%20Earswitch%20general%20introduction%20v3%2025.12.19.pdf); [NCT06090448](https://clinicaltrials.gov/study/NCT06090448)
- **Pressure-based sensing alternative.** The EarSwitch paper notes a sealed-ear-canal pressure sensor was used for rumble detection in prior work (Röddiger et al.), with drawbacks; camera sensing needs line of sight. — [Hoyle et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11613744)
- **Ear-canal deformation from jaw/face.** CanalSense (UIST 2017) recognises jaw, face and head movements from in-ear barometric pressure; EarFieldSensing (CHI 2017) uses in-ear electric-field electrodes for facial-expression gestures; Earable TEMPO uses in-ear optical distance for tongue presses; CochlearMotion (2025) uses an earbud microphone for head gestures (over 95%, six gestures); EarMag (EarComp 2025) uses in-ear magnetic sensing for jaw/head gestures. **[UI]** — [CanalSense](https://www.iplab.cs.tsukuba.ac.jp/~shizuki/r/canalsense/uistf4170-andoA.pdf); [EarFieldSensing](https://www-igd.igd.fraunhofer.de/files/media/biblio/2017/2017_earfieldsensing_a_novel_in-ear_electric_field_sensing_to_enrich_wearable_gesture_input_through_facial_expressions.pdf); [Earable TEMPO](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5876610/); [CochlearMotion](https://citation.thinkst.com/talk/95146); [EarMag thesis](https://repository.tudelft.nl/file/File_05d9b18a-2f89-473e-9a97-1003c81c4469)
- **Around-ear EOG.** An "EarEOG" system reported 94.1% classification of eye/motion signals, 97.3% with personalised models (as summarised in search results; EOG not EMG). — [ETRA 2025 paper (yorku.ca)](https://www.yorku.ca/mack/etra2025.pdf)

### Inferences
- Ear rumbling is a deliberate, hands-free binary switch for the subset who can do it in isolation (roughly half of self-selected respondents, likely fewer in the general population). At about 0.5 to 1.5 s it is slower than a finger EMG click and adds nothing for an able-handed user; no evidence it occurs involuntarily with intent.
- An earbud-form sensor (pressure or microphone) is the cheapest single device that would add jaw-clench, head-gesture and possibly rumble channels; around-ear electrodes add horizontal EOG and posterior auricular EMG. These are alternative deliberate inputs plus a camera-free gaze-shift corroborator, not intent "tells".

### Gaps
- Recognition accuracies for CanalSense, EarFieldSensing and the 2019 jaw-clench detector were not retrieved. "EarRumble" (Röddiger et al., CHI 2021) was not retrieved directly; only its mention in Hoyle et al.
- Results of the EarSwitch Phase B trial were not found.
- No study found on involuntary tensor tympani or stapedius activity related to attention or action preparation in an interface context.

---

## 9. Cross-cutting: robustness, prevalence, speed, interface use (summary table)

### Takeaway
Only three of the surveyed signals are both fast enough and involuntary enough to plausibly help a sub-second selection decision (gaze dynamics during the final fixation, blink/microsaccade freezing, and proximal EMG lead), and of these only gaze dynamics has demonstrated single-trial interface value; the rest are either slow state markers, post-action confirmation signals, or deliberate alternative switches.

### Cited Findings
| Signal | Robust / replicated? | Who shows it | Timing vs action | Single-trial? | Cheap sensor | Interface use |
|---|---|---|---|---|---|---|
| Microsaccade inhibition | Yes, many labs ([Denison 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6325259); [Abeles 2020](https://cris.iucc.ac.il/en/publications/oculomotor-inhibition-precedes-temporally-expected-auditory-targe/)) | Group-level in essentially all samples | Begins about 300 to 700 ms before expected event; rebound 300 to 1000 ms after | Claimed for block-type classification ([Amit 2019](https://cris.iucc.ac.il/en/publications/oculomotor-inhibition-reflects-temporal-expectations/)); accuracy unverified | No: needs 500 to 1000 Hz tracker ([review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8190563)) | None found |
| Blink suppression / post-response blink | Yes ([Wascher 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4849103); [Nakano 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2817301)) | Most people | Suppressed until response; blink at/after response | Blink events yes; meaning probabilistic | Webcam, EOG, frontal EEG | Not found as intent feature |
| Auricular EMG (attention) | Two studies, one lab group ([Strauss 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7334025); [Schroeer 2025](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2024.1462507/text)) | Unknown proportion | Sustained over seconds | Not shown | Behind-ear electrodes | Deliberate cursor control 72% success after 5 sessions ([Pinheiro 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10277645)) |
| Oculo-auricular coupling | Old, replicated clinically ([Urban 1993](https://link.springer.com/chapter/10.1007/978-3-642-78172-8_17)) | Most healthy subjects (per clinical literature) | With large lateral gaze | Not reported | Behind-ear electrodes | None found |
| Neck EMG before gaze shift | Strong in monkey, partial in human ([PMC4533108](https://pmc.ncbi.nlm.nih.gov/articles/PMC4533108)) | Variable | From about 70 ms after target onset; leads saccade | Trial-wise correlation with RT | Neck electrodes | None found |
| APAs | Robust for standing/arm ([PMC3094180](https://pmc.ncbi.nlm.nih.gov/articles/PMC3094180)) | Most people | About 100 ms lead self-paced; about 0 under RT ([Slijper 2002](https://pure.psu.edu/en/publications/anticipatory-postural-adjustments-under-simple-and-choice-reactio/)) | Not found for finger clicks | EMG | None found |
| Corrugator EMG after errors | Replicated ([Elkins-Brown 2016](https://discovery.dundee.ac.uk/en/publications/error-related-electromyographic-activity-over-the-corrugator-supe/)) | Group-level | Within about 200 ms after error | Within-subject covariation with Pe | One forehead pair | Affect recognition only ([van den Broek](https://www.facialemg.com/wp-content/uploads/ComputingEmotionAwareness.pdf)) |
| Teeth/jaw gestures | Yes (deliberate) | Nearly all | Deliberate | Yes | Earbud IMU, EMG | 90.9%, 13 gestures ([TeethTap](https://www.doi.org/10.1145/3397481.3450645)) |
| Tensor tympani rumble | One vendor-linked study ([Hoyle 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11613744)) | 55% self-report isolated (upper bound) | Deliberate; about 1.6 s mean | Yes | In-ear camera/pressure | 10-person switch pilot |
| Silent speech sEMG | Active field | Trainable by most | Deliberate | Yes | Face/neck EMG | 92% on about 20 words (2018) to about 9 to 40% WER (2025 to 2026), see section 7 |

### Inferences
- Classifying by role: **early involuntary cues** (gaze dynamics, oculomotor/blink freezing, possible proximal EMG lead); **late involuntary confirmation cues** (post-response blink, microsaccade rebound, corrugator error response); **slow state cues** (blink rate, superior auricular effort signal); **deliberate alternative switches** (auricular, jaw, tongue, rumble, silent speech). A fused "intent index" should only draw on the first group for triggering and the second for error checking.

### Gaps
- Population prevalence figures are missing for nearly every involuntary signal; group-mean effects do not tell us what fraction of individuals show a usable effect.

---

## 10. Evidence on combining weak cues with gaze to predict selection intent

### Takeaway
The demonstrated gains come from gaze dynamics alone (fixation, saccade and velocity features classified in real time) and from pairing gaze with one strong deliberate or neural channel (EMG, EEG potentials); I found no study that fuses the subtle involuntary cues surveyed here (microsaccades, blinks, auricular/neck EMG, posture) with gaze for selection intent, so the benefit of such an index is untested rather than disproven.

### Cited Findings
- **Gaze-only intent prediction in VR (2021).** Logistic regression on gaze features from 15 participants predicted the onset of item selection; strongest predictors were gaze velocity, ambient/focal attention and saccade dynamics. A later paper characterises its precision as low (AUC-PR = 0.12) and not deployed in real time. — [David-John et al., ETRA 2021](https://www.aminer.cn/pub/60e57c2391e011ee0b99cc50/towards-gaze-based-prediction-of-the-intent-to-interact-in-virtual-reality); [GazeIntent paper](https://arxiv.org/pdf/2404.13829)
- **GazeIntent (2024).** Real-time gaze intent models used to adapt dwell-time thresholds; F1 = 0.94 on an arithmetic-selection dataset. — [Narkar, Michalak, Peacock & David-John, arXiv 2404.13829](https://arxiv.org/pdf/2404.13829)
- **Two-stage confirmation.** Isomoto et al. (2022) require dwell to exceed a static threshold and then an intent classifier to confirm (as described in GazeIntent); a related Tsukuba thesis uses fixations, saccades and pupil diameter for dwell-selection intent. — [GazeIntent](https://arxiv.org/pdf/2404.13829); [Tsukuba thesis 2023](https://tsukuba.repo.nii.ac.jp/record/2009333/files/DA10965.pdf)
- **Bayesian real-time gaze model (2024).** Reported accuracy 0.97, F1 0.96, inference under 1 ms for selection intent in unimodal gaze interaction (preprint; high figures likely reflect task/dataset specifics). — [Jo et al., arXiv 2411.06726](https://arxiv.org/html/2411.06726v1)
- **Gaze + hand + pupil (2025).** A study collected eye movements, hand movements and pupil changes during virtual button selection for intent prediction (metrics not retrieved). — [Electronics 2025, 14(10):2052](https://mdpi.com/2079-9292/14/10/2052)
- **Gaze + EMG fusion.** For reach-target prediction (7 able-bodied participants), Kalman-filter fusion of gaze with arm EMG reduced final target error from 9.28 cm (EMG only) to 6.94 cm, about a 25% reduction. — [IEEE TNSRE 2020 (EPFL record)](https://infoscience.epfl.ch/record/277927?ln=en)
- **Gaze alone before movement.** Pre-onset gaze predicted the reach target with 60% (free choice) and 73% (imposed choice) accuracy in six participants with a screen-mounted tracker. — [Crocher et al. 2021](https://blogs.unimelb.edu.au/human-robotics/files/2023/09/Crocher-21-Towards-a-Gaze-Informed-Movement-Intention-Model-for-Robot-Assisted-Upper-Limb-Rehabilitation.pdf)
- **Gaze + EEG.** Combining a concurrent ERP with fixation duration outperformed either alone for target-intention detection (figure not retrieved); late fusion of EEG and eye tracking for a binary attention classification gave only 0.609 to 0.675 accuracy (95% CI; chance 0.5), illustrating how small fusion gains from weak cues can be. — [arXiv 2112.02566](https://arxiv.org/pdf/2112.02566); [Frontiers in Computer Science 2022](https://www.frontiersin.org/journals/computer-science/articles/10.3389/fcomp.2022.780580/pdf)

### Inferences
- The literature supports a specific, modest claim: gaze-dynamics features during the final fixation (velocity, dispersion, fixation duration, preceding saccade properties, possibly pupil) can discriminate "select" from "just looking" well enough to shorten dwell or pre-arm a click, and a two-stage scheme (cheap continuous intent score gating a deliberate confirm signal such as the EMG click) is the pattern that has actually been deployed.
- For this project, the natural design is: intent index from webcam-available features (fixation stability, gaze velocity, blink absence, head stillness/turn-in) used to lower the EMG click threshold or pre-highlight the target; finger EMG remains the decisive trigger; blink, corrugator and EEG signals after the click feed error checking. Expected gains should be framed as fewer false activations and tens of ms earlier arming, not a new stand-alone trigger.
- Standard cue-combination arithmetic applies: several independent weak cues with d' around 0.3 to 0.5 each combine to roughly d' x sqrt(n), so four such cues give about d' = 0.6 to 1.0. That is useful as a prior but far below the finger EMG click's reliability; and these oculomotor cues are not independent (they share a common "freeze" mechanism), so real gains will be lower. This is my reasoning, not a reported result.
- High reported accuracies (0.94 to 0.97) come from constrained VR tasks with head-mounted 90 to 120 Hz+ trackers; they should not be assumed to transfer to noisy webcam gaze.

### Gaps
- No study found fusing microsaccade/blink inhibition, auricular or neck EMG, or postural signals with gaze for selection intent, and none quantifying incremental gain of each cue (ablation) on a desktop webcam setup.
- No published estimate of how much earlier a fused involuntary index can fire relative to finger EMG onset.
- Pupil dilation as a pre-selection cue is widely discussed but I did not retrieve a quantitative source this session; it is also strongly luminance-confounded on a screen and poorly resolved by webcams.
- Search was limited to roughly 20 calls; ACM Digital Library (CHI/UIST/IMWUT/ETRA) full texts were not directly searched, so interface-side coverage is the least complete part of these notes.
