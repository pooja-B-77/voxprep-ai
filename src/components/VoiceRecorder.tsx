"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Mic, Square, Send } from "lucide-react";

export function VoiceRecorder({ onRecordingComplete }: { onRecordingComplete: (blob: Blob) => void }) {
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [levels, setLevels] = useState<number[]>(new Array(40).fill(0));
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animRef = useRef<number>(0);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = new AudioContext();
    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    source.connect(analyser);
    analyserRef.current = analyser;

    const recorder = new MediaRecorder(stream);
    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "audio/webm" });
      setAudioBlob(blob);
      stream.getTracks().forEach((t) => t.stop());
    };
    recorder.start();
    mediaRecorderRef.current = recorder;
    setRecording(true);

    const updateLevels = () => {
      if (!analyserRef.current) return;
      const data = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(data);
      setLevels(Array.from(data.slice(0, 40)).map((v) => v / 255));
      animRef.current = requestAnimationFrame(updateLevels);
    };
    updateLevels();
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    cancelAnimationFrame(animRef.current);
    setRecording(false);
    setLevels(new Array(40).fill(0));
  };

  const submit = () => {
    if (audioBlob) {
      onRecordingComplete(audioBlob);
      setAudioBlob(null);
    }
  };

  return (
    <div className="glass p-6 space-y-4">
      {/* Waveform */}
      <div className="flex items-end justify-center gap-[2px] h-20">
        {levels.map((l, i) => (
          <motion.div
            key={i}
            className="w-1.5 rounded-full bg-gradient-to-t from-brand-600 to-brand-400"
            animate={{ height: `${Math.max(4, l * 80)}px` }}
            transition={{ duration: 0.05 }}
          />
        ))}
      </div>

      <div className="flex items-center justify-center gap-4">
        {!recording ? (
          <button onClick={startRecording} className="btn-primary flex items-center gap-2">
            <Mic className="w-5 h-5" /> Start Recording
          </button>
        ) : (
          <button onClick={stopRecording} className="px-6 py-3 bg-red-600 rounded-xl font-semibold text-white hover:bg-red-700 transition-all flex items-center gap-2">
            <Square className="w-5 h-5" /> Stop
          </button>
        )}
        {audioBlob && !recording && (
          <button onClick={submit} className="btn-primary flex items-center gap-2">
            <Send className="w-5 h-5" /> Submit Answer
          </button>
        )}
      </div>
    </div>
  );
}
