<script setup lang="ts">
// <BreathPacer /> — a visual pacer. The text carries the instruction, so it works with reduced motion too.
import { computed, onBeforeUnmount, ref } from 'vue'

interface Phase {
  label: string
  s: number
  size: number // circle scale at the end of the phase
}
const PATTERNS: Record<string, { name: string; phases: Phase[] }> = {
  long: { name: 'Long exhale (4 in, 6 out)', phases: [{ label: 'Breathe in', s: 4, size: 1 }, { label: 'Breathe out slowly', s: 6, size: 0.45 }] },
  sigh: {
    name: 'Double-inhale sigh',
    phases: [
      { label: 'In through the nose', s: 3, size: 0.85 },
      { label: 'One more short sip of air', s: 1, size: 1 },
      { label: 'Long, slow breath out', s: 7, size: 0.45 },
    ],
  },
  box: {
    name: 'Box (4-4-4-4)',
    phases: [
      { label: 'Breathe in', s: 4, size: 1 },
      { label: 'Hold gently', s: 4, size: 1 },
      { label: 'Breathe out', s: 4, size: 0.45 },
      { label: 'Rest', s: 4, size: 0.45 },
    ],
  },
}
const pattern = ref('long')
const running = ref(false)
const phase = ref(0)
const left = ref(0)
const elapsed = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

const phases = computed(() => PATTERNS[pattern.value].phases)
const now = computed(() => phases.value[phase.value])
const clock = computed(() => `${Math.floor(elapsed.value / 60)}:${String(elapsed.value % 60).padStart(2, '0')}`)

function stop() {
  clearInterval(timer)
  running.value = false
}
function start() {
  clearInterval(timer)
  phase.value = 0
  left.value = phases.value[0].s
  elapsed.value = 0
  running.value = true
  timer = setInterval(() => {
    elapsed.value++
    if (--left.value > 0) return
    phase.value = (phase.value + 1) % phases.value.length
    left.value = now.value.s
  }, 1000)
}
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="tool" aria-label="Breathing pacer">
    <div class="tool-head"><span class="tool-badge">🌬️ BREATH PACER</span><strong>Two minutes is enough</strong></div>
    <div class="stage">
      <div
        class="circle"
        :style="{ transform: `scale(${running ? now.size : 0.45})`, transitionDuration: running ? `${now.s}s` : '0.6s' }"
      />
      <div class="txt">
        <strong>{{ running ? now.label : 'Ready when you are' }}</strong>
        <span v-if="running">{{ left }}</span>
      </div>
    </div>
    <div class="row">
      <button class="btn primary" @click="running ? stop() : start()">{{ running ? 'Stop' : 'Start' }}</button>
      <select v-model="pattern" aria-label="Breathing pattern" @change="running && start()">
        <option v-for="(p, k) in PATTERNS" :key="k" :value="k">{{ p.name }}</option>
      </select>
      <span class="muted">{{ clock }}</span>
    </div>
    <p class="hint">Keep it comfortable. If you feel dizzy or tight, stop and breathe normally.</p>
  </section>
</template>

<style scoped>
.stage {
  position: relative;
  height: 210px;
  display: grid;
  place-items: center;
  overflow: hidden;
}
.circle {
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  border: 2px solid var(--vp-c-brand-1);
  transition-property: transform;
  transition-timing-function: ease-in-out;
}
.txt {
  position: absolute;
  text-align: center;
  display: grid;
  gap: 2px;
}
.txt span {
  font-size: 22px;
  font-variant-numeric: tabular-nums;
}
.tool select {
  width: auto;
}
.hint {
  margin-top: 8px !important;
}
@media (prefers-reduced-motion: reduce) {
  .circle {
    transition: none;
  }
}
</style>
