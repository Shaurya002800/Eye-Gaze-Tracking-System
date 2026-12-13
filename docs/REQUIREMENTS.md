# What to arrange for the three-input reader

**First request to make:** ask a university BCI, biomedical instrumentation or rehabilitation engineering lab for a loan session with a central-scalp EEG cap, synchronized biopotential recording channels and an experienced operator. Ask for a sample export before buying equipment. The computer-vision baseline and software tests can proceed independently on an existing laptop.

## Equipment list

| Priority | Item and quantity | Minimum useful capability | Acceptance before purchase or loan |
|---|---|---|---|
| Use now | 1 laptop, display and integrated or USB webcam | Current desktop browser, camera permission, stable frame delivery; 720p/30 fps and 8 GB RAM are prototype targets. No dedicated GPU assumed. | Calibrate and score independent dots on the display, check center and corners, change posture, test normal eyewear and lighting. |
| Use now | 1 ordinary keyboard or user's existing accessible switch | Deliberate activation and release; separate usable pause/stop route. | Open a file, pause, go back and resume without developer help. |
| Compare during testing | 1 low-force switch and compatible switch-to-USB/key interface if needed | Comfortable for the intended user, reliable activation, usable with their normal support. | Compare comfort, missed selections and recovery with the proposed EMG switch. Borrow first. |
| Borrow for EMG | 1 purpose-built human-use surface EMG channel for the forearm | Documented raw or envelope output, units or scale, sample timing and local export/streaming. Prefer raw for research. | Separate intentional contraction from rest, held contraction, talking, repositioning and sensor refit. Inspect sample export before purchase. |
| Borrow for EEG | 1 human-use EEG amplifier and fitted cap, with reference/ground as specified by its manufacturer | Raw, timestamped central-scalp channels including Cz with neighboring FCz, CPz, C3, C4 where supported. A configurable lab montage with additional neighbors is preferable. About 250 Hz is a pilot target. | Confirm actual electrode geometry, reference, accessible raw data, packet counters/timestamps, signal-quality checks, SDK/export rights, and synchronization. A proprietary attention score cannot implement the proposed decoder. |
| Borrow for mechanism checks | At least 1 suitable leg EMG channel, preferably bilateral when testing both feet; eye monitoring with lab-supported EOG channels; forearm EMG simultaneously | Record actual toe/leg activity, blinks and gaze shifts alongside EEG. The operator selects the montage and checks whether additional facial-muscle monitoring is needed. | Verify all channels **concurrently**, with labels, units, sample rates and dropped-sample detection. A single multichannel system can satisfy several rows if approved for the configuration. |
| Borrow for timing | Shared marker input or supported synchronization accessory; optional photodiode for actual screen onset | Event visible in app and acquisition logs; native hardware trigger if available. | Measure delay and jitter; identify clock domain and distinguish data receipt from physical event time. |
| Arrange with lab | Correct cap size(s), compatible electrodes, cables, consumables, spare contacts, cleaning supplies, approved isolation/power configuration | Manufacturer- and lab-supported recording setup and safe simultaneous operation. | Have a trained operator demonstrate fitting, stop, disconnect, cleanup and repeat fitting. |
| Field pilot | Accessible seating/mount if needed, repeatable monitor position, comfortable lighting, independent pause control | Setup that matches the user's ordinary environment. | Check voluntary reuse, setup help, skin comfort, ease of removal and recovery after a failure. |

No custom PCB, separate desktop GPU, multi-camera rig, cloud service or commercial dataset is required for the first build. Decide on miniaturization or a dedicated eye tracker only if an observed failure justifies it. The cost of a research cap and amplifier can dominate the budget: obtain a loan or written quotation against the capability list. Include currency, taxes, accessories, replacement contacts, software/SDK fees, shipping and operator support. Equipment access is unconfirmed.

## Software and roles

- Reader: Node/npm, TypeScript, Vite, PDF.js, MediaPipe Tasks Vision, locally cached WASM and model weights. The npm lockfile fixes exact dependencies. [Face Landmarker documentation](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker/web_js)
- Research: Python 3.12 with uv, MNE, NumPy, SciPy, scikit-learn, EDF support and optional pylsl. Hardware acquisition additionally needs the vendor's supported driver/software, device configuration and export/LSL bridge. Record firmware, montage and SDK licensing with the session.
- Data: use the supplied PhysioNet sample for format and signal checks; collect local calibration and genuine reading/no-command examples before claiming usability. [Data and collection requirements](DATA.md)
- People: developer for reader/replay, faculty supervisor for study design, BCI lab operator for safe fitting and timing, and an assistive-technology practitioner and intended users for task and stop-route design. Arrange the institution's applicable review, accessible consent, participant support and restricted storage before recording.
- Storage: reserve local space for packages, raw recordings, copies and exports. Example: 16 channels × 250 samples/s × 4 bytes × 3,600 s ≈ 58 MB/hour before headers, auxiliary streams and backup. Estimate each additional stream separately; video is much larger. Routine development needs no stored webcam video.

## Message you can send the lab

“We are developing an assistive document reader that uses webcam gaze to select a file, a small forearm contraction to open it, and voluntary motor imagery as an experimental page-turn command. Could we arrange supervised access to a human-use EEG cap with central scalp coverage, simultaneous forearm/leg EMG and eye monitoring, plus a shared event-marker method? We would like an anonymized example export or a demo recording first, along with channel labels, units, timestamps, sampling rates, available drivers, fitting support, consumable costs and the process for participant approval. Our first session would check signal quality, refitting and timing in a local reader.”

## Spending decision

Borrow, verify a sample export, conduct a supervised feasibility session, then compare against the person's existing switch. Buy a wearable only when signal reliability after refitting, user preference, total setup burden and ongoing support justify it.
