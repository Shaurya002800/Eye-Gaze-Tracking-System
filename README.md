# Eye Gaze Tracking System
A local assistive-reader development project. The full system uses eyes to select a document, a small finger contraction to open it, and a voluntary EEG command to advance a page while the hand rests.

## Start here

Open Terminal in this directory and run:

```sh
npm run dev
```

Open the loopback URL printed in Terminal. Use a current desktop Chrome or Edge browser. The project on this Mac already has the packages, local model and one EEG recording. No account, external API key or live sensor is needed for the practice reader.

1. Open **Lecture notes**. Select **Simulate EEG advance**, then **Back one page**. Back restores the preceding page and pauses the reader. Resume deliberately. Escape stops the camera and pauses the reader.
2. Choose **Add a local PDF** and select the new document button. Try the existing two-page Review 1 PDF from this folder. It is read locally; page text is available for PDFs with a text layer.
3. Choose **Calibrate webcam**, allow camera access, look at each dot and press Space once while holding your gaze steady. Nine targets fit a personal regression, and four different targets measure mean pixel error. Looking inside a document button highlights it; Space acts as the practice switch. Recalibrate after changing posture or screen geometry. Camera access is opt-in and camera frames stay in the browser.
4. Run **npm run check** for the controller and calibration tests plus a TypeScript production build. Open **Session events** to see the practice actions in memory.

The page-advance button injects a synthetic command. Physical EMG, live EEG decoding, and assistive-use accuracy remain future integration and validation work. Gaze currently selects by button bounds; crowded-target enlargement and personal uncertainty estimates are planned. Focus loss pauses the reader, and camera tracking loss clears the current gaze target.

## Reproduce the setup on another machine

Use Node 20.19+ or compatible newer LTS with npm, Python 3.12, and uv for the research environment. From the directory containing this README:

```sh
npm ci
python3 scripts/setup_assets.py --eeg
npm run check
npm run dev
```

The first setup requires internet for packages, the versioned MediaPipe task asset and the optional public EDF recording. Omit `--eeg` for vision-only work. The asset setup checks SHA-256 hashes and can be rerun. Browser inference and PDF rendering use local assets after setup. Launch the server on the printed loopback URL; opening index.html directly does not start the application.

For the signal-analysis environment:

```sh
cd research
uv sync --frozen --python 3.12 --extra lab
uv run --frozen --extra lab python inspect_eeg.py
uv run --frozen --extra lab python probe_streams.py --self-test
```

The last command tests synthetic LSL marker transport. Run it on a trusted lab machine/network where local stream discovery is permitted. To list actual lab streams, run the same command without `--self-test`. On another platform, the pylsl binding may also need a compatible native liblsl installation.

## Where to work

| Location | Purpose |
|---|---|
| [Requirements and procurement](docs/REQUIREMENTS.md) | Equipment, quantities, acquisition checks, people, software, and a ready-to-send lab request. |
| [Data and recording plan](docs/DATA.md) | Downloadable datasets, personal recordings, labels, storage and held-out evaluations. |
| [Signal integration](docs/INTEGRATION.md) | Development sequence, adapter contracts, failure cases and acceptance gates. |
| `app/`, `tests/` | Local reader, PDF rendering, camera calibration and replayable controller checks. |
| `research/`, `scripts/` | Locked Python environment, EDF inspection, LSL probe, asset setup. |
| `data/public/`, `data/private/`, `data/exports/` | Public practice file, restricted lab recordings and deliberate exports. Store no participant identifiers in filenames. These are outside the served app and ignored by Git except documentation. |
| [Frozen product plan](Eye%20Gaze%20Tracking%20System%20-%20Frozen%20Project%20Plan%20v1.0.pdf) | Scientific design, experimental controls and change policy. |
