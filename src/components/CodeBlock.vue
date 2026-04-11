<template>
  <pre class="code-block"><code>{{ code }}</code></pre>
</template>

<script setup>
// TODO: wire syntax highlighting (Prism.js or highlight.js) in Phase 5
defineProps({
  code:     { type: String, required: true },
  language: { type: String, default: 'javascript' },
})
</script>
