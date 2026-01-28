<script setup lang="ts">
const links = [
  { label: 'Quêtes', to: '/' },
  { label: 'Joueurs', to: '/players' }
]
</script>

<template>
  <header class="header">
    <div class="header-content">
      <NuxtLink to="/" class="logo">
        Quest Backoffice
      </NuxtLink>
      <nav class="nav">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-link"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: linear-gradient(135deg, #00dc82 0%, #00b368 100%);
  box-shadow: var(--shadow-lg);

  .header-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 16px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}

.logo {
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  text-decoration: none;

  &:hover {
    text-decoration: none;
    opacity: 0.9;
  }
}

.nav {
  display: flex;
  gap: 24px;

  .nav-link {
    color: white;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: var(--radius);
    transition: background 0.2s;
    text-decoration: none;

    &:hover {
      background: rgba(255, 255, 255, 0.15);
      text-decoration: none;
    }

    &.router-link-active {
      background: rgba(255, 255, 255, 0.2);
    }
  }
}
</style>

