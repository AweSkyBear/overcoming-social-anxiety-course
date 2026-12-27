<script setup lang="ts">
// <PredictionLog /> — write the fear down before, what happened after, and compare over time.
import { computed, reactive } from 'vue'
import { copyText, useStored } from '../store'

interface Entry {
  id: number
  date: string
  situation: string
  prediction: string
  sure: number
  outcome: '' | 'no' | 'partly' | 'yes'
  learned: string
}
const { data: entries, failed } = useStored<Entry[]>('predictions', () => [])
const draft = reactive({ situation: '', prediction: '', sure: 70 })

const closed = computed(() => entries.value.filter((e) => e.outcome))
const avgSure = computed(() => Math.round(closed.value.reduce((s, e) => s + e.sure, 0) / (closed.value.length || 1)))
const came = computed(() => closed.value.filter((e) => e.outcome === 'yes').length)
const cameTruePct = computed(() => Math.round((came.value / (closed.value.length || 1)) * 100))

function add() {
  if (!draft.situation.trim() || !draft.prediction.trim()) return
  entries.value.unshift({ id: Date.now(), date: new Date().toLocaleDateString(), ...draft, outcome: '', learned: '' })
  Object.assign(draft, { situation: '', prediction: '', sure: 70 })
}
function remove(e: Entry) {
  if (confirm('Delete this entry?')) entries.value = entries.value.filter((x) => x.id !== e.id)
}
const words = { '': 'not yet', no: 'did not happen', partly: 'partly happened', yes: 'happened' }
function copy() {
  copyText(
    entries.value
      .map((e) => `${e.date} | ${e.situation}\nPredicted (${e.sure}% sure): ${e.prediction}\nResult: ${words[e.outcome]}\nLearned: ${e.learned || '-'}`)
      .join('\n\n'),
  )
}
</script>

<template>
  <section class="tool" aria-label="Prediction log">
    <div class="tool-head"><span class="tool-badge">🔎 PREDICTION LOG</span><strong>What I feared vs what happened</strong></div>

    <div v-if="closed.length" class="stats">
      <div><b>{{ avgSure }}%</b><span>average certainty before</span></div>
      <div><b>{{ cameTruePct }}%</b><span>came true ({{ came }} of {{ closed.length }})</span></div>
    </div>

    <form @submit.prevent="add">
      <label class="f" for="pl-s">Before: what are you about to do?</label>
      <input id="pl-s" v-model="draft.situation" type="text" placeholder="Ask a question in Tuesday's meeting" />
      <label class="f" for="pl-p">What exactly do you fear will happen?</label>
      <p class="hint">Make it something a camera could record. “They will sigh and move on” can be checked. “It will be awful” cannot.</p>
      <input id="pl-p" v-model="draft.prediction" type="text" placeholder="My voice will shake and someone will comment on it" />
      <label class="f" for="pl-c">How sure are you? {{ draft.sure }}%</label>
      <input id="pl-c" v-model.number="draft.sure" type="range" min="0" max="100" step="5" />
      <div class="row">
        <button class="btn primary" type="submit" :disabled="!draft.situation.trim() || !draft.prediction.trim()">Save prediction</button>
        <button class="btn" type="button" :disabled="!entries.length" @click="copy">Copy log</button>
        <span class="muted">{{ failed ? '⚠ This browser is not saving data.' : '🔒 Saved in this browser only.' }}</span>
      </div>
    </form>

    <article v-for="e in entries" :key="e.id" :class="{ open: !e.outcome }">
      <div class="top">
        <strong>{{ e.situation }}</strong><span class="muted">{{ e.date }}</span>
        <button class="btn" :aria-label="`Delete entry: ${e.situation}`" @click="remove(e)">✕</button>
      </div>
      <p class="pred">Predicted, {{ e.sure }}% sure: {{ e.prediction }}</p>
      <label class="f" :for="`pl-o-${e.id}`">After: did it happen?</label>
      <select :id="`pl-o-${e.id}`" v-model="e.outcome">
        <option value="">Not done yet</option>
        <option value="no">No</option>
        <option value="partly">Partly</option>
        <option value="yes">Yes</option>
      </select>
      <label class="f" :for="`pl-l-${e.id}`">What did you learn? If it did happen, how did you cope?</label>
      <textarea :id="`pl-l-${e.id}`" v-model="e.learned" rows="2" />
    </article>
  </section>
</template>

<style scoped>
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 8px 0;
}
.stats > div {
  flex: 1 1 160px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--vp-c-brand-soft);
}
.stats b {
  display: block;
  font-size: 24px;
  line-height: 1.3;
}
.stats span {
  font-size: 13px;
  color: var(--vp-c-text-2);
}
article {
  margin-top: 14px;
  padding: 10px 14px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
}
article.open {
  border-color: var(--vp-c-brand-1);
}
.top {
  display: flex;
  gap: 10px;
  align-items: center;
}
.top strong {
  flex: 1;
}
.top .btn {
  padding: 2px 9px;
}
.pred {
  margin: 4px 0 !important;
  font-size: 14px;
}
</style>
