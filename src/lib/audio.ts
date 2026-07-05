// Web Audio API ambient soundscape synthesizer
// Synthesizes a warm, organic, slow-swelling sci-fi ambient drone/pad.

class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: { osc: OscillatorNode; gain: GainNode }[] = [];
  private lfo: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private isInitialized = false;
  private isMuted = false;

  constructor() {
    // Lazy initialization on user gesture
  }

  public init() {
    if (this.isInitialized) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      // Keep it extremely subtle and low-volume
      this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);

      // Low pass filter to create a warm, non-harsh underbelly
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(350, this.ctx.currentTime);
      this.filter.Q.setValueAtTime(1.5, this.ctx.currentTime);

      // Create several detuned frequencies for a rich drone chord (D major / suspension)
      // D2 (73.42), A2 (110.00), D3 (146.83), E3 (164.81), A3 (220.00)
      const baseFreqs = [73.42, 110.00, 146.83, 164.81, 220.00];

      baseFreqs.forEach((freq, index) => {
        if (!this.ctx || !this.masterGain || !this.filter) return;

        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();

        // Use standard triangle/sine waves for a mellow, warm analog synthesizer feel
        osc.type = index % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        // Add subtle detune for chorus/glowing width
        osc.detune.setValueAtTime((Math.random() - 0.5) * 15, this.ctx.currentTime);

        // Slow swelling amplitude modulation for each oscillator so they feel organic
        oscGain.gain.setValueAtTime(0, this.ctx.currentTime);

        osc.connect(oscGain);
        oscGain.connect(this.filter);

        this.oscillators.push({ osc, gain: oscGain });
        osc.start(0);

        // Slowly swell individual voices in and out
        this.animateVoice(oscGain, index);
      });

      // LFO to slowly sweep the filter cutoff frequency to create a breathing/ocean effect
      this.lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      this.lfo.type = 'sine';
      this.lfo.frequency.setValueAtTime(0.08, this.ctx.currentTime); // very slow (12 seconds per cycle)
      lfoGain.gain.setValueAtTime(120, this.ctx.currentTime); // modulate up to +/- 120Hz

      this.lfo.connect(lfoGain);
      if (this.filter && lfoGain) {
        lfoGain.connect(this.filter.frequency);
      }
      this.lfo.start(0);

      // Connect filter to master and master to audio output
      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.isInitialized = true;

      // Resume context if suspended (common browser autoplace block)
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      // Smooth fade-in
      this.masterGain.gain.linearRampToValueAtTime(0.025, this.ctx.currentTime + 3.0);
    } catch (err) {
      console.warn('Web Audio API not supported or blocked:', err);
    }
  }

  private animateVoice(gainNode: GainNode, index: number) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    // Varying slow periods for natural phasing (between 6 and 14 seconds)
    const period = 6 + index * 2 + Math.random() * 2;
    // Low individual volumes to avoid clipping
    const targetVolume = 0.15 + (index % 3) * 0.05;

    gainNode.gain.setValueAtTime(gainNode.gain.value, now);
    gainNode.gain.linearRampToValueAtTime(targetVolume, now + period / 2);
    gainNode.gain.linearRampToValueAtTime(0.03, now + period);

    // Loop animation infinitely
    setTimeout(() => {
      if (this.isInitialized && !this.isMuted) {
        this.animateVoice(gainNode, index);
      }
    }, period * 1000);
  }

  public setMute(mute: boolean) {
    this.isMuted = mute;
    if (!this.isInitialized) {
      if (!mute) this.init();
      return;
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.masterGain && this.ctx) {
      const targetVal = mute ? 0 : 0.025;
      this.masterGain.gain.linearRampToValueAtTime(targetVal, this.ctx.currentTime + 1.5);
    }
  }

  public getMuted() {
    return this.isMuted;
  }

  public getInitialized() {
    return this.isInitialized;
  }
}

export const ambientSoundscape = new AmbientSoundscape();
