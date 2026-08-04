// Web Audio API & Web Speech Synthesis Coaching Engine for APEX

class AudioCoachingService {
  private synth: SpeechSynthesis | null = null;
  private voice: SpeechSynthesisVoice | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.9;
  private lastSpokenTime: number = 0;
  private minIntervalMs: number = 2500; // Prevent spamming audio cues

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.initVoice();
    }
  }

  private initVoice() {
    if (!this.synth) return;

    const loadVoices = () => {
      const voices = this.synth?.getVoices() || [];
      // Prefer authoritative, clear English male/female voice for professional instructor vibe
      const preferred = voices.find(
        (v) => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Daniel') || v.name.includes('Arthur'))
      ) || voices.find((v) => v.lang.startsWith('en')) || voices[0];

      if (preferred) {
        this.voice = preferred;
      }
    };

    loadVoices();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = loadVoices;
    }
  }

  public speak(message: string, priority: boolean = false) {
    if (this.isMuted || !this.synth) return;

    const now = Date.now();
    if (!priority && now - this.lastSpokenTime < this.minIntervalMs) {
      return; // Skip non-priority cue if spoken too recently
    }

    if (priority) {
      this.synth.cancel(); // Interrupt existing non-urgent speech
    }

    const utterance = new SpeechSynthesisUtterance(message);
    if (this.voice) {
      utterance.voice = this.voice;
    }
    utterance.rate = 1.05; // Slightly authoritative, brisk pace
    utterance.pitch = 0.95; // Calm, grounded tone
    utterance.volume = this.volume;

    this.lastSpokenTime = now;
    this.synth.speak(utterance);
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    if (muted && this.synth) {
      this.synth.cancel();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public getMuted() {
    return this.isMuted;
  }
}

export const audioCoach = new AudioCoachingService();
