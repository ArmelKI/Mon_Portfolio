const pitches = [130.81, 146.83, 164.81, 196.0];

export function playNote(audio, index) {
  if (audio?.state !== 'running') return;
  const instant = audio.currentTime;
  const oscillator = audio.createOscillator();
  oscillator.frequency.value = pitches[Math.max(0, index)];
  const envelope = audio.createGain();
  envelope.gain.setValueAtTime(.001, instant);
  envelope.gain.exponentialRampToValueAtTime(.075, instant + .045);
  envelope.gain.exponentialRampToValueAtTime(.001, instant + .6);
  oscillator.connect(envelope);
  envelope.connect(audio.destination);
  oscillator.start();
  oscillator.stop(instant + .66);
}
