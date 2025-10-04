<script setup lang="ts">
import { ref } from "vue";
import { useTimerStore } from "../stores/timer";
import { useAuthStore } from "../stores/auth"


const timer = useTimerStore();
const auth = useAuthStore();
const inputSec = ref(60);

definePageMeta({ middleware: "auth" });
</script>

<template>
  <div class="container mx-auto p-4">
    <p class="mb-4">ようこそ、{{ auth.username }}さん</p>
    <CurrentTime />
    <TimerDisplay 
      :seconds="timer.seconds" 
      :on-set-seconds="timer.setCountDown" 
    />
    <div class="space-x-2 mt-4">
      <TimerButton @click="timer.setCountup">Count Up</TimerButton>
      <input
        v-model.number="inputSec"
        type="number"
        class="w-24 text-center border rounded"
        min="0"
      >
      <TimerButton @click="() => timer.setCountDown(inputSec)"
        >Count Down</TimerButton
      >
    </div>
    <div class="space-x-2 mt-4">
      <TimerButton v-if="!timer.isRunning" @click="timer.start"
        >Start</TimerButton
      >
      <TimerButton v-else @click="timer.stop">Stop</TimerButton>
      <TimerButton @click="timer.reset">Reset</TimerButton>
      <TimerButton @click="auth.logout">Logout</TimerButton>
    </div>
  </div>
</template>
