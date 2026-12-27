<script setup lang="ts">
// <DataBackup /> — download, restore or erase everything the course stored in this browser.
import { ref } from 'vue'
import { PREFIX } from '../store'

const msg = ref('')
const keys = () => Object.keys(window.localStorage).filter((k) => k.startsWith(PREFIX))

function download() {
  const dump = Object.fromEntries(keys().map((k) => [k, window.localStorage.getItem(k)]))
  const url = URL.createObjectURL(new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'open-door-backup.json'
  a.click()
  URL.revokeObjectURL(url)
}
async function restore(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  try {
    const entries = Object.entries(JSON.parse(await file.text())) as [string, unknown][]
    const valid = entries.filter(([k, v]) => {
      if (!k.startsWith(PREFIX) || typeof v !== 'string') return false
      JSON.parse(v) // every stored value is JSON; reject the file if one is not
      return true
    })
    if (!valid.length) throw new Error('no entries')
    if (!confirm('Replace the matching data in this browser with the backup?')) return
    valid.forEach(([k, v]) => window.localStorage.setItem(k, v as string))
    window.location.reload()
  } catch {
    msg.value = 'That file is not a valid backup. Nothing was changed.'
  } finally {
    input.value = ''
  }
}
function erase() {
  if (!confirm('Erase your progress, worksheets, ladder and log from this browser? This cannot be undone.')) return
  keys().forEach((k) => window.localStorage.removeItem(k))
  window.location.reload()
}
</script>

<template>
  <section class="tool" aria-label="Your data">
    <div class="tool-head"><span class="tool-badge">🔒 YOUR DATA</span><strong>Back up, move or erase</strong></div>
    <p class="hint">
      Everything you write stays in this browser. Clearing site data deletes it, and anyone who uses this browser profile can read it.
    </p>
    <div class="row">
      <button class="btn primary" @click="download">Download backup</button>
      <label class="btn">Restore backup<input type="file" accept="application/json,.json" @change="restore" /></label>
      <button class="btn" @click="erase">Erase everything</button>
      <span class="muted" aria-live="polite">{{ msg }}</span>
    </div>
  </section>
</template>

<style scoped>
label.btn {
  cursor: pointer;
}
label.btn:focus-within {
  outline: 2px solid var(--vp-c-brand-1);
}
input[type='file'] {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
</style>
