<script setup lang="ts">
/**
 * <Worksheet id="unique-id" title="..." :fields="[{ id, label, type, hint }]" />
 * type: 'text' | 'area' (default) | 'scale' (0-10) | 'check'
 * Answers are saved in this browser only.
 */
import { ref } from 'vue'
import { copyText, useStored } from '../store'

interface Field {
  id: string
  label: string
  type?: 'text' | 'area' | 'scale' | 'check'
  hint?: string
}
const props = withDefaults(defineProps<{ id: string; title?: string; fields: Field[] }>(), { title: 'Worksheet' })
const { data, failed } = useStored<Record<string, string | number | boolean>>(`ws-${props.id}`, () => ({}))
const note = ref('')

async function copy() {
  const text = props.fields
    .map((f) => {
      const v = data.value[f.id]
      if (f.type === 'check') return `[${v ? 'x' : ' '}] ${f.label}`
      return `${f.label}\n${v === undefined || v === '' ? '(blank)' : v}${f.type === 'scale' && v !== undefined ? ' / 10' : ''}`
    })
    .join('\n\n')
  note.value = (await copyText(`${props.title}\n\n${text}`)) ? 'Copied.' : 'Copy failed. Select the text by hand.'
  setTimeout(() => (note.value = ''), 2500)
}
function clear() {
  if (confirm(`Clear your answers in "${props.title}"?`)) data.value = {}
}
</script>

<template>
  <section class="tool" :aria-label="title">
    <div class="tool-head">
      <span class="tool-badge">✍️ WORKSHEET</span><strong>{{ title }}</strong>
    </div>
    <div v-for="f in fields" :key="f.id">
      <label v-if="f.type === 'check'" class="chk">
        <input type="checkbox" :checked="!!data[f.id]" @change="data[f.id] = ($event.target as HTMLInputElement).checked" />
        <span>{{ f.label }}<small v-if="f.hint" class="hint"> {{ f.hint }}</small></span>
      </label>
      <template v-else>
        <label class="f" :for="`ws-${id}-${f.id}`">
          {{ f.label }}<span v-if="f.type === 'scale'"> — {{ data[f.id] ?? '–' }} / 10</span>
        </label>
        <p v-if="f.hint" class="hint">{{ f.hint }}</p>
        <input v-if="f.type === 'text'" :id="`ws-${id}-${f.id}`" type="text" v-model="data[f.id]" />
        <input
          v-else-if="f.type === 'scale'"
          :id="`ws-${id}-${f.id}`"
          type="range"
          min="0"
          max="10"
          :value="data[f.id] ?? 5"
          @input="data[f.id] = Number(($event.target as HTMLInputElement).value)"
        />
        <textarea v-else :id="`ws-${id}-${f.id}`" rows="3" :value="String(data[f.id] ?? '')" @input="data[f.id] = ($event.target as HTMLTextAreaElement).value" />
      </template>
    </div>
    <div class="row">
      <button class="btn" @click="copy">Copy as text</button>
      <button class="btn" @click="clear">Clear</button>
      <span class="muted" aria-live="polite">{{
        note || (failed ? '⚠ This browser is not saving data. Copy your answers before you leave.' : '🔒 Saved in this browser only.')
      }}</span>
    </div>
  </section>
</template>

<style scoped>
.chk {
  display: flex;
  gap: 10px;
  align-items: baseline;
  margin: 8px 0;
  font-size: 15px;
  cursor: pointer;
}
.chk input {
  accent-color: var(--vp-c-brand-1);
}
</style>
