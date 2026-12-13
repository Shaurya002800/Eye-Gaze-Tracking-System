"""Prepare versioned offline assets. Downloads are public and hash-checked."""
import argparse
import hashlib
import shutil
import tempfile
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
MODEL = ("https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
         "64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff",
         "public/models/face_landmarker.task")
EEG = ("https://physionet.org/files/eegmmidb/1.0.0/S001/S001R06.edf",
       "5369364f2c4e81ca141679d6dd2ba6ece61c7eb53d7fae31241b308876e1b6b3",
       "data/public/S001R06.edf")


def fetch(asset):
    url, expected, relative = asset
    dest = ROOT / relative
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and hashlib.sha256(dest.read_bytes()).hexdigest() == expected:
        print("Verified", relative)
        return
    with tempfile.NamedTemporaryFile(dir=dest.parent, delete=False) as f:
        temp = Path(f.name)
    try:
        with urlopen(url, timeout=45) as response, temp.open("wb") as out:
            shutil.copyfileobj(response, out)
        if hashlib.sha256(temp.read_bytes()).hexdigest() != expected:
            raise ValueError(f"Checksum mismatch for {relative}")
        temp.replace(dest)
        print("Prepared", relative)
    finally:
        temp.unlink(missing_ok=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--eeg", action="store_true", help="Also obtain the verified public practice recording")
    opts = parser.parse_args()
    wasm = ROOT / "node_modules/@mediapipe/tasks-vision/wasm"
    if not wasm.is_dir():
        parser.exit(1, "Install npm dependencies first.\n")
    shutil.copytree(wasm, ROOT / "public/vendor/mediapipe", dirs_exist_ok=True)
    fetch(MODEL)
    if opts.eeg:
        fetch(EEG)
