<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')">
    <div class="bg-[#16213e] rounded-2xl p-6 w-96 max-w-[90%] shadow-2xl">
      <div class="flex justify-between items-center mb-5">
        <h2 class="text-xl font-bold">⚙️ Settings</h2>
        <button @click="$emit('close')" class="text-gray-400 hover:text-white text-2xl cursor-pointer">
          ✕
        </button>
      </div>
      
      <div class="space-y-5">
        <!-- Work Duration -->
        <div>
          <label class="block text-sm mb-2 font-medium">🍅 Work Duration (minutes)</label>
          <input
            type="number"
            v-model.number="settings.workDuration"
            min="1"
            max="60"
            step="5"
            class="w-full bg-[#1a1a2e] border border-[#0f3460] rounded-lg px-4 py-2 focus:outline-none focus:border-red-500"
          />
        </div>
        
        <!-- Short Break -->
        <div>
          <label class="block text-sm mb-2 font-medium">☕ Short Break (minutes)</label>
          <input
            type="number"
            v-model.number="settings.breakDuration"
            min="1"
            max="30"
            step="1"
            class="w-full bg-[#1a1a2e] border border-[#0f3460] rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
          />
        </div>
        
        <!-- Long Break -->
        <div>
          <label class="block text-sm mb-2 font-medium">🧘 Long Break (minutes)</label>
          <input
            type="number"
            v-model.number="settings.longBreakDuration"
            min="1"
            max="45"
            step="5"
            class="w-full bg-[#1a1a2e] border border-[#0f3460] rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
          />
        </div>
        
        <!-- Sound Toggle -->
        <div class="flex items-center justify-between py-2">
          <span class="text-sm font-medium">🔊 Sound Notifications</span>
          <button
            @click="settings.toggleSound()"
            :class="[
              'w-12 h-6 rounded-full transition-all cursor-pointer',
              settings.soundEnabled ? 'bg-green-500' : 'bg-gray-600'
            ]"
          >
            <div
              :class="[
                'w-5 h-5 rounded-full bg-white transform transition-all',
                settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
              ]"
            />
          </button>
        </div>
        
        <!-- Auto-start Breaks -->
        <div class="flex items-center justify-between py-2">
          <span class="text-sm font-medium">⏩ Auto-start Breaks</span>
          <button
            @click="settings.toggleAutoStartBreaks()"
            :class="[
              'w-12 h-6 rounded-full transition-all cursor-pointer',
              settings.autoStartBreaks ? 'bg-green-500' : 'bg-gray-600'
            ]"
          >
            <div
              :class="[
                'w-5 h-5 rounded-full bg-white transform transition-all',
                settings.autoStartBreaks ? 'translate-x-6' : 'translate-x-1'
              ]"
            />
          </button>
        </div>
        
        <!-- Auto-start Pomodoros -->
        <div class="flex items-center justify-between py-2">
          <span class="text-sm font-medium">⏩ Auto-start Pomodoros</span>
          <button
            @click="settings.toggleAutoStartPomodoros()"
            :class="[
              'w-12 h-6 rounded-full transition-all cursor-pointer',
              settings.autoStartPomodoros ? 'bg-green-500' : 'bg-gray-600'
            ]"
          >
            <div
              :class="[
                'w-5 h-5 rounded-full bg-white transform transition-all',
                settings.autoStartPomodoros ? 'translate-x-6' : 'translate-x-1'
              ]"
            />
          </button>
        </div>
      </div>
      
      <button
        @click="$emit('close')"
        class="w-full mt-6 bg-[#0f3460] hover:bg-[#1a1a2e] py-2 rounded-lg transition-all cursor-pointer"
      >
        Close
      </button>
    </div>
  </div>
</template>

<script setup>
import { useSettingsStore } from '../stores/settingsStore'

const props = defineProps({
  isOpen: Boolean
})

const emit = defineEmits(['close'])

const settings = useSettingsStore()
</script>