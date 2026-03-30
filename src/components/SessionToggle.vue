<template>
  <div class="flex gap-2 justify-center flex-wrap">
    <button
      @click="store.setSession('work')"
      :class="[
        'px-5 py-2.5 rounded-full font-medium transition-all cursor-pointer',
        store.currentSession === 'work'
          ? 'bg-red-500 text-white shadow-lg'
          : 'bg-[#16213e] hover:bg-[#0f3460] text-gray-300'
      ]"
    >
      🍅 Work
    </button>
    
    <button
      @click="store.setSession('break')"
      :class="[
        'px-5 py-2.5 rounded-full font-medium transition-all cursor-pointer',
        store.currentSession === 'break'
          ? 'bg-green-500 text-white shadow-lg'
          : 'bg-[#16213e] hover:bg-[#0f3460] text-gray-300'
      ]"
    >
      ☕ Short Break
    </button>
    
    <button
      @click="store.setSession('longBreak')"
      :class="[
        'px-5 py-2.5 rounded-full font-medium transition-all cursor-pointer',
        store.currentSession === 'longBreak'
          ? 'bg-orange-500 text-white shadow-lg'
          : 'bg-[#16213e] hover:bg-[#0f3460] text-gray-300'
      ]"
    >
      🧘 Long Break
    </button>
  </div>
</template>

<script setup>
import { useTimerStore } from '../stores/timerStore'

const store = useTimerStore()
</script>