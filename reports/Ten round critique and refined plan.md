# Ten-round critique and refined plan

This document stress-tests the eyes, finger, brain and screen-context idea. Each round has three parts:

- **Critic:** a senior researcher's objections.
- **Fix:** ways to overcome each objection.
- **Plan change:** what changes in the plan as a result.

The final refined idea is at the end.

**Basis:** the numbers come from the three research reports in this folder:
- `Brain signals for device control.md`
- `Multisensor body signals for intent.md`
- the screen-context reasoning from the conversation

**How far to trust it:** much of the evidence behind those reports came from abstracts and search summaries. Statements marked *(my reasoning)* are judgement, not published results. Nothing here has been tested yet.

---

## Round 1. Will the signals actually work?

**Critic**

1. **Webcam gaze is shaky.** A calibrated laptop webcam reaches about 3–4.5°, and it gets worse with head movement, poor lighting and glasses. Calibration drifts within minutes of normal use.
2. **The brain's error signal is not as good as the headline.** The roughly 80% single-trial detection rate comes from lab studies with research-grade gel EEG. With a cheap board and 2–5 electrodes, expect lower.
3. **A wrong automatic undo is worse than none.** If the detector raises a false alarm on 10% of correct actions, one in ten things you meant to do gets reversed.
4. **The finger click's false-alarm rate is unknown.** No study reports false clicks per hour in everyday use.
5. **The signals contaminate each other.** Frowning, jaw clenching and eye movements create large electrical noise in EEG. That includes the same frown we planned to use as an error cue.

**Fix**

- **Set an error budget before building anything.** Choose a target for the whole system, for example fewer than 2 wrong actions per hour of use, and work out how good each part must be to meet it.
- **Turn the automatic undo into a soft veto.** When the brain or face signals "wrong", the system pauses and asks rather than reversing. A false alarm then costs one extra confirmation, not a lost action *(my reasoning)*.
- **Recalibrate gaze silently from clicks.** Every confirmed click tells the system where you were really looking, so calibration corrects itself during normal use. Also snap gaze to the nearest clickable element.
- **Measure artefacts instead of fighting them.** Record two eye-movement electrodes (EOG) and the face separately, subtract eye and muscle activity from the EEG, and keep the frown as its own feature.
- **Test each part alone, on yourself, first.** Measure each component's accuracy separately before connecting anything.

**Plan change:** add an error budget, replace automatic undo with a soft veto, and require a component-by-component test.

---

## Round 2. Is it new, or has it been done?

**Critic**

1. **The pieces already exist.**
   - Gaze plus a finger pinch is how Apple Vision Pro works.
   - Meta's wristband reads finger muscle signals.
   - A 2018 study (Kalaganis) combined a gaze keyboard with the brain's error signal.
   - Predicting which on-screen target someone wants is decades old in human–computer interaction research ("target assistance", "semantic pointing").
   - AI agents that operate a screen are now common.
2. **A reviewer will call it engineering, not research.** Gluing known parts together, however well, is not a scientific finding.
3. **"Nobody has done it" rests on a few searches.** About twenty searches per topic, mostly read from summaries, is not a literature review.

**Fix**

- **Make the system the instrument, not the claim.** The contribution should be answers to measurable questions that the system makes possible:
  - **Q1:** How many bits of information per selection does screen context save in real computer use?
  - **Q2:** Are errors from the context model uncorrelated with errors from the body signals? If yes, that is the mathematical reason the combined design beats sensor-only designs.
  - **Q3:** Is the brain's error signal easier to detect when the system shows a short, designed preview before acting?
- **Do a structured literature review before building.** Search IEEE Xplore, the ACM Digital Library, PubMed and arXiv with fixed search terms, and keep a table of every close prior work and how it differs.
- **Pre-register the questions and analysis** (publish them with a timestamp before collecting data, on a site such as OSF), so the findings can't be accused of being chosen after the fact.

**Plan change:** the project is now three research questions, with the system as the tool for answering them.

---

## Round 3. How will we know it is better?

**Critic**

1. **One person proves nothing.** Testing on yourself can't support a general claim.
2. **Accuracy is the wrong headline.** 95% accuracy that takes 10 seconds per click is useless. Speed, errors and effort all matter.
3. **Weak baselines inflate results.** Beating gaze-with-dwell (staring to click) is easy; beating gaze plus a keyboard key is not.
4. **Learning and novelty effects.** People get better with practice and are enthusiastic about new things, which distorts early comparisons.
5. **Data leakage.** Splitting trials randomly lets the model see the same person and session in training and testing, which inflates accuracy. The research found this problem throughout the field.

**Fix**

- **Compare five conditions in the same people:**
  1. mouse (the speed ceiling for able-bodied users)
  2. gaze with dwell
  3. gaze plus key
  4. gaze plus finger muscle without screen context
  5. the full system
- **Use standard metrics:**
  - pointing throughput by the ISO 9241-411 method (bits per second)
  - time to complete realistic tasks (writing an email, filling a form)
  - wrong actions per hour
  - false activations per hour while resting or talking
  - workload (the NASA-TLX questionnaire)
  - usability (the SUS questionnaire)
  - setup time
- **Design against bias:** vary the order of conditions between people, run several sessions so learning settles, and test models only on people and days they were never trained on.
- **Decide the sample size in advance.** The research's planning estimate is 20–30 people over two sessions for a credible claim.

**Plan change:** write the evaluation protocol before writing the system.

---

## Round 4. What if screen understanding misleads us?

**Critic**

1. **The screen's accessibility data is incomplete.** Games, drawing canvases, many custom web apps and some desktop apps expose little or nothing.
2. **A strong guess takes control away from the user.** If context is weighted heavily, the system effectively chooses for you, and people tend to accept automated suggestions even when they are wrong.
3. **History fails when help matters most.** Your past habits predict routine actions well and new tasks badly.
4. **Overconfidence.** Models are often more confident than they are accurate.
5. **Privacy.** Reading the screen means reading private messages, passwords and documents.

**Fix**

- **Two-level screen reading.** Use the accessibility data where it exists. Elsewhere, a small vision model on the device detects buttons and text fields in a screenshot.
- **Calibrate the context model.** Check that when it says 70%, it is right about 70% of the time, and correct it if not (standard calibration methods such as temperature scaling).
- **Cap context's influence.** Context alone can never push a target past a set limit, for example 70%; the body must always supply the deciding evidence *(my reasoning; the cap is a design parameter to tune)*.
- **Detect unusual behaviour.** When your actions stop matching your history, lower the weight of the history-based guess automatically.
- **Show the guess.** Highlight the top candidates so the user sees what the system thinks and can override it.
- **Keep all screen data on the device.** Never read password fields, and store nothing but anonymous element types.

**Plan change:** screen context becomes a calibrated, capped, visible hint, never a decision-maker.

---

## Round 5. Will the signals line up in time?

**Critic**

1. **Webcams are slow and uneven.** A 30-frame-per-second camera has 33 ms frames plus 50–150 ms of variable delay. *(The camera delay range is my estimate, not from the research.)*
2. **The brain's error signal needs precise timing.** It is measured in tens of milliseconds, and wireless EEG boards add timing jitter.
3. **The preview window costs speed.** Waiting 0.4 s before every action makes everything slower.
4. **Unknown total delay.** Screen refresh, operating system and software each add delay that nobody has measured for this setup.

**Fix**

- **One shared clock.** Synchronise every stream with Lab Streaming Layer, a free tool.
- **A light sensor on the screen.** Put a photodiode on a screen corner that flashes with each preview. Time the brain signal from that real on-screen moment, not from a software timestamp.
- **Measure the end-to-end delay budget** of every stream once, and correct for it.
- **Preview only where it matters.** Use the risk tiers: no preview for scrolling, a short one for links, and a full preview and confirmation for send, delete or pay. Most actions then have no added delay.

**Plan change:** add a latency budget, a photodiode timing reference and risk-tiered previews.

---

## Round 6. Will anyone use it every day?

**Critic**

1. **Gel electrodes are unacceptable daily.** They are messy and take 10–20 minutes to set up.
2. **Dry electrodes are noisier,** especially when the person moves.
3. **Eye control is tiring.** In one ALS survey, 23% had low device use because of eye fatigue or eye-movement problems.
4. **Supervising a system is itself work.** Constantly checking previews could be more tiring than just clicking.
5. **Wearing a headset is visible and uncomfortable.**

**Fix**

- **Modular tiers, so each person wears only what helps them:**
  - **Tier A:** webcam plus screen context. Nothing worn.
  - **Tier B:** adds a wristband with a muscle and pressure sensor.
  - **Tier C:** adds a small EEG headband with 3–5 electrodes, only for users for whom it measurably reduces errors.
- **Design for resting eyes.** No dwell-to-click, so you can look anywhere freely. When signs of fatigue appear (more blinking, slower gaze), the system reduces demands: bigger targets and more suggestions.
- **Count comfort as a result.** Report setup time, comfort ratings and daily usage hours alongside accuracy.

**Plan change:** EEG becomes optional (Tier C), and everyday usability is a measured outcome.

---

## Round 7. Who exactly is this for?

**Critic**

1. **"Everyone" means no one.** Able-bodied users will never beat a mouse.
2. **Disabled users come too late in the plan.** Testing them last risks building the wrong thing.
3. **Strong existing products.** Commercial eye-gaze communication devices are mature, though expensive.
4. **Conditions differ hugely.** Spinal cord injury is stable; ALS gets worse over months; cerebral palsy involves involuntary movement.

**Fix**

- **Pick one primary group: people with high spinal cord injury (neck level, C4–C6).**
  - Their eye control is intact.
  - The research found evidence that many still produce usable muscle signals in the hand.
  - Their condition is stable, so it can be tested repeatedly.
  - Many are young and need a computer for study and work.
  - People in early-to-middle ALS are a secondary group.
- **Co-design from month one.** Interview users, therapists and caregivers before building, through a spinal-injury or rehabilitation centre, and keep them involved at every stage.
- **Fit into existing tools.** Output standard switch and pointer events, so the system works with existing accessibility software and doesn't replace it.
- **Make low cost a design requirement:** a full setup under about US$300–600, using the price ranges from the research.

**Plan change:** the primary user is people with high spinal cord injury, with co-design from the start.

---

## Round 8. Can self-learning go wrong?

**Critic**

1. **Implicit labels are noisy.** An undo doesn't always mean an error: people go back on purpose, change their minds or explore.
2. **Feedback loops.** If the system learns from its own mistakes as if they were correct, it reinforces them.
3. **Silent decline.** The adapting model could slowly get worse without anyone noticing.
4. **Forgetting.** Adapting to today can erase what it learned last month.

**Fix**

- **Learn only from confident labels,** such as an explicit correction within 2 seconds. Weight every other implicit label by how reliable it is.
- **Shadow testing.** Keep a frozen reference model. Test the adapted model on recent data and switch to it only if it is measurably better.
- **Rollback and limits.** Allow one-click return to an earlier model, cap how fast adaptation can change things, and keep a fixed set of past examples in training to prevent forgetting.
- **Log quality every day:** wrong actions per hour and false activations per hour, so any decline is visible.

**Plan change:** self-learning becomes guarded adaptation with shadow tests and rollback.

---

## Round 9. Safety, privacy, ethics and law

**Critic**

1. **Brain, face and voice data are highly sensitive,** and the participants are a vulnerable group.
2. **An always-on camera and microphone** record far more than the task needs.
3. **An AI agent can do serious damage** by sending, deleting or paying wrongly.
4. **Electrical risk:** electrodes on the body connected to mains-powered equipment.
5. **Regulation:** in India, EEG devices are classed as Class B or C medical devices (sources conflict). Medical or therapeutic claims trigger device regulation, and personal data falls under India's Digital Personal Data Protection Act 2023.

**Fix**

- **Process on the device.** Store only extracted features, never raw audio, video or full EEG, except for consented research recordings.
- **No automatic irreversible actions.** Send, delete and pay always need explicit confirmation, and the AI agent may only perform actions on an approved list.
- **Electrical safety:** battery power only while worn, never charging while attached, wireless links, current-limiting resistors, and both muscle electrodes on one arm.
- **No medical claims.** Describe it as a research prototype and an accessibility tool.
- **Ethics approval through an institution,** consent forms in accessible formats, the right to withdraw, and collecting only the data the study needs.

**Plan change:** these rules are built into the design from the start, not added at the end.

---

## Round 10. Can a solo beginner actually finish it?

**Critic**

1. **The scope is huge.** It spans computer vision, EEG, muscle signals, human–computer interaction, machine learning, hardware, and clinical work. That is normally a whole lab.
2. **No supervisor, lab, funding or ethics committee yet.**
3. **The final payoff is years away.** Without results along the way, motivation and credibility fade.

**Fix**

- **Split the project into three studies, each publishable on its own:**
  - **Study 1 (software only, about months 0–4, free):** How much does screen context reduce the information needed per selection?
    - Log ordinary computer use (your own first, then consenting volunteers).
    - Measure how predictable the next click is, given the gaze region and the screen contents.
    - Test webcam gaze plus context selection.
    - This answers Q1.
  - **Study 2 (about months 4–9, roughly US$100–200):** gaze plus a finger muscle and pressure click with the context hint.
    - Measure false activations per hour and pointing throughput.
    - Measure whether context errors and body errors are correlated.
    - This answers Q2.
  - **Study 3 (about months 9–18, roughly US$300–500, needs ethics approval and a clinical partner):**
    - Test the brain's error signal in the preview window.
    - Test the full system with people who have spinal cord injury.
    - This answers Q3.
- **Go/no-go gates, decided in advance:**
  - If Study 1 shows context saves less than about 1 bit per selection, de-emphasise context.
  - If the brain's error signal on a cheap board falls below about 70% in the preview window, keep EEG out of the product and publish the negative result, which is still useful.
- **Find a supervisor early.** Approach university labs working on human–computer interaction, brain–computer interfaces or rehabilitation engineering. This brings ethics approval, equipment and credibility.
- **Learning path:**
  - Python
  - MediaPipe for face and gaze landmarks
  - scikit-learn
  - MNE-Python and MOABB for EEG
  - Lab Streaming Layer
  - basic statistics
- **Open-source the code and data,** which builds credibility and invites collaborators.

**Plan change:** three staged studies with gates, a supervisor search and a learning path.

---

# The complete refined idea

## One-line summary

A low-cost, modular computer interface for people with high spinal cord injury, in which:
- **the screen** predicts what you probably want;
- **your eyes** narrow it down;
- **your finger's muscle signal** confirms it;
- **your brain and face** catch mistakes before they happen.

## The scientific claim it tests

Combining body signals is limited because their noise is shared: tiredness, movement and distraction affect them all at once. Screen context fails for different reasons, so it should add evidence that is largely independent of the body's. If that holds, a cheap system can reach reliability that sensor-only systems can't. This is the hypothesis, *(my reasoning)*, to be tested.

## Three research questions

1. **Q1:** How many bits per selection does screen context save in real computer use?
2. **Q2:** How correlated are the errors of the context model, gaze, muscle and brain signals, and does low correlation explain the gain from combining them?
3. **Q3:** Is the brain's error signal more detectable in a designed, light-sensor-timed preview window, and does a soft veto reduce serious errors without slowing ordinary use?

## How the system works

| Layer | Sources | Job | Safeguards |
|---|---|---|---|
| Context | Accessibility data, an on-device vision model, usage history, optional voice | Proposes likely targets | Calibrated, capped at a set influence, always visible |
| Intent | Webcam gaze, gaze steadiness and blink pause, wrist muscle and pressure sensor | Picks among the candidates | Silent recalibration from clicks, snapping to elements |
| Check | Brain error signal (Tier C), frown seen by camera, voice "no", pupil if an infrared camera is used | Catches mistakes in the preview window | Soft veto (pause and ask), never an automatic irreversible action |
| Decide | Probability model with risk-matched thresholds | Acts when confidence beats the cost of a mistake | Previews only for risky actions |
| Learn | Explicit corrections, weighted implicit labels | Adapts to the user | Shadow testing, rollback, daily quality log |

## Tiers

| Tier | What is worn | For whom | Estimated cost (US$) |
|---|---|---|---|
| A | Nothing (webcam and software) | Everyone; the starting point | Free |
| B | Wristband with muscle and pressure sensors | Users with some hand muscle activity | About 30–150 |
| C | Small EEG headband with 3–5 electrodes | Users for whom it measurably reduces errors | About 250–500 on a proven board |

Costs come from the research reports' undated "last seen" prices. A custom PCB (about US$100–160 in parts, an estimate) comes only after Study 3 proves which signals earn their place.

## How success is measured

- pointing throughput (ISO 9241-411)
- realistic task time
- wrong actions per hour
- false activations per hour
- workload (NASA-TLX)
- usability (SUS)
- setup time
- daily usage hours

Each is compared against mouse, dwell, gaze plus key, and gaze plus muscle without context, in the same people, tested only on people and days the models never saw, with a pre-registered analysis.

## Timeline

| Months | Step | Gate |
|---|---|---|
| 0–1 | Literature review, supervisor search, interviews with users and therapists | Confirm Q1–Q3 are open |
| 0–4 | Study 1: context and webcam gaze | Context saves at least about 1 bit, or de-emphasise it |
| 4–9 | Study 2: muscle and pressure click, error correlation | False activations low enough for the error budget |
| 9–18 | Study 3: brain error signal and the full system with spinal-injury users | At least about 70% error detection on a cheap board, or keep EEG out of the product |
| 18+ | Custom PCB, open dataset, wider trials | Only if Tier B or C proves its value |

## What it will not claim

- It will not claim to read thoughts.
- It will not claim to beat a mouse for able-bodied users.
- It will not make any medical claim.
- It will not claim any finding before the pre-registered tests are run.
