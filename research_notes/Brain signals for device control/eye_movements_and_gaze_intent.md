# Eye movements, visual attention, gaze as an intention signal, and gaze-based computer control (state of knowledge, late 2026)

Research date: 2026-11-15. Notes on reading these: numbers come from fetched pages where possible; items marked "(search snippet)" were only seen in a search summary and should be verified before being quoted. Several primary sources (PMC, MDPI) blocked automated access, so some classic values could not be re-verified and are listed under Gaps rather than as findings.

---

## 1. Basic eye-movement types, their parameters, and what each reveals; overt gaze vs covert attention

### Takeaway
The eye alternates ~200–300 ms fixations with 3–5 fast saccades per second; smooth pursuit only occurs when a moving target is being followed (which is why it is a clean intent signal), and tiny fixational movements (microsaccades at 1–3 Hz, drift, tremor) put a floor on how still gaze can ever be. Gaze position is a strong but imperfect proxy for attention: attention reliably shifts to a saccade target before the eye moves, but attention can also move covertly without the eyes, and the strict "premotor theory" is now considered false for voluntary (endogenous) attention.

### Cited Findings
- Taxonomy: two gaze-stabilising movements (vestibulo-ocular reflex, optokinetic nystagmus) and three gaze-orienting movements (saccades, smooth pursuit, vergence); fixational eye movements are tremor, drift and microsaccades — (search snippet from review set) [PMC7962681](https://pmc.ncbi.nlm.nih.gov/articles/PMC7962681)
- Fixations: typical duration ~200–300 ms; range from 30–40 ms up to several seconds; distribution is positively skewed; longer fixations are interpreted as deeper processing (Rayner 1978; Salthouse & Ellis 1980; Velichkovsky 2000) — [Frontiers in Computer Science review, 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531)
- Saccade rate: 3–5 per second in typical viewing (Fischer & Weber 1993); rate falls with task difficulty and fatigue; saccade amplitude in reading ~2° (7–9 letters) and shrinks with cognitive load — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531)
- Saccade main sequence: peak velocity rises roughly linearly with amplitude up to ~15–20° and then plateaus (Bahill 1975); peak velocity drops with tiredness — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531). Large (~25°) human saccades reach up to ~700°/s — (search snippet) [Wikipedia: Saccade](https://en.wikipedia.org/wiki/Saccade)
- Smooth pursuit: typical velocity 20–40°/s (Young 1971), peaks of ~100°/s reported with accelerating targets; latency 100–125 ms (100–200 ms if unpredictable, ~0 ms if predictable); gain below 1.0 and falls further at high target speed and under attentional distraction — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531)
- Microsaccades: mean amplitude ~6 arcmin (Steinman 1973); rate 1–3 Hz; even 9-arcmin microsaccades evoke a cortical response 100–140 ms later (Dimigen 2009) — relevant because they contaminate fixation-locked EEG; detecting them needs trackers ≥300 Hz (Krejtz 2018) — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531)
- Drift: ~6 arcmin excursions at ~1 arcmin/s between microsaccades; tremor: amplitude about one foveal cone diameter — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531)
- Current consensus: microsaccades and saccades share a common oculomotor generator (they are a continuum, not separate types) — (search snippet) [PMC7962681](https://pmc.ncbi.nlm.nih.gov/articles/PMC7962681)
- Vergence latency: ~160 ms for disparity-driven vergence, ~200 ms for targets in natural 3D space; ultra-short-latency disparity vergence (<80 ms) exists under lab conditions; one 1992 study gives ~300 ms for rapid vergence (figures vary by stimulus) — (search snippets) [PMC6305249](https://pmc.ncbi.nlm.nih.gov/articles/PMC6305249), [JEMR](https://bop.unibe.ch/JEMR/article/download/2243/3439/8467)
- Blinks: spontaneous rate ~12–15/min (up to ~22/min relaxed); rate rises in Stroop vs rest, blinks are suppressed during engaged attention, blink amplitude predicts fatigue, incomplete blinks increase in demanding visual tasks — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531); [JHSMR](https://jhsmr.org/index.php/jhsmr/article/download/1097/1254) (search snippet for the rate figure)
- Disputed: whether screens reduce blink rate. A 2014 Optometry and Vision Science study found 14.9 blinks/min on computer vs 13.6 on hard copy (no reduction) but significantly more incomplete blinks on screen; other sources claim large (up to five-fold) reductions — [Chu et al. 2014, PubMed 24413278](https://pubmed.ncbi.nlm.nih.gov/24413278/); [medRxiv 2022](https://medrxiv.org/content/10.1101/2022.11.19.22282503.full.pdf)
- Overt vs covert attention: eye movements are preceded by a covert shift of attention to the saccade goal ("pre-saccadic attention"). The premotor theory (attention = saccade preparation) is judged false for covert endogenous orienting but tenable for exogenous (reflexive) orienting — [Casteau & Smith review (Durham repository)](https://durham-repository.worktribe.com/OutputFile/1302160)
- Microsaccade direction is biased toward covertly attended locations: fast and strong after exogenous cues, late and weak after endogenous cues — [Frontiers in Psychology mini-review 2024](https://www.frontiersin.org/articles/10.3389/fpsyg.2024.1364939/full). Disputed interpretation: early reflexive microsaccade effects may arise from subcortical/early visual mechanisms rather than "attention" as such — [Frontiers in Neural Circuits 2021](https://www.frontiersin.org/journals/neural-circuits/articles/10.3389/fncir.2021.638429/full)
- Covert attention is physiologically visible in the pupil: covertly attending a bright vs dark region changes pupil size (constriction ~3x weaker than when looking directly), decodable on single trials at ~90% in a lab paradigm — [Mathôt 2018, Journal of Cognition](https://doi.org/10.5334/joc.18)

### Inferences
- Because fixational drift plus microsaccades are in the 6-arcmin range, the eye itself is not the accuracy bottleneck for a low-cost system; the sensor (webcam ~2–4°, EOG ~1–5°) is. The bottleneck is 10–40x larger than physiological noise.
- Smooth pursuit cannot normally be produced without a moving target, so "is the eye pursuing object X?" is a far less ambiguous intent signal than "is the eye resting on object X?".
- Gaze location tells you where attention is at saccade landing, but not whether the user is evaluating, reading, or intending to act — the root of the Midas-touch problem (section 4).
- Any EEG epoch time-locked to fixation onset will contain saccade/microsaccade-related cortical and ocular artefacts in the first ~150 ms; classifiers should either model or avoid that window (Shishkin et al. used 200–500 ms, see section 5).

### Gaps
- The fetched review did not give saccade duration, saccade latency, blink duration, or vergence velocity. Commonly cited textbook values that I could NOT verify in this session: saccade duration ~20–100 ms scaling with amplitude; visually triggered saccade latency ~150–250 ms; blink duration ~100–400 ms (one low-quality web source in my results said 300–400 ms); vergence velocity of order 10–25°/s. Treat as unverified.
- The fetched review's text attributes "200–250 ms" to saccade duration in reading (citing Rayner 2012); this is almost certainly the fixation-duration figure, misplaced. Do not quote it as saccade duration.
- No fetched source gave tremor frequency.

---

## 2. The pupil: what it reveals, how fast, and the brightness confound

### Takeaway
Pupil dilation is a real, replicated marker of arousal, mental effort and surprise (linked to locus coeruleus–noradrenaline activity, with superior colliculus and hypothalamic contributions), but it is slow (peaks 0.5–2 s after the event) and small (cognitive effects are roughly <1%–5% of pupil size, or fractions of a millimetre) compared with the light reflex (2–8 mm range, begins at ~200 ms). On an ordinary uncontrolled screen, brightness changes will swamp cognitive effects; it is unsuitable as a primary click signal.

### Cited Findings
- Human pupil diameter ranges ~2–8 mm (about a 16-fold change in light entry) — [Mathôt 2018, J. Cognition](https://doi.org/10.5334/joc.18)
- Pupil light response: latency at least ~200 ms (shorter for intense stimuli, longer with age); strong constriction from ~0.2 to 1.5 s; recovery after light offset takes ~10–30 s; after bright blue light the pupil can stay slightly constricted for minutes — [Mathôt 2018](https://doi.org/10.5334/joc.18)
- Psychosensory (arousal/effort) response: an orienting dilation peaking 0.5–1 s after stimulus onset, strongest for unexpected and salient stimuli, followed by a slower dilation around 1–2 s. Fast component attributed to intermediate superior colliculus (possibly with phasic LC); slower arousal/effort component to hypothalamus and locus coeruleus; LC also inhibits the Edinger–Westphal nucleus — [Mathôt 2018](https://doi.org/10.5334/joc.18)
- Magnitude: Hess & Polt (1960) reported ~20% diameter change to arousing images, but modern cognitive effects are generally small, roughly <1% to ~5% of pupil size — [Mathôt 2018](https://doi.org/10.5334/joc.18)
- Classic load findings: dilation increases with cognitive load (Hess & Polt 1964; Hyönä 1995); larger pupils in distracted drivers (Recarte & Nunes 2000) — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531)
- Harder tasks increase both amplitude and latency of dilation; van der Wel & van Steenbergen (2018) argue dilation indexes effort exerted rather than task difficulty per se — [van der Wel & van Steenbergen, Leiden repository](https://scholarlypublications.universiteitleiden.nl/access/item%3A2973874/view)
- LC link is plausible but not exclusive: whether LC plays the central role for cognitive vs affective arousal "remains an open question", and a superior-colliculus pathway may contribute — [Scientific Reports 2022](https://link.springer.com/article/10.1038/s41598-022-05280-1); LC–NE framing reviewed in [Huang & Clewett chapter, 2023](https://clewettlab.psych.ucla.edu/wp-content/uploads/sites/16/2023/04/2023_Pupil_Chapter_Clewett_Submitted_v2.pdf)
- Luminance confound: luminance strongly shapes pupil responses; luminance levels vary across studies making results hard to compare; evidence conflicts on whether low or high luminance amplifies cognitive effects — [Scientific Reports 2022](https://link.springer.com/article/10.1038/s41598-022-05280-1)
- A 2026 VR paper states light reflexes can mask task-evoked responses and proposes iso-luminant designs (luminance held constant while load varies) — [Cureus 2026, PMC12921460](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12921460/)
- Matching objective luminance is not sufficient: perceived brightness (e.g., pictures of the sun), colour (blue vs red), gaze position, near-focus (pupil near response: constriction 0.6–2 s after refocusing) and even imagery of brightness change pupil size — [Mathôt 2018](https://doi.org/10.5334/joc.18)
- No consensus on which factors to control in cognitive pupillometry — [Mathôt & Vilotijević 2022 methods paper (record)](https://ouci.dntb.gov.ua/works/4O1j5YO9)
- Standard preprocessing discards ~200 ms around blinks — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531)

### Inferences
- A click decision must be made in ~100–300 ms to feel responsive; the pupil's 0.5–2 s response and 10–30 s recovery make it unusable as a trigger. Its plausible role is a slow context feature (workload/fatigue estimate, adaptive dwell) and only if screen luminance at the gaze point is logged and regressed out.
- A laptop webcam at ~60 cm images the pupil at only a few pixels and cannot separate pupil from dark iris without infrared; a 1–5% diameter change is realistically below a webcam's resolution. Pupillometry should be considered out of scope for a webcam-only design. (Inference; I found no source quantifying webcam pupillometry precision.)

### Gaps
- No fetched source gave an absolute mm figure for task-evoked dilation (commonly quoted as ~0.1–0.5 mm; unverified here).
- No direct study found quantifying how many cd/m² of screen change produces a confound equal to a typical cognitive effect.
- Decision-making/surprise claims (pupil-linked uncertainty, "adaptive gain" exploration/exploitation) are described qualitatively in Mathôt 2018; I did not retrieve primary quantitative studies.

---

## 3. Eye behaviour before deliberate action; "just looking" vs "intending to select"; ML intent prediction

### Takeaway
In natural action the eyes lead the hand: gaze lands on the object ~0.5–1 s before manipulation in everyday tasks, and ~0.3 s before a touch/click in screen pointing — but the lead shrinks or reverses when the target location is already known. Gaze-only ML classifiers of selection intent report F1 from ~0.8 to ~0.95 in controlled VR tasks, but these numbers come from small lab datasets with simplified tasks, older attempts had very low precision, and gains over a plain dwell timer in real use are modest.

### Cited Findings
Eye–hand timing
- Tea-making (Land, Mennie & Rusted 1999): eye movements precede motor acts; the saccade to an object precedes first manipulation by ~0.56 s, and trunk movement precedes the first saccade by ~0.61 s — [Land et al. 1999 PDF](https://robots-that-learn.github.io/resources/teamaking-land-mennie-rusted-1999.pdf); timing figures from [lecture summary of Land's work](https://wayne2wang.github.io/teaching/2023ActPer/slides/2016landEyeMovementSlides.pdf)
- Review statement: central vision reaches the manipulation target ~0.5–1 s before the hand makes contact — [PMC7961111](https://pmc.ncbi.nlm.nih.gov/articles/PMC7961111)
- Johansson, Westling, Bäckström & Flanagan (2001, J. Neurosci. 21:6917): subjects fixate almost exclusively task landmarks (contact points are "obligatory" gaze targets), never the hand or moving object; gaze leads the hand to the landmark and leaves at about the time the hand arrives — [Scilit record](https://www.scilit.net/publications/f1346ff5d03f134a0b4e03fbfc173c22); [Flanagan lab summary](https://flanaganlab.com/home/projects/eye-hand-coordination-during-object-manipulation)
- Later Fooken/Johansson/Flanagan preprint (2024): with fingertip contact, gaze shifted away from landmarks ~400 ms before contact (different task; not the 2001 paper) — [bioRxiv preprint PDF](https://ookenfooken.github.io/files/FookenJohanssonFlanagan.bioRxiv.2024.pdf)
- Look-ahead fixations (Mennie, Hayhoe & Sullivan 2007): occurred before ~20% of reach/grasp movements, on average ~3 s before the reach; eye–hand latency changed by 122 ms after a look-ahead — [Experimental Brain Research](https://link.springer.com/doi/10.1007/s00221-006-0804-0)
- Screen pointing: gaze fixations led touch input by ~337 ms and landed within ~197 px; comparable mouse studies report ~0.3 s and ~160 px — [Lancaster gaze-touch study](https://eprints.lancs.ac.uk/id/document/66637)
- Caveat: gaze leads the mouse "but not as much as previously reported" and it depends on target type; when the approximate target location was known, the cursor often led gaze — [Microsoft Research, PETMEI 2014](https://microsoft.com/en-us/research/wp-content/uploads/2016/02/petmei2014-eye-mouse-cameraready-copyright.pdf); pointer movements can begin before the first target fixation — [Bieg et al., Konstanz](https://kops.uni-konstanz.de/bitstreams/e675a04f-aec8-4a83-b457-bf6cf1773388/download)

Looking vs selecting, and ML intent models
- Fixation duration alone separated target from non-target fixations in free visual search at 70.8% (balanced, chance 50%; 36 participants, realistic scenes); a larger gaze-feature set gave no improvement — [Sharma et al., ICMI 2024 / arXiv 2508.01853](https://arxiv.org/html/2508.01853)
- Bayesian+SVM intent model (Yonsei; IEEE TVCG 2025; 20 participants, 3D target acquisition in VR): accuracy 0.972, F1 0.953, AUC 0.988 with fixation dispersion (std x/y), fixation velocity, second-fixation duration and saccade features; notably first-fixation duration was NOT a reliable discriminator (significant in only 4 of 8 conditions). In a 23-person follow-up, intent-based selection was not faster than 600 ms dwell and had lower error only in one of two layouts. Authors' limits: binary task, stationary targets, no distractors, may need retraining per task. The paper's reported F1 values are internally inconsistent (0.953/0.957/0.96) — [arXiv 2411.06726](https://arxiv.org/html/2411.06726v1)
- GazeIntent (2024; LSTM on gaze velocity/acceleration/displacement; 18 training + 16 test subjects, VR): F1 = 0.94 (0.927 on full test set); continuous gaze-dynamics features dominated, event features (fixation/saccade stats) alone gave F1 = 0.268; used to scale dwell time adaptively; time-to-completion showed no significant improvement; 63% of returning users preferred it — [arXiv 2404.13829](https://arxiv.org/html/2404.13829v1)
- Prior work as summarised by GazeIntent: Isomoto et al. 2022 random forest, 127 features, 2 s window, F1 = 0.8; David-John et al. 2021 (ETRA) AUC-PR = 0.12, i.e. low precision, not deployed in real time; Bednarik et al. 2012 offline only — [arXiv 2404.13829](https://arxiv.org/html/2404.13829v1)
- LSTM on VR gaze logs predicts the chosen object above chance a few seconds before selection — [Aalborg thesis](https://projekter.aau.dk/prediction-of-choice-using-eye-tracking-and-vr-99c2b0d8.html)
- A 2026 preprint uses a temporal convolutional autoencoder to flag anomalous gaze (likely erroneous selections) across dwell and gaze+head-nod methods — [arXiv 2601.15146](https://arxiv.org/pdf/2601.15146)

### Inferences
- For a gaze + finger system, the expected ordering is: gaze arrives on target, then ~0.3 s later the finger acts. The system should bind the click to where gaze was ~100–400 ms before the finger event (not at the instant of the event), because gaze often leaves the target around or before contact (Johansson 2001; Fooken 2024). This "look-back window" is a design inference, not a tested prescription.
- Reported intent-model scores (F1 0.93–0.97) are measured against class-imbalanced, lab-task labels and are not comparable to each other; David-John's AUC-PR of 0.12 on a more naturalistic task is a warning that precision collapses when "just looking" dominates.
- Because fixation duration alone gives ~70% and gaze dynamics add more, gaze features are a useful prior for a fused classifier (gaze + finger + EEG), but not a stand-alone trigger.

### Gaps
- I could not retrieve primary numeric results from Bednarik 2012 or David-John 2021 directly (only as characterised by a later paper).
- No source found giving mean fixation duration for "intend to select" vs "inspect" on a 2D desktop UI with a webcam-grade tracker; all strong results are from head-mounted VR trackers (~1° accuracy, 60–120 Hz).
- No pooled meta-analysis of intent-prediction accuracy exists that I could find.

---

## 4. The Midas-touch problem and its solutions; speeds and error rates

### Takeaway
"Midas touch" is the problem that the eyes are always looking, so any gaze-activated interface fires on things the user merely inspects. Dwell is the default fix but trades speed against false activations (gaze throughput ~1.7–3.1 bits/s, versus ~3–7 bits/s for mouse/touch; dwell typing plateaus near 20 wpm). Adding a separate confirmation channel (pinch, button, EMG, EEG) removes the ambiguity at the cost of a second sensor; gaze+pinch is now the mainstream commercial design (Apple Vision Pro), and gaze+EEG hybrids remain slower but can be more accurate.

### Cited Findings
Dwell and its trade-off
- Dwell-time threshold is "the standard solution"; long thresholds are tiresome, short ones misclassify spontaneous gaze as commands — [Ovchinnikova et al. 2021, Frontiers in Neuroscience](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2021.619591/pdf)
- Pilot data: 200 ms dwell caused >50 Midas touches and 300 ms >40; a Fitts-based adaptive technique reached mean dwell 86.7 ms with a 10.0% Midas-touch rate — (search snippet) [Isomoto et al., ETRA 2018](https://www.iplab.cs.tsukuba.ac.jp/~isomoto/papers/isomoto_etra2018.pdf)
- Literature range for gaze-input Fitts throughput: ~1.7–3.1 bits/s — [MacKenzie group, ETRA 2026](https://www.yorku.ca/mack/etra2026a.html)
- Head-mounted display, 41 subjects, 300 ms dwell: mouse 3.24 bits/s, head pointing 2.47, gaze pointing 2.13 — [Hansen et al., ETRA 2018](https://www.yorku.ca/mack/etra2018.html)
- 12-participant ISO 9241-9 study: gaze 2.55 bits/s (movement time 1.04 s), touch 6.67 bits/s — [arXiv 2208.01248](https://arxiv.org/abs/2208.01248)

Blink / wink
- Standardised ISO 9241-411 comparison (2026; Tobii Pro Nano, 12 participants): blink (both eyes closed ≥200 ms) 2.11 bits/s, 9.88% errors, 1434 ms movement time; dwell (600 ms) 1.95 bits/s, 1.82% errors, 1901 ms; wink (≥500 ms) 1.56 bits/s, 20.4% errors. Most participants preferred dwell; 75% rated wink most tiring. Earlier studies (MacKenzie 2012; Wei 2025) found dwell outperformed blink — [ETRA 2026](https://www.yorku.ca/mack/etra2026a.html)

Gaze gestures and smooth pursuit
- Handheld-mobile comparison (CHI 2023): Pursuits 1.36 s per selection, dwell 2.33 s, gaze gestures 5.17 s; gestures slowest but most accurate, seated and walking — [TechXplore report of CHI 2023 study](https://techxplore.com/news/2023-04-eye-tracking-peek-future-mobile-device.pdf)
- Pursuits (Vidal et al. 2013) matches eye motion to moving-object motion by correlation and so needs no gaze calibration; Orbits (Esteves et al. 2015) applied this to smartwatches — [Vidal et al. 2013](https://www.unibw.de/usable-security-and-privacy/publikationen/pdf/vidal2013chi.pdf/@@download/file/vidal2013chi.pdf); [Orbits](https://typeset.io/pdf/orbits-gaze-interaction-for-smart-watches-using-smooth-58d9igc13o.pdf)
- Authors argue pursuit-based selection matters most for low-accuracy systems (very low-cost, self-made or calibration-free trackers) — [Springer record of CHI EA paper](https://www.springerprofessional.de/doi/10.1145/3027063.3053233)
- Saccade-based confirmation proposed as another dwell alternative — [SFU 2022](https://vvise.iat.sfu.ca/user/data/papers/saccadeconfirm.pdf)

Gaze + pinch / hand
- VR Fitts study (Mutasim et al., ETRA 2021) with gaze pointing: pinch slightly slower/more error-prone than button click (not significant); dwell had fewest errors but significantly lower throughput — [ETRA 2021](https://vvise.iat.sfu.ca/user/data/papers/pinchclickdwell.pdf)
- Secondhand report of Pfeuffer's results: Gaze+Pinch ~2.5 s vs hand-ray ~4.6 s per task, error ~3% vs ~1% — (secondary source, verify) [AppleInsider forum summary](https://forums.appleinsider.com/discussion/232615)
- CHI 2026: for multi-object selection, a double-pinch with gaze+pinch gave best time, error and efficiency — [arXiv 2602.12406](https://arxiv.org/html/2602.12406v1); CHI EA 2026 (9 participants, Samsung Galaxy XR): "sticky/magnetic" heuristics significantly reduced gaze+pinch selection errors with stable throughput — [arXiv 2603.26608](https://arxiv.org/abs/2603.26608v1)
- Headset eye-tracking accuracy underlying these: Apple Vision Pro 1.11° and 0.93° in two setups (FoV ~34°x18°) — [arXiv 2406.00255](https://arxiv.org/pdf/2406.00255); Meta Quest Pro 1.652° accuracy, 0.699° precision — [Wei et al. 2023](https://www.psy.ox.ac.uk/publications/publication_modal/1525522)
- Low-reliability data point: an independent, non-IRB 2026 preprint (69 participants) found "gaze" 4.73 vs hand 5.17 bits/s and 19.1% vs 1.8% errors, with 99.2% of gaze errors being unintended activations — but gaze was simulated from mouse input with 500 ms dwell, not real eye tracking — [arXiv 2603.15991](https://arxiv.org/html/2603.15991)

Gaze + EMG
- Wrist sEMG (Meta/CTRL-labs, Nature 2025; trained on >6,500 people, works without per-user calibration): 0.88 discrete gesture detections/s (pinch, tap, swipe), 0.66 target acquisitions/s in continuous navigation, handwriting 20.9 wpm (personalisation +16%) — [Kaifosh et al., Nature 645 (CSHL repository)](https://repository.cshl.edu/id/eprint/42049/)
- Older facial-EMG hybrids: Partala et al. 2001 gaze+EMG faster than mouse but 34% error; Surakka et al. 2004 found no speed difference — [COGAIN D4.9 report](https://www.wiki.cogain.info/images/d/d1/COGAIN-D4.9.pdf). Chin et al. 2007: mouse 0.94 s, gaze alone 3.07 s, gaze+EMG 4.68 s per selection, but far lower error for the hybrid — (secondary summary, verify) [review site](https://a11y-paradise.onrender.com/reviews/69e14b5b7fadd4816b28d457)

Gaze + EEG
- NeuroGaze (2025, VR, 20 participants): gaze selects candidates, an EEG-decoded "pull" command confirms; fewer errors than controllers or gaze+pinch but longer completion times — [PMC12678320](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12678320/)
- Gaze + SSVEP fusion (2016): gaze defines a region quickly, SSVEP picks one target; fusing inputs beats using them sequentially — [Frontiers in Neuroscience 2016](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2016.00454/epub)
- Gaze + motor-imagery click (Hou et al. 2020, GIMIS): fusion more reliable for 10 of 12 participants and 29% faster than earlier gaze+BCI hybrids — (search snippet) [Frontiers in Human Neuroscience 2025](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2025.1695446/full)
- SSVEP + EOG hybrid (2023): eye movements pick a target group, SSVEP resolves within it — [Frontiers in Human Neuroscience 2023](https://frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2023.1103935/pdf)

Gaze typing speeds
- Dwell keyboard with user-adjustable dwell: 6.9 wpm in session 1 to 19.9 wpm in session 10, as dwell fell from 876 ms to 282 ms — [Majaranta, Ahola & Špakov, CHI 2009](https://homepages.tuni.fi/oleg.spakov/publications/Majaranta_CHI_09.pdf)
- Dwell-free potential: 46 wpm mean in a simulation with a perfect recogniser (a projection, not a deployed rate); fastest real gaze systems "plateau at around 20 wpm" — [Kristensson & Vertanen, ETRA 2012](https://www.keithv.com/pub/dwellfree/kristensson-dwell-free.pdf)
- EyeSwipe (gaze paths): 11.7 wpm after 30 min (10 participants) — [Kurauchi et al., CHI 2016](https://www.cs.bu.edu/fac/betke/papers/Kurauchi-etal-CHI-2016.pdf)
- Dasher by gaze: 17.5 wpm after ten 15-min sessions; reviews give 16–26 wpm (upper end with word completion) — (search snippets) [Context Switching, ETRA 2010](https://latin.ime.usp.br/media/papers/pdf/ContextSwitchingETRA10.pdf); [arXiv 1601.06359](https://www.arxiv.org/pdf/1601.06359)

### Inferences
- A physical finger action is the cheapest way to dissolve the Midas touch: it moves the "commit" decision out of the eye channel entirely, which is exactly why gaze+pinch won commercially. EEG then need not carry the click; it can serve as a soft confirm/veto or error detector.
- With a low-accuracy tracker, three approaches tolerate error best: (a) large targets with snapping/"sticky" heuristics, (b) pursuit matching (calibration-free, relative motion), (c) gaze for coarse region + second modality for fine choice (the gaze+SSVEP pattern).
- Realistic performance envelope for the planned system: below the ~2–3 bits/s reported with research-grade IR trackers, since those studies used ~0.5–1.5° accuracy hardware.

### Gaps
- No peer-reviewed Fitts-throughput figure for Apple Vision Pro gaze+pinch was found; and no published study of gaze + wrist-sEMG click throughput.
- No bits/s value retrieved from the Nature sEMG paper.
- NeuroGaze and other gaze+EEG hybrids do not report ISO-comparable throughput; the authors themselves say differing confirmation pipelines limit comparison.

---

## 5. Fixation-related potentials (FRPs): can fixation-locked EEG tell target from non-target fixations?

### Takeaway
FRPs are EEG responses averaged or classified time-locked to fixation onset (rather than to stimulus onset); target fixations evoke a P300-like parietal positivity, and fixations intended as commands show a slow parieto-occipital negativity. Single-fixation classification works above chance but modestly: roughly 53–65% for EEG-only saccade/fixation-locked methods, ~0.65 AUC in a driving study, ~73% for spatial-filter (CSP) EEG features, and ~79–84% when EEG is fused with fixation duration; one ~93% claim uses network features and was not verified.

### Cited Findings
- Definition and early evidence: Kamienkowski et al. (2012) showed a P300-like late parietal effect for target vs distractor fixations in EEG epochs locked to fixation onset — [Sharma et al., arXiv 2508.01853](https://arxiv.org/html/2508.01853)
- Brouwer et al. 2013 (J. Vision 13(3)): single FRPs classified as target vs non-target at a mean of ~62% across 11 participants, using a pre-defined scan order — as summarised in [arXiv 2508.01853](https://arxiv.org/html/2508.01853); original: [TNO repository PDF](https://publications.tno.nl/publication/1906495/Fpen7E/brouwer-2013-distinguishing.pdf)
- Brouwer et al. 2017: fixation duration + saccade-related potentials + SVM, 65% mean within-user accuracy over 21 users — [arXiv 2508.01853](https://arxiv.org/html/2508.01853)
- Sharma et al. (ICMI 2024; 36 participants, 140 realistic scenes, 20-channel wet Enobio EEG at 500 Hz, 60 Hz Tobii Pro Nano; balanced classes, chance 50%): within-user — fixation duration alone 70.8%, CSP EEG alone 72.5%, fused 78.9%; cross-user fused 83.6%; reimplemented Brouwer-2017 baseline 53.4% within-user / 56.9% cross-user. Generic statistical/spectral EEG features were near chance (52.1%). Temporal (LSTM over prior fixations) modelling did not help. Limitation stated: wet electrodes; dry/mobile EEG expected to be worse — [arXiv 2508.01853](https://arxiv.org/html/2508.01853)
- Closed-loop driving study (2021): single eye-fixation-related potential classification ~0.65 AUC on average across subjects — [Aydarkhanov et al. 2021](https://srv-clst-301-data66.zhaw.ch/bitstream/11475/22244/3/2021_Aydarkhanov-etal_Closed-loop-EEG-study-visual-recognition-driving.pdf)
- Finke et al. 2016 (PLoS ONE) demonstrated single-trial FRP classification toward FRP-based interfaces — [Bielefeld record](https://pub.uni-bielefeld.de/record/2900973)
- Target rarity (low probability) is likely a key condition for eliciting a fixation-related P300 — [Frontiers in Human Neuroscience 2017](https://www.frontiersin.org/articles/10.3389/fnhum.2017.00357/full)
- FRP network features (IEEE TNSRE 2023 line of work, 70 participants) report 92.74% target/non-target accuracy — unverified: study design not retrieved — [DOAJ record](https://doaj.org/article/c694d18ed46d46c7a4c30c3f36d08cfd)
- Intentional vs spontaneous fixations (Shishkin et al. 2016, 8 participants, gaze-controlled game): a slow negative wave, maximal parieto-occipitally, appears 200–500 ms after fixation onset when the fixation is used for control and is absent/much smaller for spontaneous fixations (resembles stimulus-preceding negativity). Classifier on 13 channels, 300 ms window: specificity 0.90 ± 0.07 but sensitivity only 0.38 ± 0.14 for first fixations, lower for later ones. The authors propose a hybrid "eye-brain-computer interface" but describe it as prospective — [Frontiers in Neuroscience 2016](https://public-pages-files-2025.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2016.00528/text)
- MEG follow-up (2021): intention detection before interface feedback was "not sufficient for online single-trial eye fixation classification" using MEG alone — [Ovchinnikova et al. 2021](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2021.619591/pdf)
- Even 9-arcmin microsaccades evoke cortical responses at 100–140 ms (Dimigen 2009), a confound for fixation-locked EEG — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531)

### Inferences
- With consumer/dry EEG, expect FRP-only single-fixation accuracy nearer the 53–65% end than the 79–84% end; the best-case numbers used wet research EEG, balanced classes, and a clean lab search task.
- The useful framing is EEG as a weak, high-specificity vote (Shishkin: 0.90 specificity, 0.38 sensitivity): it can shorten dwell or veto false activations, but cannot be the sole click.
- FRP paradigms need eye-tracker and EEG clocks aligned to within tens of milliseconds; a 30 Hz webcam gives ±33 ms fixation-onset jitter, which will smear P300-scale components less than early (lambda/P1) components. (Inference; no source quantified this for webcams.)
- The fused-feature result (fixation duration contributing as much as EEG) suggests most achievable benefit comes from combining cheap gaze features with EEG rather than EEG sophistication.

### Gaps
- No study found that classifies FRPs using a webcam or EOG as the fixation detector; all used IR trackers.
- Lambda response/P1 timing values for FRPs were not in the fetched texts.
- Sharma et al.'s cross-user accuracy exceeding within-user accuracy is unusual (probably more training data); I could not check for leakage.

---

## 6. How gaze is measured: IR trackers, webcam appearance models, EOG; realistic accuracy and error sources

### Takeaway
Realistic accuracy tiers: research IR trackers ~0.5° in independent tests; consumer IR bars and headsets ~0.5–1.7°; laptop webcams ~2–4.5° after calibration (best-case lab claims ~1.4–2.4°, uncalibrated cross-person models 4–10°); EOG ~1–2° in good conditions for horizontal movement but with drift, poor vertical performance and 2.7–10° errors in practical/wearable forms. At 60 cm, 1° is about 1 cm on screen, so a webcam system resolves roughly a 3x3 to 6x4 grid of screen regions, not individual buttons.

### Cited Findings
Infrared video trackers
- Independent comparison: EyeLink 1000 mean spatial accuracy 0.57° vs Pupil Labs glasses 0.82° (N=15); accuracy decayed slightly over time for EyeLink but strongly for the head-worn glasses (slippage) — [bioRxiv 536243](https://www.biorxiv.org/content/10.1101/536243v1.full)
- Tobii Eye Tracker 5 (consumer IR bar) measured at 0.9° (15 mm at 800 mm), staying 0.5–0.6° under head rotation and body shift (single-user test) — [Frontiers in Robotics and AI 2024](https://www.frontiersin.org/articles/10.3389/frobt.2024.1369566)
- Manufacturer accuracy is determined under optimal conditions and is hard to compare across vendors; Tobii computes its figures from recordings with a high proportion of valid data — (search snippet) [review, PMC11659352](https://pmc.ncbi.nlm.nih.gov/articles/PMC11659352); [Tobii data quality page](https://analytics.tobiipro.com/resource-center/data-quality)
- Tobii Pro Spectrum vs EyeLink 1000 Plus: both resolve microsaccades with rates consistent with the literature; EyeLink yielded higher microsaccade rates — [Behavior Research Methods 2020](https://link.springer.com/article/10.3758/s13428-020-01430-3)

Webcam / appearance-based models
- Deep-model benchmark (Cheng et al., TPAMI 2024 review), within-dataset angular error on MPIIFaceGaze (laptop webcams): Zhang 2015 6.39°, GazeNet 5.76°, FullFace 4.93°, Dilated-Net 4.42°, CA-Net 4.27°, Gaze360 4.06°, GazeTR-Hybrid 4.00°, AFF-Net 3.73°; on ETH-XGaze, Gaze360 4.46° — [arXiv 2104.12668](https://arxiv.org/html/2104.12668v2)
- Cross-dataset (unseen camera/people) is far worse: original MPIIGaze paper improved the hardest cross-dataset case from 13.9° to 10.8° — [MPIIGaze, arXiv 1711.09017](https://ar5iv.arxiv.org/html/1711.09017)
- ETH-XGaze competition best ~3.11°; OpenVINO gaze model 6.95° MAE uncalibrated — [Frontiers in Robotics and AI 2024](https://www.frontiersin.org/articles/10.3389/frobt.2024.1369566)
- GazeCapture/iTracker (2016): 1.71 cm error on phones, 2.53 cm on tablets — [Frontiers in Robotics and AI 2024](https://www.frontiersin.org/articles/10.3389/frobt.2024.1369566)
- Same-setup comparison at 800 mm (one user): Tobii 0.9°; GazeRecorder (webcam, ~30-point calibration) 2.65°; OpenVINO + 4-point calibration 3.3°; ETH-XGaze model + calibration 3.2°. With head turns webcam errors rose to 4.1–5.1°; side lighting produced reflections that distorted output — [Frontiers in Robotics and AI 2024](https://www.frontiersin.org/articles/10.3389/frobt.2024.1369566)
- WebGazer: ~4.06 cm on-screen error (via Heck et al. 2023); earlier studies 3–4°, original framework >4° average — [Frontiers in Robotics and AI 2024](https://www.frontiersin.org/articles/10.3389/frobt.2024.1369566); [PMC11289017](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11289017/)
- Best reported online webcam result with a modified setup: 2.4° accuracy, 0.47° precision — [Behavior Research Methods 2023](https://link.springer.com/10.3758/s13428-023-02190-6)
- 2025–26 scoping review: webcam trackers typically show ~3°–4.5° spatial error — [arXiv 2605.02898](https://arxiv.org/pdf/2605.02898)
- Learning-based webcam tracker: median error "just over 2°" under controlled conditions; >1° better than WebGazer with free head movement — [University of Nebraska dissertation](https://digitalcommons.unl.edu/computerscidiss/255)
- Vendor claims (treat cautiously): Noldus FaceReader ~1.8 ± 1.5° on a 15-inch laptop vs 0.51° for Tobii Pro Nano — [Noldus white paper](https://noldus.com/shared/resources/book/noldus-white-papers-resources/chapter/facereader/page/facereader-webcam-based-eye-tracking); iMotions WebET 3.0: >70% of participants ≤3°, >90% ≤5° — [iMotions validation](https://imotions.com/blog/learning/product-news/webcam-eye-tracking-validation-study/)
- EyeTheia (2026; open iTracker-style CNN + MediaPipe landmarks, 13-point fine-tune calibration, CPU-only laptop): before calibration ~393 px mean error (~24% of screen diagonal) on MPIIFaceGaze; versus the commercial SeeSo webcam tracker, 75.1% agreement on left/right screen side and ~2.6x more frame-to-frame jitter (69.4 vs 26.2 px) — [arXiv 2601.06279](https://arxiv.org/html/2601.06279)
- Behavioural consequence: classic eye-tracking effects replicate with WebGazer but with 20–27% smaller effect sizes; workable only with ≤4 large regions of interest — [Van der Cruyssen et al., Behavior Research Methods](https://link.springer.com/content/pdf/10.3758/s13428-023-02221-2.pdf); WebGazer is less able to detect short, subtle effects than an IR tracker — [Slim et al. 2024, PMC11627531](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11627531/)
- No consensus on how webcam gaze accuracy should be quantified (gaze-vector angle vs on-screen distance) — [Frontiers in Robotics and AI 2024](https://www.frontiersin.org/articles/10.3389/frobt.2024.1369566)

Electrooculography (EOG)
- EOG is "one of the easiest means to estimate eye movements using a low-cost device"; electrode type and placement affect signal quality — [Chang 2019, Sensors (PMC6630230)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6630230/)
- Electrodes are placed in pairs left/right of the eyes (horizontal) and above/below one eye (vertical) — [Wikipedia: Electrooculography](https://en.wikipedia.org/wiki/Electrooculography)
- Linear range: ±20° with naso-temporal electrodes, up to ±30° bi-temporal; DC recordings always have drift superimposed on the signal — [FAU eye-movement recording notes](https://www4.cs.fau.de/~wosch/fb/eye-movement.html)
- Approximate accuracy 1–2°, with amplifier drift requiring repeated calibration — [comparison table, J. Otolaryngology–HNS](https://journalotohns.biomedcentral.com/articles/10.1186/s40463-015-0078-2/tables/1)
- Sensitivity ~20 µV per degree, approximately linear within ±30° — patent statement, not peer-reviewed — [US patent 8,333,475](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8333475); conventional linear-approximation EOG gaze tracking gives 5–10° error at larger angles — [US patent 8,449,116](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8449116)
- 2025 comparison: conventional ("gold-standard") EOG mean absolute error 2.68 ± 2.23° for 2.5–15° saccades; ear-worn EOG 4.34 ± 3.99° and unable to capture vertical movements reliably — [earEOG, arXiv 2506.07193](https://arxiv.org/pdf/2506.07193)
- EOG is better at classifying discrete eye gestures than estimating angle: smart-glasses system reports 96.68% on 11 eye-movement classes — [GAPSES, arXiv 2406.07903](https://iris.unimo.it/retrieve/033dbde3-a9ac-4caf-abd0-e4135b5dc6b8/2406.07903v2.pdf)
- Drift mitigation methods have been systematically compared (five techniques) — [EOG baseline drift comparison (record)](https://vufind-test.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-c366t-368eb4d95ccd6e83f70e06756bcf2376e2fce2ce6a4929dbb05e283e9a1044573/Details); a 2002–2022 systematic review covers electrode layouts, hardware and metrics — [Tao et al. 2023](https://www.oaepublish.com/articles/chatmed.2023.05)
- Blink handling matters for all methods: a CHI 2024 analysis of 11 public datasets shows blink-induced missing data and how it is treated changes downstream accuracy — [Grootjen et al., CHI 2024](https://www.medien.ifi.lmu.de/pubdb/publications/pub/grootjen2024uncoveringand/grootjen2024uncoveringand.pdf)
- Newer camera-free option: electric-charge-variation (QVar) sensing on smart glasses evaluated across 29 users/100 recordings (2025) — [arXiv 2511.08279](https://arxiv.org/abs/2511.08279v1)

### Inferences
- Geometry: error on screen ≈ distance x tan(angle). At 60 cm, 1° ≈ 1.05 cm, 3° ≈ 3.1 cm, 4.5° ≈ 4.7 cm. A 13–14-inch laptop screen (~30 x 19 cm) therefore supports roughly 6x4 reliably distinguishable targets at 3° error with margin, fewer at 4.5°.
- Webcam error sources consistently named: head rotation/translation after calibration, side lighting and reflections, low eye-region resolution, per-person offset (the angle between optical and visual axis cannot be seen in an image, so a person-specific calibration is unavoidable), and frame-to-frame jitter. Glasses are flagged as a problem but I found no effect size.
- EOG and webcam are complementary: EOG gives millisecond-precise saccade/blink timing (good for time-locking EEG and detecting fixation onset) but drifts in absolute position; the webcam gives drift-free but noisy, low-rate absolute position. If the EEG headset has frontal channels, EOG is effectively free.
- Since EOG appears on frontal EEG electrodes anyway, the "brain signal" channel and the EOG channel must be explicitly separated or the EEG classifier will learn eye movements rather than neural intent.

### Gaps
- I could not open the main EOG reviews (PMC/MDPI blocked). The widely quoted sensitivity range of ~5–20 µV/°, corneo-retinal potential of ~0.4–1 mV, usable band of roughly DC–30 Hz, and blink amplitudes of hundreds of µV are NOT verified here; only the 20 µV/° patent figure was seen.
- No peer-reviewed 2025–26 head-to-head of modern webcam models vs EyeLink/Tobii on the same laptop was retrieved in full; the "webcam close to laboratory standards" paper's final accuracy numbers were not extracted.
- No quantified effect sizes for glasses, lighting level, or calibration drift over time for webcam trackers.
- Few-shot personal calibration gains (error vs number of calibration points) were not quantified in the fetched review.

---

## 7. Human-factors limits and users with motor disabilities

### Takeaway
Gaze input is tiring and error-prone when the eyes must both perceive and command; dwell in particular is linked to fatigue, and a meaningful minority of users with ALS under-use or abandon eye-gaze devices because of eye tiredness and oculomotor decline. Eye control is not guaranteed in the target populations: ptosis, dry eye, nystagmus and (in late ALS) loss of voluntary eye movement all degrade tracking, and calibration itself is a barrier.

### Cited Findings
- Dwell-based gaze input can add to digital eye strain and fatigue, and gaze interfaces "have largely neglected these risks"; the direct impact is poorly measured because measurement devices themselves induce symptoms — [Hirzle et al., ETRA 2020](https://www.uni-ulm.de/fileadmin/website_uni_ulm/iui.inst.100/institut/mitarbeiterbereiche/hirzle/Publications/ETRA_2020_-_A_Survey_of_Digital_Eye_Strain_in_Gaze-Based_Interactive_Systems.pdf)
- Closing one eye (wink) was rated the most tiring selection method by 75% of participants; intentional blink selection had ~10% errors vs ~2% for dwell — [ETRA 2026](https://www.yorku.ca/mack/etra2026a.html)
- Gaze trajectories can detect visual fatigue in VR (up to 94% accuracy reported on high-attention tasks) — [arXiv 2510.12994](https://arxiv.org/html/2510.12994)
- Vergence–accommodation conflict in headsets impairs depth perception, raises discomfort and changes oculomotor behaviour during gaze selection — [SFU study](https://vvise.iat.sfu.ca/user/data/papers/vacgazeconflict.pdf)
- ALS, survey of 30 people with advanced disease: 23.3% (n=7) had low daily eye-tracking use, most often because of eye-gaze tiredness and oculomotor dysfunction — (search snippet; small single-group sample) [Spataro et al. record](https://www.peeref.com/works/6307177)
- Italian multicentre study of eye-tracking users: nystagmus 8.8%, eyelid ptosis 16.2%, and increased fatigue reported — (search snippet) [JDREAM](https://ese-journals.unisalento.it/index.php/jdream/article/view/24095)
- Oculomotor function deteriorates measurably from early ALS (n=44) to incomplete locked-in state (n=22) vs controls (n=32) — [Journal of Neurology 2023](https://link.springer.com/article/10.1007/s00415-023-11957-y)
- In later ALS, ocular motility may be impaired, eyes dry from poor eyelid function, ptosis reduces accuracy, sometimes only one eye is trackable; some patients progress to complete locked-in state where voluntary eye movement is lost; a case report describes abandonment as tracking became unreliable — [PMC7715037](https://pmc.ncbi.nlm.nih.gov/articles/PMC7715037); [Frontiers in Human Neuroscience 2020](https://frontiersin.org/articles/10.3389/fnhum.2020.595890/pdf)
- Counterpoint: most people with ALS retain adequate ocular motility long after other voluntary movement is lost, which is why eye-gaze devices are standard; a review argues high-tech AAC improves quality of life but notes eye tracking is a poor fit for those with eye-movement dysfunction and gaze fatigue — [ALS News Today summary of review](https://alsnewstoday.com/news/high-tech-devices-als-improve-quality-life-should-standard-care/)
- Disputed (vendor claim): an eye-gaze manufacturer states that operating a gaze system does not fatigue eye muscles (though eyelid muscles do tire) and that nystagmus below ~3 beats/s can still be tracked — [Eyegaze Inc.](https://eyegaze.com/?p=8388)
- Calibration practice for users who cannot fixate well: slow or step-through calibration, calibrating only part of the screen; clinicians recommend keeping a multimodal backup to eye gaze; ALS users report developing workarounds for calibration drift — [PrAACtical AAC](https://praacticalaac.org/praactical/aac-assessment-corner-with-vicki-clarke-the-eyes-have-it-assessment-considerations-for-high-tech-eye-gaze-access-2/); [ATIA article](https://www.atia.org/wp-content/uploads/legacy/files/public/Research_Article-Eye_Gaze_Access_ALS_4AF258B.doc)
- Involuntary eye behaviour that any interface must tolerate: microsaccades 1–3 Hz, drift, spontaneous blinks ~12–15/min, and attention-driven saccades to salient events — [Frontiers review 2021](https://www.frontiersin.org/articles/10.3389/fcomp.2021.733531)

### Inferences
- A three-channel design (gaze to point, finger to commit, EEG to confirm) reduces eye workload relative to dwell-only control, because the eyes are not held still to issue commands — but it assumes residual finger movement, so it suits able-bodied users and people with partial motor function more than late-stage ALS. For users without finger movement, the finger channel would need replacing by residual EMG or EEG, with the lower speed shown in section 4.
- Calibration burden compounds across modalities (gaze calibration + EEG classifier training + per-user EMG/finger thresholds). Webcam drift with head movement means recalibration every few minutes unless implicit recalibration (e.g., from confirmed clicks, or pursuit-based calibration as in Pfeuffer 2013) is built in.
- Nystagmus and cerebral-palsy-related involuntary head/eye movement will break fixation-based detection; pursuit/gesture or large-region schemes are the more plausible fallback, but I found no quantitative evidence.

### Gaps
- Cerebral palsy: no quantitative study of gaze-tracking accuracy or usability retrieved; only a clinical mention as a candidate population.
- No population prevalence figure for oculomotor dysfunction in ALS; abandonment evidence is small-sample.
- No controlled long-duration (hours) study of fatigue with gaze + manual-confirm interfaces was found; fatigue evidence is mostly for dwell or VR.
- No study found on webcam or EOG gaze tracking in users with nystagmus beyond a vendor rule of thumb.
