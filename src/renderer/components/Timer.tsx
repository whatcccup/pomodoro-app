import { useState, useEffect, useRef } from 'react'

type TimerMode = 'focus' | 'break'

const DURATIONS = {
  focus: 25 * 60,
  break: 5 * 60
} as const

export default function Timer(): JSX.Element {
  const [mode, setMode] = useState<TimerMode>('focus')
  const [timeLeft, setTimeLeft] = useState(DURATIONS.focus)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    }

    if (timeLeft === 0 && isRunning) {
      setIsRunning(false)
      setMode((m) => (m === 'focus' ? 'break' : 'focus'))
      setTimeLeft(mode === 'focus' ? DURATIONS.break : DURATIONS.focus)
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning, timeLeft, mode])

  const handleReset = (): void => {
    setIsRunning(false)
    setTimeLeft(DURATIONS[mode])
  }

  const handleModeSwitch = (newMode: TimerMode): void => {
    setIsRunning(false)
    setMode(newMode)
    setTimeLeft(DURATIONS[newMode])
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = ((DURATIONS[mode] - timeLeft) / DURATIONS[mode]) * 100

  return (
    <div className="timer-container">
      <div className="mode-switch">
        <button
          className={`mode-btn ${mode === 'focus' ? 'active' : ''}`}
          onClick={() => handleModeSwitch('focus')}
        >
          专注
        </button>
        <button
          className={`mode-btn ${mode === 'break' ? 'active' : ''}`}
          onClick={() => handleModeSwitch('break')}
        >
          休息
        </button>
      </div>

      <div className="timer-display">
        <svg className="progress-ring" viewBox="0 0 200 200">
          <circle className="progress-ring-bg" cx="100" cy="100" r="90" strokeWidth="8" fill="none" />
          <circle
            className="progress-ring-fill"
            cx="100"
            cy="100"
            r="90"
            strokeWidth="8"
            fill="none"
            strokeDasharray={565.48}
            strokeDashoffset={565.48 * (1 - progress / 100)}
            transform="rotate(-90 100 100)"
          />
        </svg>
        <div className="time-text">{formatTime(timeLeft)}</div>
        <div className="status-text">{mode === 'focus' ? '专注中' : '休息中'}</div>
      </div>

      <div className="controls">
        <button className={`control-btn ${isRunning ? 'pause' : 'start'}`} onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? '暂停' : '开始'}
        </button>
        <button className="control-btn reset" onClick={handleReset}>
          重置
        </button>
      </div>
    </div>
  )
}
