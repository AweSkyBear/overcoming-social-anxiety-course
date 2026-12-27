<script setup lang="ts">
// <FearLadder /> — one shared ladder of situations, sorted from easiest to hardest, with repetitions.
import { computed, ref } from 'vue'
import { useStored } from '../store'

interface Rung {
  id: number
  text: string
  fear: number
  reps: number
}
const { data: rungs, failed } = useStored<Rung[]>('ladder', () => [])
const text = ref('')
const fear = ref(40)
const sorted = computed(() => [...rungs.value].sort((a, b) => a.fear - b.fear))
const nextUp = computed(() => sorted.value.find((r) => r.reps < 3))

const EXAMPLES: [string, number][] = [
  ['Say good morning to a neighbour or bus driver', 15],
  ['Ask a shop assistant where something is', 25],
  ['Make one comment to someone in a queue', 35],
  ['Make a phone call with someone else in the room', 45],
  ['Ask a colleague to join you for coffee', 55],
  ['Go to a hobby group alone and stay 45 minutes', 70],
  ['Give an opinion that differs from the group', 80],
]
let seq = Date.now()
function add() {
  if (!text.value.trim()) return
  rungs.value.push({ id: ++seq, text: text.value.trim(), fear: fear.value, reps: 0 })
  text.value = ''
}
function fill() {
  rungs.value.push(...EXAMPLES.map(([t, f]) => ({ id: ++seq, text: t, fear: f, reps: 0 })))
}
function remove(r: Rung) {
  if (!r.reps || confirm(`Remove "${r.text}"?`)) rungs.value = rungs.value.filter((x) => x.id !== r.id)
}
</script>

<template>
  <section class="tool" aria-label="Fear ladder">
    <div class="tool-head"><span class="tool-badge">🪜 FEAR LADDER</span><strong>From easiest to hardest</strong></div>
    <p class="hint">
      Rate how much fear you expect from 0 (none) to 100 (the worst you can imagine). Start around 30–40 and repeat each
      rung about three times, in different places or with different people.
    </p>

    <ol v-if="sorted.length">
      <li v-for="r in sorted" :key="r.id" :class="{ next: r.id === nextUp?.id, done: r.reps >= 3 }">
        <span class="fear" :style="{ '--f': r.fear + '%' }">{{ r.fear }}</span>
        <span class="t">{{ r.text }}<small v-if="r.id === nextUp?.id"> ← work on this one</small></span>
        <span class="reps">
          <button class="btn" :aria-label="`One fewer repetition of ${r.text}`" :disabled="!r.reps" @click="r.reps--">−</button>
          <span>{{ r.reps }}×</span>
          <button class="btn" :aria-label="`Log a repetition of ${r.text}`" @click="r.reps++">+1</button>
          <button class="btn" :aria-label="`Remove ${r.text}`" @click="remove(r)">✕</button>
        </span>
      </li>
    </ol>
    <p v-else class="muted">
      Your ladder is empty. Add your own situations, or <button class="link" @click="fill">start from seven examples</button> and edit from there.
    </p>

    <form @submit.prevent="add">
      <label class="f" for="fl-text">Add a situation</label>
      <input id="fl-text" v-model="text" type="text" placeholder="Specific and small: who, where, what" />
      <label class="f" for="fl-fear">Expected fear: {{ fear }}</label>
      <input id="fl-fear" v-model.number="fear" type="range" min="0" max="100" step="5" />
      <div class="row">
        <button class="btn primary" type="submit" :disabled="!text.trim()">Add rung</button>
        <span class="muted">{{ failed ? '⚠ This browser is not saving data.' : '🔒 Saved in this browser only.' }}</span>
      </div>
    </form>
  </section>
</template>

<style scoped>
ol {
  list-style: none !important;
  padding: 0 !important;
  margin: 10px 0 !important;
}
li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: 6px 0 !important;
  padding: 8px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
}
li.next {
  border-color: var(--vp-c-brand-1);
}
li.done {
  border-color: var(--vp-c-success-1);
}
.fear {
  width: 44px;
  text-align: center;
  font-weight: 700;
  font-size: 13px;
  border-radius: 6px;
  padding: 2px 0;
  background: linear-gradient(to right, var(--vp-c-brand-soft) var(--f), var(--vp-c-default-soft) var(--f));
}
.t {
  flex: 1 1 200px;
  font-size: 15px;
}
.t small {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.reps {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
}
.reps .btn {
  padding: 2px 9px;
}
.link {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}
</style>
