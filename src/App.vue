<template>
  <div class="min-h-screen flex flex-col items-center justify-center p-4">
    <div class="max-w-md w-full">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
          🍅 Pomodoro Timer
        </h1>
        <p class="text-gray-400 mt-2">Stay focused, be productive</p>
      </div>
      
      <!-- Pomodoro Counter -->
      <div class="text-center mb-4">
        <span class="bg-[#16213e] px-4 py-2 rounded-full text-sm">
          📊 Completed: {{ timerStore.completedPomodoros }} pomodoros
        </span>
      </div>
      
      <!-- Session Toggle -->
      <SessionToggle />
      
      <!-- Timer Circle -->
      <TimerCircle />
      
      <!-- Controls -->
      <TimerControls />
      
      <!-- Settings Button -->
      <button
        @click="isSettingsOpen = true"
        class="fixed bottom-6 right-6 bg-[#16213e] hover:bg-[#0f3460] p-3 rounded-full transition-all shadow-lg hover:shadow-xl cursor-pointer"
        title="Settings"
      >
        ⚙️
      </button>
      
      <!-- Settings Modal -->
      <SettingsModal 
        :isOpen="isSettingsOpen" 
        @close="isSettingsOpen = false" 
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTimerStore } from './stores/timerStore'
import SessionToggle from './components/SessionToggle.vue'
import TimerCircle from './components/TimerCircle.vue'
import TimerControls from './components/TimerControls.vue'
import SettingsModal from './components/SettingsModal.vue'

const timerStore = useTimerStore()
const isSettingsOpen = ref(false)
</script>