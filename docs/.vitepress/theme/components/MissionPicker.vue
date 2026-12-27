<script setup lang="ts">
// <MissionPicker area="work" /> — draws one small real-world mission. Data lives in ../missions.ts.
import { computed, ref } from 'vue'
import { AREAS, missions, type Area, type Level, type Mission } from '../missions'
import { useStored } from '../store'

const props = defineProps<{ area?: Area }>()
const area = ref<Area | 'any'>(props.area ?? 'any')
const level = ref<Level>(1)
const current = ref<Mission>()
const { data: done } = useStored<Record<string, number>>('missions', () => ({}))

const pool = computed(() => missions.filter((m) => m.level === level.value && (area.value === 'any' || m.area === area.value)))
const total = computed(() => Object.values(done.value).reduce((a, b) => a + b, 0))

function draw() {
  const fresh = pool.value.filter((m) => m !== current.value)
  const unseen = fresh.filter((m) => !done.value[m.text])
  const from = unseen.length ? unseen : fresh.length ? fresh : pool.value
  current.value = from[Math.floor(Math.random() * from.length)]
}
function complete() {
  if (!current.value) return
  done.value[current.value.text] = (done.value[current.value.text] ?? 0) + 1
  current.value = undefined
}
</script>

<template>
  <section class="tool" aria-label="Mission picker">
    <div class="tool-head"><span class="tool-badge">🎯 MISSION</span><strong>One small brave thing</strong></div>
    <div class="row">
      <label>Area
        <select v-model="area" @change="current = undefined">
          <option value="any">Anything</option>
          <option v-for="(name, key) in AREAS" :key="key" :value="key">{{ name }}</option>
        </select>
      </label>
      <label>Difficulty
        <select v-model.number="level" @change="current = undefined">
          <option :value="1">1 · Warm-up</option>
          <option :value="2">2 · Stretch</option>
          <option :value="3">3 · Brave</option>
        </select>
      </label>
    </div>
    <p class="card" aria-live="polite">{{ current?.text ?? 'Pick a difficulty and draw a mission. Skip any that does not fit your life.' }}</p>
    <div class="row">
      <button class="btn primary" @click="draw">{{ current ? 'Draw another' : 'Draw a mission' }}</button>
      <button class="btn" :disabled="!current" @click="complete">✔ I did it</button>
      <span class="muted">{{ total }} completed so far</span>
    </div>
  </section>
</template>

<style scoped>
label {
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.card {
  margin: 14px 0 0 !important;
  padding: 16px;
  min-height: 60px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px dashed var(--vp-c-brand-1);
  font-size: 17px;
  line-height: 1.5;
}
</style>
