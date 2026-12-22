// Tiny shared state for the opening sequence: how much of the portrait has
// loaded, and whether the intro curtain has lifted (the hero waits for it).

type Listener = () => void;
const listeners = new Set<Listener>();
let progress = 0;
let done = false;

const emit = () => listeners.forEach((l) => l());

export const introStore = {
    subscribe(l: Listener) {
        listeners.add(l);
        return () => listeners.delete(l);
    },
    getProgress: () => progress,
    isDone: () => done,
    setProgress(p: number) {
        if (p <= progress) return;
        progress = p;
        emit();
    },
    finish() {
        if (done) return;
        done = true;
        emit();
    },
};
