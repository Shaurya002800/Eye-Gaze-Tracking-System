// Inputs produced by the practice UI. A real sensor adapter must qualify separately.
export class Reader {
  generation = 0;
  page = 0;
  total = 0;
  mode = "closed";
  seen = new Set();
  history = [];

  open(total) {
    if (!Number.isSafeInteger(total) || total < 1) throw new RangeError("Invalid page count");
    this.generation++;
    this.total = total;
    this.page = 1;
    this.history = [];
    this.mode = "waiting";
    this.seen.clear();
  }
  release() {
    if (this.mode === "waiting") this.mode = "armed";
  }
  pause() {
    this.generation++;
    this.seen.clear();
    this.mode = this.total ? "paused" : "closed";
  }
  resume() {
    if (this.mode === "paused") this.mode = "waiting";
  }
  advance(generation, eventId) {
    if (generation !== this.generation) return "stale";
    if (this.mode !== "armed") return "inhibited";
    if (!eventId || this.seen.has(eventId)) return "duplicate";
    this.seen.add(eventId);
    if (this.page === this.total) return "end";
    this.history.push(this.page);
    this.page++;
    this.mode = "latched";
    return "advanced";
  }
  neutral(generation) {
    if (this.generation === generation && this.mode === "latched") this.mode = "armed";
  }
  back() {
    const prior = this.history.pop();
    if (prior !== undefined) this.page = prior;
    this.pause();
  }
}
