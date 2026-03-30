<template>
  <div class="relative w-72 h-72 mx-auto my-8">
    <svg class="w-full h-full" viewBox="0 0 100 100">
      <!-- Background circle -->
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke="rgba(255,255,255,0.1)"
        stroke-width="6"
      />
      <!-- Progress circle -->
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        :stroke="circleColor"
        stroke-width="6"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="strokeDashoffset"
        class="progress-ring__circle"
      />
    </svg>
    
    <!-- Center content with editable timer -->
    <div class="absolute inset-0 flex flex-col items-center justify-center">
      <div v-if="!isEditing" class="text-center cursor-pointer group" @click="startEditing">
        <span class="text-6xl font-mono font-bold tabular-nums group-hover:opacity-70 transition-opacity">
          {{ store.formatTime() }}
        </span>
        <div class="text-xs opacity-0 group-hover:opacity-100 transition-opacity mt-1 text-gray-400">
          Click to edit
        </div>
      </div>
      
      <div v-else class="text-center">
        <input
          ref="timeInput"
          v-model="editMinutes"
          type="number"
          :min="minMinutes"
          :max="maxMinutes"
          step="1"
          @blur="saveEdit"
          @keyup.enter="saveEdit"
          @keyup.esc="cancelEdit"
          class="w-32 text-4xl font-mono font-bold text-center bg-[#1a1a2e] border-2 border-red-500 rounded-lg px-2 py-1 focus:outline-none"
        />
        <div class="text-xs mt-1 text-gray-400">
          minutes ({{ minMinutes }}-{{ maxMinutes }})
        </div>
      </div>
      
      <span class="text-sm uppercase tracking-wider mt-3 opacity-70">
        {{ sessionLabel }}
      </span>
      <span v-if="store.isRunning" class="text-xs mt-2 animate-pulse">
        🔴 Running
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { useTimerStore } from '../stores/timerStore'
import { useSettingsStore } from '../stores/settingsStore'

const store = useTimerStore()
const settings = useSettingsStore()

const isEditing = ref(false)
const editMinutes = ref(0)
const timeInput = ref(null)

const circumference = 2 * Math.PI * 45

const strokeDashoffset = computed(() => {
  return circumference - (store.progress / 100) * circumference
})

const circleColor = computed(() => {
  switch (store.currentSession) {
    case 'work': return '#ef4444'
    case 'break': return '#10b981'
    case 'longBreak': return '#f97316'
    default: return '#ef4444'
  }
})

const sessionLabel = computed(() => {
  switch (store.currentSession) {
    case 'work': return 'Focus Time'
    case 'break': return 'Short Break'
    case 'longBreak': return 'Long Break'
    default: return ''
  }
})

const minMinutes = computed(() => {
  switch (store.currentSession) {
    case 'work': return 1
    case 'break': return 1
    case 'longBreak': return 1
    default: return 1
  }
})

const maxMinutes = computed(() => {
  switch (store.currentSession) {
    case 'work': return 120
    case 'break': return 30
    case 'longBreak': return 60
    default: return 60
  }
})

const startEditing = () => {
  if (store.isRunning) {
    alert('Please pause the timer before editing')
    return
  }
  isEditing.value = true
  editMinutes.value = Math.floor(store.timeLeft / 60)
  nextTick(() => {
    timeInput.value?.focus()
    timeInput.value?.select()
  })
}

const saveEdit = () => {
  let newMinutes = parseInt(editMinutes.value)
  
  if (isNaN(newMinutes)) {
    cancelEdit()
    return
  }
  
  newMinutes = Math.min(maxMinutes.value, Math.max(minMinutes.value, newMinutes))
  
  // Update timer
  store.timeLeft = newMinutes * 60
  
  // Update settings for this session type
  if (store.currentSession === 'work') {
    settings.setWorkDuration(newMinutes)
  } else if (store.currentSession === 'break') {
    settings.setBreakDuration(newMinutes)
  } else if (store.currentSession === 'longBreak') {
    settings.setLongBreakDuration(newMinutes)
  }
  
  isEditing.value = false
}

const cancelEdit = () => {
  isEditing.value = false
}
</script>