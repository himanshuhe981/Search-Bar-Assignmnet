<template>
  <div class="loader-container" role="status" aria-live="polite">
    <div class="loader-spinner"></div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.loader-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.loader-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--border-color);
  border-top-color: var(--primary-color);
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>

