"""List available LSL streams or verify a synthetic local marker round trip."""
import argparse
import uuid
from pylsl import StreamInfo, StreamInlet, StreamOutlet, library_version, resolve_streams, resolve_byprop

parser = argparse.ArgumentParser()
parser.add_argument("--self-test", action="store_true", help="Use only an explicitly synthetic local marker stream")
args = parser.parse_args()
print("Native liblsl version:", library_version())
if args.self_test:
    name = "synthetic-reader-" + uuid.uuid4().hex
    info = StreamInfo(name, "Markers", 1, 0, "string", name)
    outlet = StreamOutlet(info)
    streams = resolve_byprop("source_id", name, timeout=4)
    if not streams:
        raise SystemExit("Synthetic LSL stream discovery failed.")
    inlet = StreamInlet(streams[0])
    inlet.open_stream(timeout=4)
    if not outlet.wait_for_consumers(4):
        raise SystemExit("Synthetic LSL consumer did not attach.")
    outlet.push_sample(["practice-pause"])
    sample, stamp = inlet.pull_sample(timeout=4)
    inlet.close_stream()
    if sample != ["practice-pause"] or not stamp:
        raise SystemExit("Synthetic marker round trip failed.")
    print("Synthetic marker received. No sensor was used.")
else:
    streams = resolve_streams(wait_time=2)
    for s in streams:
        print(f"{s.name()} | {s.type()} | {s.channel_count()} channels | {s.nominal_srate():g} Hz")
    if not streams:
        print("No LSL streams discovered. Start the lab device's supported streaming software first.")
