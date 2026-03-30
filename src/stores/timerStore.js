import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useSettingsStore } from './settingsStore'

export const useTimerStore = defineStore('timer', () => {
  const settings = useSettingsStore()
  
  const currentSession = ref('work') // 'work', 'break', 'longBreak'
  const timeLeft = ref(settings.workDuration * 60)
  const isRunning = ref(false)
  const completedPomodoros = ref(0)
  let interval = null
  
  const totalTime = computed(() => {
    if (currentSession.value === 'work') return settings.workDuration * 60
    if (currentSession.value === 'longBreak') return settings.longBreakDuration * 60
    return settings.breakDuration * 60
  })
  
  const progress = computed(() => {
    return ((totalTime.value - timeLeft.value) / totalTime.value) * 100
  })
  
  const formatTime = () => {
    const minutes = Math.floor(timeLeft.value / 60)
    const seconds = timeLeft.value % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }
  
  const playSound = () => {
    if (!settings.soundEnabled) return
    
    // Different sounds for work and break
    const soundUrl = currentSession.value === 'work' 
      ? 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3' // Bell sound
      : 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3' // Chime sound
    
    const audio = new Audio(soundUrl)
    audio.play().catch(e => console.log('Audio play failed:', e))
  }
  
  const switchSession = () => {
    if (currentSession.value === 'work') {
      completedPomodoros.value++
      playSound()
      
      if (completedPomodoros.value % 4 === 0) {
        currentSession.value = 'longBreak'
        timeLeft.value = settings.longBreakDuration * 60
      } else {
        currentSession.value = 'break'
        timeLeft.value = settings.breakDuration * 60
      }
    } else {
      currentSession.value = 'work'
      timeLeft.value = settings.workDuration * 60
      playSound()
    }
  }
  
  const startTimer = () => {
    if (interval) clearInterval(interval)
    if (timeLeft.value <= 0) return
    
    isRunning.value = true
    interval = setInterval(() => {
      if (timeLeft.value <= 1) {
        clearInterval(interval)
        interval = null
        isRunning.value = false
        switchSession()
        
        // Auto-start next session based on settings
        if (currentSession.value === 'work' && settings.autoStartPomodoros) {
          startTimer()
        } else if (currentSession.value !== 'work' && settings.autoStartBreaks) {
          startTimer()
        }
      } else {
        timeLeft.value--
      }
    }, 1000)
  }
  
  const pauseTimer = () => {
    if (interval) {
      clearInterval(interval)
      interval = null
    }
    isRunning.value = false
  }
  
  const resetTimer = () => {
    pauseTimer()
    if (currentSession.value === 'work') {
      timeLeft.value = settings.workDuration * 60
    } else if (currentSession.value === 'longBreak') {
      timeLeft.value = settings.longBreakDuration * 60
    } else {
      timeLeft.value = settings.breakDuration * 60
    }
  }
  
  const setSession = (session) => {
    if (isRunning.value) pauseTimer()
    currentSession.value = session
    if (session === 'work') {
      timeLeft.value = settings.workDuration * 60
    } else if (session === 'longBreak') {
      timeLeft.value = settings.longBreakDuration * 60
    } else {
      timeLeft.value = settings.breakDuration * 60
    }
  }
  
  // Watch for settings changes and update timeLeft if not running
  watch(() => settings.workDuration, (newVal) => {
    if (currentSession.value === 'work' && !isRunning.value) {
      timeLeft.value = newVal * 60
    }
  })
  
  watch(() => settings.breakDuration, (newVal) => {
    if (currentSession.value === 'break' && !isRunning.value) {
      timeLeft.value = newVal * 60
    }
  })
  
  watch(() => settings.longBreakDuration, (newVal) => {
    if (currentSession.value === 'longBreak' && !isRunning.value) {
      timeLeft.value = newVal * 60
    }
  })
  
  // Update document title with timer
  watch([timeLeft, isRunning], () => {
    if (isRunning.value) {
      document.title = `${formatTime()} - ${currentSession.value === 'work' ? '🍅 Focus' : '☕ Break'}`
    } else {
      document.title = '🍅 Pomodoro Timer'
    }
  })
  
  return {
    currentSession,
    timeLeft,
    isRunning,
    completedPomodoros,
    progress,
    formatTime,
    startTimer,
    pauseTimer,
    resetTimer,
    setSession,
  }
})