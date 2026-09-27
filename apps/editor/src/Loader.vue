<template>
  <div class="loader" role="status" aria-label="Loading">
    <span class="loader-ring" />
  </div>
</template>

<style scoped>
.loader {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg, #0a0b10);
}

.loader-ring {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 4px solid rgba(61, 214, 140, 0.25);
  border-top-color: #3dd68c;
  animation: loader-spin 0.8s linear infinite;
}

@keyframes loader-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
