"""Inspect the public practice EDF and its annotations. No training or live control."""
from pathlib import Path
import mne

path = Path(__file__).resolve().parents[1] / "data/public/S001R06.edf"
if not path.is_file():
    raise SystemExit("Run python3 scripts/setup_assets.py --eeg from the project directory first.")
with mne.io.read_raw_edf(path, preload=False, verbose="ERROR") as raw:
    central = [ch for ch in raw.ch_names if ch.strip(".").lower() in {"cz","fcz","cpz","c3","c4"}]
    print(f"{path.name}: {len(raw.ch_names)} channels, {raw.info['sfreq']:g} Hz, {raw.n_times} samples")
    print("Central channels:", ", ".join(central))
    for label in sorted(set(raw.annotations.description)):
        print(f"{label}: {sum(raw.annotations.description == label)} annotations")
    if len(central) != 5 or "T2" not in raw.annotations.description:
        raise SystemExit("Unexpected channel layout or task annotations.")
    print("For run 06 only: T0 = rest, T1 = imagined both fists, T2 = imagined both feet.")
