<template>
  <div class="container mx-auto p-4">
    <CurrentTime />
    <TimerDisplay
      :seconds="timer.seconds"
      :onSetSeconds="timer.setCountdown"
    />
    <div class="space-x-2 mt-4>
      <TimerButton @click="timer.setCountup">Count Up</TimerButton>
      <input 
        type="number">
    </div>
    <div class="space-x-2 mt-4">
      <TimerButton v-if="!timer.isRunning" @click="timer.start">Start</TimerButton>
      <TimerButton v-else @click="timer.stop">Stop</TimerButton>
      <TimerButton @click="timer.reset">Reset</TimerButton>
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref } from 'vue'
import CurrentTime from './CurrentTime.vue';
import TimerDisplay from './TimerDisplay.vue';
import TimerButton from './TimerButton.vue';
import { useTimerStore } from '@/store/timer';

const timer = useTimerStore()
const inputSec = ref(60)
</script>