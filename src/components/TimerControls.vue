<template>
  <div class="flex gap-3 justify-center mt-6">
    <button
      v-if="!store.isRunning"
      @click="store.startTimer()"
      :disabled="store.timeLeft <= 0"
      class="px-6 py-3 bg-green-500 hover:bg-green-600 rounded-full font-semibold transition-all transform hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
    >
      ▶ Start
    </button>
    
    <button
      v-else
      @click="store.pauseTimer()"
      class="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 rounded-full font-semibold transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
    >
      ⏸ Pause
    </button>
    
    <button
      @click="store.resetTimer()"
      class="px-6 py-3 bg-gray-600 hover:bg-gray-700 rounded-full font-semibold transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
    >
      ⟳ Reset
    </button>
  </div>
</template>

<script setup>
import { useTimerStore } from '../stores/timerStore'

const store = useTimerStore()
</script>