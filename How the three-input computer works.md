# Using a computer with your eyes, a tiny finger movement and brain signals

For the current real-world product design, hardware requirements and criteria for demonstrating a benefit from all three inputs, use the [three-input accessibility design](Three-input%20accessibility%20design.md).

## What is feasible

Your intended experience is to sit at your computer, look at what you want, and operate it with very little physical effort. A credible first demonstration is opening the intended file among its neighbors, scrolling it, and going back, using an ordinary webcam and one small repeatable finger contraction. The research extension is giving scalp brain signals a meaningful job in that interaction. A personal working prototype, a reliable daily-use device for you, and an access tool that works for other people are three successive claims. Each needs its own demonstration.

| Part | Feasibility judgment | What would settle it for you |
|---|---|---|
| Look toward a large button | Good starting point with a calibrated laptop webcam. Adjacent small controls are harder. | Look at fresh locations including screen edges, then repeat after sitting differently. Measure which target spacing works. |
| Click with one slight finger contraction | Plausible if a comfortable movement produces a distinguishable muscle signal. Sensor fit and your resting movements matter. | Trigger the same gesture while your hand rests naturally. Then read, talk and reposition without intending a click. Measure both misses and false triggers. |
| Use gaze and muscle together | Demonstrated in earlier research, including gaze with a facial muscle switch. Wrist muscle sensing also has independent evidence. Your finger gesture, equipment and software still need a joint test. | Complete a file-opening task, including deliberate reading without clicks, and compare with the same gaze tracker plus a physical switch. |
| Detect when you notice a wrong preview from EEG | Research-feasible, with uncertain individual benefit. The software has to recognize a weak, event-linked response on a single choice. | Test whether EEG catches additional wrong previews on a fresh recording and whether its interruptions are worth it. |
| Deliberately issue a command using EEG | Feasible as a constrained experiment with a predefined choice and a trained detector. Reliability in unrestricted desktop use is an open question. | Ask for one known command in a dedicated command mode and measure unwanted commands when you deliberately do nothing. |
| Control ordinary desktop applications | Feasible for supported controls exposed by the operating system. A canvas, game or custom widget can have no discoverable button underneath the gaze point. | Open and operate a real app through the accessibility interface. Record which actions and screen configurations work. |

Evidence behind these judgments includes a webcam validation study, a small gaze-plus-muscle study, wrist-based muscle input research, and experimental gaze keyboards using EEG. They tested different participants, hardware and tasks. None of these sources establishes that the exact proposed setup works on your laptop. [Webcam comparison](https://pubmed.ncbi.nlm.nih.gov/39654819/) · [Gaze plus muscle switch](https://researcher.itu.dk/p/en/research-outputs/gaze-beats-mouse-hands-free-selection-by-combining-gaze-and-emg) · [Wrist muscle input](https://www.nature.com/articles/s41586-025-09255-w) · [EEG error-aware keyboard](https://www.nature.com/articles/s41598-018-31425-2)

## Follow one selection from your body to the computer

Suppose you want to open **Lecture Notes**. Beside it sits **Lab Notes**. Your eyes scan both names as you read. The webcam estimates where you are looking. The computer draws an outline around its best guess. You can freely read both names without opening either one.

When the outline reaches Lecture Notes, you gently tense a finger. A sensor on your forearm detects the electrical activity that accompanies the movement. The software takes one snapshot of the highlighted choice and its identity. If it cannot separate the two files, it presents both as larger, separated choices. You look again and use a fresh contraction. If the window has moved, the old choice expires.

In the experimental brain-assisted mode, the computer then shows the proposed action. Suppose the preview says **Open Lab Notes**. You recognize the mismatch. The EEG system examines the scalp signal aligned to the appearance of that preview. If it detects a possible error, the action pauses and you can choose again. EEG gives the computer a reason to ask. Your normal cancel input remains available even when EEG misses the mistake. Important actions such as sending a message always require a separate, deliberate confirmation.

There is also a different experience you might mean by using your brain: *I want to command the computer intentionally.* For that version, you can look at a document, use a finger contraction to bring up a command panel, and use a trained EEG response to choose a predefined action such as entering scroll mode. An independent pause control stays available. The two versions need different experiments because noticing a mistake and deliberately giving an order are different mental events.

## How to build it, in dependency order

### 1. Give the computer a task with a known correct answer

Build a local practice screen with a list of fictional files, a viewer, large Back and Scroll controls, and an on-screen status indicator. Give each control a stable identifier. The app privately records the requested file, the first selection, whether it was wrong, and whether the user recovered. Keep the requested answer out of the selection algorithm. Otherwise the experiment can appear successful by guessing from the instruction.

Use a normal key to exercise select, cancel, pause and resume. Also practice a failure: highlight a file, move the list and press select. The app should cancel the pending choice. This gives you a way to diagnose every later problem by asking one question at a time: Which file was highlighted? Did the software receive a click? Which file actually opened?

### 2. Teach the camera what looking at a point means

A webcam returns pictures of your face. A face landmark detector locates features such as the corners of the eyes, eyelids and irises. Express each iris position relative to its own eye so a small shift of the face changes the features less. Include head direction, face position and apparent size because leaning or turning changes how the camera sees your eyes. Google’s Face Landmarker supplies facial landmarks and optional face transforms. Mapping those observations onto your particular display is the computer vision work you implement. [Face Landmarker](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker)

During calibration, look at dots shown at known positions across the display. Pair the observations with each dot’s coordinates. Fit a small regression model, a function that turns the measurements into horizontal and vertical screen positions. Test on new dots between the calibration points. Display the raw predicted location while debugging so that snapping to a button cannot hide a poor estimate.

Record how far guesses miss, which direction they miss in, and how often tracking drops out. Look sideways with your head still, then keep looking at one dot while turning your head. A system that passes only the first test may work at a desk until you change posture. If it reliably distinguishes only broad regions, that is still a usable result: make the selectable regions larger, or use a second enlarged view. Check screen corners separately.

### 3. Turn a noisy point into a visible choice

Suppose validation shows that your gaze often lands a little left of its intended point. A single predicted pixel would give a false impression of precision. Use the observed errors to estimate a region around the gaze point. Start with a simple baseline that highlights the nearest button. Then test whether considering the button's entire rectangle and the uncertainty region improves selections. If the region overlaps two controls of similar likelihood, draw enlarged choices with a way to cancel. During ordinary reading, highlighting is the only effect.

Screen context is an optional aid. For example, only some controls are currently visible or enabled. Later the software can give a modest preference to common actions. Include trials where you intentionally choose the uncommon neighbor, and compare identical gaze estimates with and without that preference. This is where an interesting research result can emerge: discover the conditions in which assistance helps without taking control away from the person. Prior work already demonstrates probabilistic gaze selection and progressive refinement. [BayesGaze](https://graphicsinterface.org/proceedings/gi2021/gi2021-35/) · [EyePoint](https://hci.stanford.edu/research/GUIDe/publications/CHI%202007%20%28paper%29%20-%20EyePoint%20Practical%20Pointing%20and%20Selection%20Using%20Gaze%20and%20Keyboard.pdf)

### 4. Replace the test key with a comfortable finger gesture

Surface electromyography, abbreviated **EMG**, measures small electrical changes in muscles through sensors on the skin. Use a purpose-built human-use acquisition unit and its supported placement and connection instructions. Borrowing one through a lab lets you test your actual gesture before choosing a wearable. The useful specification is access to a usable muscle signal or switch event you can record alongside your app. A physical low-force switch gives you a comparison and an accessible fallback.

Start with one comfortable gesture in one hand position. Record relaxed muscle activity, deliberate contractions, release, and distracting movements such as lifting the arm or adjusting your posture. Plot the strength of the signal. For raw EMG, use the device's documented filtering and compute a smoothed measure of signal strength. A simple detector fires when that measure crosses a personal threshold. It becomes ready for another click only after the muscle relaxes below a lower threshold. One contraction should create one event even if you keep the finger tense.

Map that event to exactly the same select function as the test key. Test after taking the sensor off and putting it back on. If idle movements cause clicks, inspect the raw signal and fit before adding model complexity. If intentional and resting signals still overlap, try another comfortable gesture or a low-force switch. The fallback preserves independent use and isolates which part needs research. Large wrist-EMG research systems demonstrate what the modality can do with substantial hardware and training data. A simple personal binary switch is the appropriate first test. [Wrist EMG study](https://www.nature.com/articles/s41586-025-09255-w)

### 5. Give EEG one clearly defined job

Electroencephalography, abbreviated **EEG**, records small voltage differences at the scalp. The software can learn whether a particular measured pattern resembles examples from a defined task. A target name such as “Lecture Notes” comes from the screen. The EEG channel supplies a limited signal such as “possible mismatch” or a choice made in an explicitly activated command mode.

**Route A — detect a possible mistake.** Start in the practice app. Show a mix of correct and deliberately incorrect previews. Mark the actual moment each preview appears and record EEG around it. Collect a separate explicit answer from you about whether you noticed a mismatch. Keep movement for that answer outside the EEG segment being scored. Balance which file and screen location appear in each condition so a decoder cannot succeed simply by detecting leftward versus rightward gaze. Use a small regularized classifier, a method that learns a simple boundary from labeled examples. Train on one recording and test with the equipment refitted on another occasion. A gaze-keyboard study provides precedent, including a simulation of online use. [Error-aware gaze keyboard](https://www.nature.com/articles/s41598-018-31425-2)

First let the classifier make predictions silently and count what it would have done. Compare a preview with manual correction, a preview with eye/movement information, and the identical preview with EEG added. Then enable the extra request for confirmation in the practice app. The practical questions are how many real mistakes it catches, how many correct selections it interrupts, and whether you actually prefer using it. An error-rich training experiment can make a detector look more useful than it will be during normal operation.

**Route B — deliberately give a brain command.** If intentional neural input is essential to your vision, test it as a separate branch. Begin with a lab-supported protocol for a single command and an idle state. One option is to imagine a trained movement while your hand is physically relaxed. Another is to attend to a specially marked visual choice that evokes a measurable brain response. The latter uses both visual attention and EEG and requires a compatible display protocol. For that option, use a supervised, established visual-stimulation setup with the lab's participant suitability procedures. Gaze-driven pointing with both kinds of EEG selection has been investigated. [Gaze and imagined-movement selection](https://www.yorku.ca/mack/etra2020.pdf) · [Visually evoked selection study](https://www.yorku.ca/mack/etra2022.html)

For a convincing three-input demonstration, the eyes identify a document and the finger explicitly arms a command. Then release the finger, fix your eyes on the same neutral point, and test whether imagined movement can request scroll mode while deliberate rest leaves the document alone. Monitor EMG during the imagination task. Compare with eye and muscle data alone. If the detector succeeds only when you contract a muscle or glance to the side, the evidence supports a useful gesture, but attribution to brain activity is unresolved. A decoder that distinguishes two instructed tasks can still fire when you are daydreaming, so include uncued idle use before enabling desktop commands. Start with a reversible action and keep stopping available through another input.

**Equipment requirement.** Both routes need a human-use EEG system suited to the selected protocol, supported electrode positions, access to timestamped signals and an event synchronization method. Verify those capabilities with a qualified lab before purchasing. A consumer headset offering only a proprietary “focus” score is a poor match for either experiment. Develop the analysis on public recordings first, then validate it on your own device and task.

### 6. Connect the inputs without letting them interfere

Use one local program to coordinate events. The webcam reports a possible target and tracking quality. The muscle sensor reports a fresh activation and release. The EEG module reports its result together with the exact preview or command trial it belongs to. Give each event a timestamp and every pending action its own ID. A late EEG result for one file must never affect the next file. If devices use separate clocks, measure their alignment. For preview EEG, verify actual display onset with a light sensor during lab testing.

The program moves through understandable states: **paused → pointing → selected → preview or clarification → executed or cancelled**. After a command it requires fresh input. The program locks the selected target when the finger fires so looking at the preview cannot move the target. If the camera freezes or you remove the sensor, automation pauses or switches explicitly to a mode you choose. The latest stale picture can otherwise look like perfect fixation.

### 7. Connect the working prototype to your real computer

Use the Mac as the first platform. Keep the practice app as a repeatable test. A small native helper requests macOS Accessibility permission, reads which app and controls are in front, and draws a visible highlight. The helper translates a confirmed decision into an action the selected control supports. Before executing, check that the same app, window and control are still active. macOS can return no accessibility object at a point, which gives you a specific failure to handle. [Apple accessibility permission](https://support.apple.com/guide/mac-help/mh43185/mac) · [Apple accessibility element lookup](https://developer.apple.com/documentation/applicationservices/1462077-axuielementcopyelementatposition)

Start in one ordinary supported application with a harmless document. Build a usable set of actions in this order: open a control, go back, scroll, and enter text through an on-screen keyboard. Scrolling can use large up/down controls with one step per activation. Typing can reuse the same selection and confirmation for each key. Later try drag-and-drop as two deliberate actions, pick up and place, with a visible cancel. For graphical surfaces without named controls, offer an enlarged region for explicit pointing or mark that surface unsupported until tested. Verify browser zoom, display scaling, a moved window and a changed foreground app. Keep sensor processing local and leave raw camera and desktop recording off by default.

## Failures you should expect to see in testing

| What you notice | Likely explanation | How to find the cause |
|---|---|---|
| “It keeps choosing the item next to the one I want.” | Calibration drift, crowded controls, or a preference for a common action. | Show the raw gaze point, then turn snapping and context on separately. Compare after repositioning. |
| “It opens things while I am just reading.” | A false muscle trigger, accidental dwell, or a trigger reused after a screen change. | Read an entire page in an idle trial. Log the trigger source and verify a release before the next action. |
| “My finger barely moves, but using it is tiring.” | The gesture or threshold demands more effort than it seems. | Compare several comfortable contractions and the regular low-force switch on the same task. Ask which you would choose to use again. |
| “The EEG looks excellent on yesterday's recording and fails today.” | Sensor refit, eye movement, facial tension, display timing, or leakage between training and test examples. | Hold out complete recordings, use actual display timing, and repeat with eye/muscle-only inputs. |
| “Brain checking keeps interrupting correct choices.” | Everyday errors are rare. Even a modest false-alarm rate can overwhelm useful warnings. | Count extra corrected mistakes and unnecessary pauses on ordinary tasks. Compare against a visible preview and manual correction. |
| “The demo works, but the real app selects the wrong thing.” | Screen coordinates, display scaling, missing accessibility metadata, or a window that changed. | Log active window and target IDs at highlight and commit. Recheck them, cancel stale actions, and test each app explicitly. |
| “I can do it, but another person cannot.” | Their movement, posture, vision, tolerable setup or preferred input differs. | Co-design a valued task with them, permit their usual confirmation method and count setup failures and needed assistance. |

## How you know the vision has been achieved

1. **Eye tracking works for you** when independent fixation targets show which parts of the display and what target sizes you can use, including after normal head motion.
2. **Minimal movement works for you** when a comfortable contraction reliably makes exactly one selection and ordinary resting activities rarely activate it.
3. **Combined access works** when you can open the intended real document, scroll it, correct a wrong choice and return, including after changing posture or refitting a sensor.
4. **Brain input works** when adding EEG changes an observable outcome on a new recording. For error checking that means useful additional corrections at an acceptable interruption cost. For deliberate control it means issuing a predefined command while intentional rest stays quiet, with evidence that eye and muscle activity alone cannot explain performance.
5. **It is useful beyond a demonstration** when you can start, pause, recover and resume with tolerable setup and effort, and choose to use it for a real activity. For a broader accessibility claim, demonstrate those outcomes with intended users against their preferred way of operating the computer.

The three-input system is the final research target. The webcam tracker is a complete course deliverable, gaze plus minimal movement is a working access method to pursue in its own right, and the EEG experiments establish exactly what brain input contributes.
