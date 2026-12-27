import { onMounted, ref, watch, type Ref } from 'vue'

// Everything a learner writes stays in this browser. Keys share a prefix so the toolbox page can
// back up, restore or erase all of it at once.
export const PREFIX = 'osa-'

/** A ref persisted in localStorage. Starts at `initial` so the server render and hydration match. */
export function useStored<T>(name: string, initial: () => T): { data: Ref<T>; ready: Ref<boolean>; failed: Ref<boolean> } {
  const key = PREFIX + name
  const data = ref(initial()) as Ref<T>
  const ready = ref(false)
  const failed = ref(false)

  onMounted(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw) data.value = JSON.parse(raw)
    } catch {
      failed.value = true
    }
    ready.value = true
    watch(
      data,
      (v) => {
        try {
          window.localStorage.setItem(key, JSON.stringify(v))
          failed.value = false
        } catch {
          failed.value = true
        }
      },
      { deep: true },
    )
  })
  return { data, ready, failed }
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
