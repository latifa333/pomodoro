import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  // Load from localStorage if available
  const savedSettings = localStorage.getItem('pomodoro-settings')
  
  const workDuration = ref(savedSettings ? JSON.parse(savedSettings).workDuration : 25)
  const breakDuration = ref(savedSettings ? JSON.parse(savedSettings).breakDuration : 5)
  const longBreakDuration = ref(savedSettings ? JSON.parse(savedSettings).longBreakDuration : 15)
  const soundEnabled = ref(savedSettings ? JSON.parse(savedSettings).soundEnabled : true)
  const autoStartBreaks = ref(savedSettings ? JSON.parse(savedSettings).autoStartBreaks : true)
  const autoStartPomodoros = ref(savedSettings ? JSON.parse(savedSettings).autoStartPomodoros : false)

  // Save to localStorage whenever settings change
  const saveSettings = () => {
    localStorage.setItem('pomodoro-settings', JSON.stringify({
      workDuration: workDuration.value,
      breakDuration: breakDuration.value,
      longBreakDuration: longBreakDuration.value,
      soundEnabled: soundEnabled.value,
      autoStartBreaks: autoStartBreaks.value,
      autoStartPomodoros: autoStartPomodoros.value,
    }))
  }

  watch([workDuration, breakDuration, longBreakDuration, soundEnabled, autoStartBreaks, autoStartPomodoros], () => {
    saveSettings()
  }, { deep: true })

  const setWorkDuration = (minutes) => {
    if (minutes >= 1 && minutes <= 60) {
      workDuration.value = minutes
    }
  }

  const setBreakDuration = (minutes) => {
    if (minutes >= 1 && minutes <= 30) {
      breakDuration.value = minutes
    }
  }

  const setLongBreakDuration = (minutes) => {
    if (minutes >= 1 && minutes <= 45) {
      longBreakDuration.value = minutes
    }
  }

  const toggleSound = () => {
    soundEnabled.value = !soundEnabled.value
  }

  const toggleAutoStartBreaks = () => {
    autoStartBreaks.value = !autoStartBreaks.value
  }

  const toggleAutoStartPomodoros = () => {
    autoStartPomodoros.value = !autoStartPomodoros.value
  }

  return {
    workDuration,
    breakDuration,
    longBreakDuration,
    soundEnabled,
    autoStartBreaks,
    autoStartPomodoros,
    setWorkDuration,
    setBreakDuration,
    setLongBreakDuration,
    toggleSound,
    toggleAutoStartBreaks,
    toggleAutoStartPomodoros,
  }
})