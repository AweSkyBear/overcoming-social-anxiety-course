<script setup lang="ts">
// <LabCard goal="..." time="..." where="..." cost="Free" /> — summary card at the top of every lab.
defineProps<{ goal: string; time: string; where: string; cost?: string }>()
</script>

<template>
  <div class="lab">
    <div class="h">🧪 Practice lab</div>
    <p>{{ goal }}</p>
    <dl>
      <div><dt>⏱ Time</dt><dd>{{ time }}</dd></div>
      <div><dt>📍 Where</dt><dd>{{ where }}</dd></div>
      <div><dt>💶 Cost</dt><dd>{{ cost ?? 'Free' }}</dd></div>
    </dl>
  </div>
</template>

<style scoped>
.lab {
  margin: 20px 0;
  padding: 14px 18px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.h {
  font-weight: 600;
}
p {
  margin: 4px 0 10px !important;
}
dl {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  margin: 0;
  font-size: 14px;
}
dt {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
dd {
  margin: 0;
  font-weight: 600;
}
</style>
