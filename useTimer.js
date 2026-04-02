import { useState, useEffect } from "react";

const beep = new Audio("/sounds/beep.mp3");

export function useTimer(initialMinutes = 5) {
  const [minutes, setMinutes] = useState(initialMinutes);
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState("work");

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    const totalSeconds = minutes * 60;
    const elapsed = totalSeconds - timeLeft;
    const block = Math.floor(elapsed / 30);

    setPhase(block % 2 === 0 ? "work" : "rest");

    if (running && timeLeft > 0 && elapsed > 0 && elapsed % 30 === 0) {
      beep.currentTime = 0;
      beep.play();
    }
  }, [timeLeft, minutes, running]);

  const startTimer = () => setRunning(true);
  const pauseTimer = () => setRunning(false);

  const resetTimer = () => {
    setRunning(false);
    setTimeLeft(minutes * 60);
    setPhase("work");
  };

  const handleMinutesChange = (e) => {
    const value = Number(e.target.value);
    setMinutes(value);
    setTimeLeft(value * 60);
    setPhase("work");
    setRunning(false);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return {
    minutes,
    timeLeft,
    running,
    phase,
    startTimer,
    pauseTimer,
    resetTimer,
    handleMinutesChange,
    formatTime,
  };
}