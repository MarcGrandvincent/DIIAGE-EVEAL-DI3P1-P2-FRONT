<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    Quest Backoffice © {{ year }}
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  text-align: center;
  padding: 16px;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}
</style>

