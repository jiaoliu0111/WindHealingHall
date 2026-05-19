import { useEffect, useRef, useState } from 'react';

type WindowWithWebkitAudio = Window &
  typeof globalThis & {
    webkitAudioContext?: typeof AudioContext;
  };

type AmbientGraph = {
  context: AudioContext;
  intervalId: number;
  masterGain: GainNode;
};

const pianoPhrase = [
  { beat: 0, frequency: 392, duration: 0.92 },
  { beat: 0.62, frequency: 523.25, duration: 1.1 },
  { beat: 1.32, frequency: 659.25, duration: 1.24 },
  { beat: 2.16, frequency: 587.33, duration: 0.86 },
  { beat: 2.82, frequency: 493.88, duration: 1.3 },
];

const pipaAnswer = [
  { beat: 0.18, frequency: 783.99 },
  { beat: 0.48, frequency: 659.25 },
  { beat: 0.82, frequency: 587.33 },
  { beat: 1.28, frequency: 659.25 },
  { beat: 1.72, frequency: 880 },
];

function scheduleTone(
  context: AudioContext,
  destination: AudioNode,
  frequency: number,
  startTime: number,
  duration: number,
  level: number,
  type: OscillatorType,
) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  oscillator.detune.setValueAtTime(-2 + Math.random() * 4, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(level, startTime + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gain).connect(destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.08);
}

function schedulePianoPhrase(context: AudioContext, destination: AudioNode) {
  const start = context.currentTime + 0.04;

  pianoPhrase.forEach((note) => {
    scheduleTone(
      context,
      destination,
      note.frequency,
      start + note.beat,
      note.duration,
      0.038,
      'triangle',
    );
    scheduleTone(
      context,
      destination,
      note.frequency * 2,
      start + note.beat + 0.014,
      note.duration * 0.72,
      0.012,
      'sine',
    );
  });
}

function schedulePipaAnswer(context: AudioContext, destination: AudioNode) {
  const start = context.currentTime + 2.42;

  pipaAnswer.forEach((note) => {
    scheduleTone(context, destination, note.frequency, start + note.beat, 0.52, 0.034, 'sine');
    scheduleTone(
      context,
      destination,
      note.frequency * 1.5,
      start + note.beat + 0.01,
      0.28,
      0.01,
      'triangle',
    );
  });
}

function schedulePhrase(context: AudioContext, destination: AudioNode) {
  schedulePianoPhrase(context, destination);
  schedulePipaAnswer(context, destination);
}

async function createAmbientGraph() {
  if (typeof window === 'undefined') return null;

  const AudioContextClass =
    window.AudioContext ?? (window as WindowWithWebkitAudio).webkitAudioContext;
  if (!AudioContextClass) return null;

  const context = new AudioContextClass();
  if (context.state === 'suspended') {
    await context.resume();
  }

  const masterGain = context.createGain();
  masterGain.gain.setValueAtTime(0.0001, context.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(0.48, context.currentTime + 0.5);
  masterGain.connect(context.destination);

  const dryGain = context.createGain();
  const delay = context.createDelay(1.2);
  const delayGain = context.createGain();
  const feedbackGain = context.createGain();

  dryGain.gain.value = 0.72;
  delay.delayTime.value = 0.26;
  delayGain.gain.value = 0.2;
  feedbackGain.gain.value = 0.18;

  dryGain.connect(masterGain);
  dryGain.connect(delay);
  delay.connect(delayGain).connect(masterGain);
  delay.connect(feedbackGain).connect(delay);

  schedulePhrase(context, dryGain);
  const intervalId = window.setInterval(() => schedulePhrase(context, dryGain), 5600);

  return {
    context,
    intervalId,
    masterGain,
  };
}

function stopAmbientGraph(graph: AmbientGraph | null) {
  if (!graph) return;

  window.clearInterval(graph.intervalId);
  const stopTime = graph.context.currentTime + 0.15;
  graph.masterGain.gain.cancelScheduledValues(graph.context.currentTime);
  graph.masterGain.gain.setTargetAtTime(0.0001, graph.context.currentTime, 0.08);

  window.setTimeout(() => {
    void graph.context.close();
  }, Math.max(220, (stopTime - graph.context.currentTime) * 1000));
}

export default function AmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const graphRef = useRef<AmbientGraph | null>(null);

  useEffect(() => {
    return () => {
      stopAmbientGraph(graphRef.current);
      graphRef.current = null;
    };
  }, []);

  const togglePlayback = async () => {
    if (isPlaying) {
      stopAmbientGraph(graphRef.current);
      graphRef.current = null;
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);

    try {
      graphRef.current = await createAmbientGraph();
    } catch {
      graphRef.current = null;
    }
  };

  return (
    <div className="ambient-sound" aria-live="polite">
      <button
        type="button"
        className="button button--sound"
        aria-pressed={isPlaying}
        title="原创钢琴与琵琶环境音"
        onClick={() => void togglePlayback()}
      >
        {isPlaying ? '暂停环境音' : '开启环境音'}
      </button>
      {isPlaying ? <span className="ambient-sound__status">环境音播放中</span> : null}
    </div>
  );
}
