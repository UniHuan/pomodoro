import { useState, useEffect, useCallback } from 'react'
import { Clock, Play, Pause, RotateCcw, Coffee, Briefcase } from 'lucide-react'

const WORK_TIME = 25 * 60
const BREAK_TIME = 5 * 60

type Mode = 'work' | 'break'

function Timer() {
  const [timeLeft, setTimeLeft] = useState(WORK_TIME)
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState<Mode>('work')
  const [completedPomodoros, setCompletedPomodoros] = useState(0)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = mode === 'work'
    ? ((WORK_TIME - timeLeft) / WORK_TIME) * 100
    : ((BREAK_TIME - timeLeft) / BREAK_TIME) * 100

  const toggleTimer = () => {
    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(mode === 'work' ? WORK_TIME : BREAK_TIME)
  }

  const switchMode = useCallback((newMode: Mode) => {
    setMode(newMode)
    setIsRunning(false)
    setTimeLeft(newMode === 'work' ? WORK_TIME : BREAK_TIME)
  }, [])

  const showNotification = useCallback((title: string, body: string) => {
    if ('ipcRenderer' in window) {
      window.electron?.showNotification(title, body)
    }
  }, [])

  useEffect(() => {
    let interval: number | null = null

    if (isRunning && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false)
      if (mode === 'work') {
        setCompletedPomodoros((prev) => prev + 1)
        showNotification('🎉 完成！', '休息一下吧')
        switchMode('break')
      } else {
        showNotification('休息结束', '准备开始下一个番茄钟')
        switchMode('work')
      }
    }

    return () => {
      if (interval) window.clearInterval(interval)
    }
  }, [isRunning, timeLeft, mode, switchMode, showNotification])

  const isWorkMode = mode === 'work'
  const accentColor = isWorkMode ? 'bg-red-500' : 'bg-green-500'
  const ringColor = isWorkMode ? 'border-red-500' : 'border-green-500'
  const bgColor = isWorkMode ? 'from-red-500/30' : 'from-green-500/30'
  const textColor = isWorkMode ? 'text-red-400' : 'text-green-400'
  const progressColor = isWorkMode ? 'text-red-500' : 'text-green-500'

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className={`w-full max-w-sm bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-700/60`}>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-white">番茄钟</h1>
          <div className="flex items-center gap-2 bg-gray-800/60 rounded-full px-3 py-1.5">
            <span className="text-xs text-gray-400">已完成</span>
            <span className="text-base font-bold text-white">{completedPomodoros}</span>
          </div>
        </div>

        <div className="relative flex items-center justify-center mb-6">
          <div className={`relative w-64 h-64 rounded-full border-4 ${ringColor} bg-gradient-to-br ${bgColor} flex items-center justify-center shadow-2xl`}>
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="120"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                className="text-gray-700"
              />
              <circle
                cx="128"
                cy="128"
                r="120"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                className={`transition-all duration-700 ease-out ${progressColor}`}
                strokeLinecap="round"
                strokeDasharray="754"
                strokeDashoffset={754 - (754 * progress) / 100}
              />
            </svg>
            <div className="text-center z-10">
              <div className="flex items-center justify-center gap-2 mb-3">
                {isWorkMode ? (
                  <Briefcase className={`w-7 h-7 ${textColor}`} />
                ) : (
                  <Coffee className={`w-7 h-7 ${textColor}`} />
                )}
                <span className={`text-sm font-medium transition-colors duration-500 ${isWorkMode ? 'text-red-400' : 'text-green-400'}`}>
                  {isWorkMode ? '工作' : '休息'}
                </span>
              </div>
              <div className="text-6xl font-bold text-white tabular-nums tracking-tight">
                {formatTime(timeLeft)}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-3 mb-5">
          <button
            onClick={toggleTimer}
            className={`flex items-center gap-2 px-7 py-2.5 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg ${
              isRunning ? 'bg-yellow-500 hover:bg-yellow-400 shadow-yellow-500/30' : `${accentColor} shadow-${isWorkMode ? 'red' : 'green'}-500/30`
            }`}
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            {isRunning ? '暂停' : '开始'}
          </button>
          <button
            onClick={resetTimer}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gray-700 text-white font-semibold transition-all duration-300 hover:bg-gray-600 hover:scale-105 active:scale-95 shadow-lg"
          >
            <RotateCcw className="w-5 h-5" />
            重置
          </button>
        </div>

        <div className="flex justify-center gap-2">
          <button
            onClick={() => switchMode('work')}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              isWorkMode
                ? 'bg-red-500 text-white shadow-md shadow-red-500/40'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-300'
            }`}
          >
            工作 25:00
          </button>
          <button
            onClick={() => switchMode('break')}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              !isWorkMode
                ? 'bg-green-500 text-white shadow-md shadow-green-500/40'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-300'
            }`}
          >
            休息 05:00
          </button>
        </div>
      </div>
    </div>
  )
}

export default Timer