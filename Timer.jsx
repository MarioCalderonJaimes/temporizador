import { useTimer } from "../hooks/useTimer";
import "../styles/timer.css";

function Timer() {
  const {
    minutes,
    timeLeft,
    phase,
    startTimer,
    pauseTimer,
    resetTimer,
    handleMinutesChange,
    formatTime,
  } = useTimer(5);

  return (
    <div className="timer-container">
      <div className="timer">
        <h1>{formatTime(timeLeft)}</h1>

        <h2
  className={`phase-text ${phase === "work" ? "phase-work" : "phase-rest"}`}
>
  {phase === "work" ? "🟢 Salta ahora" : "😌 Descansa"}
</h2>

        <div className="input-group">
          <input
            type="number"
            value={minutes}
            onChange={handleMinutesChange}
            min="1"
          />
        </div>

        <div className="buttons">
          <button className="start-btn" onClick={startTimer}>
            Start
          </button>
          <button className="pause-btn" onClick={pauseTimer}>
            Pause
          </button>
          <button className="reset-btn" onClick={resetTimer}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Timer;