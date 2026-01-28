<script setup lang="ts">
const router = useRouter()
const searchPlayerId = ref('')

useHead({
  title: 'Rechercher un joueur - Quest Backoffice',
  meta: [
    { name: 'description', content: 'Recherchez un joueur par son identifiant pour voir ses quêtes.' },
    { name: 'robots', content: 'noindex, nofollow' }
  ],
  htmlAttrs: { lang: 'fr' }
})

const handleSearch = () => {
  const playerId = searchPlayerId.value.trim()
  if (playerId) {
    router.push(`/players/${playerId}/quests`)
  }
}
</script>

<template>
  <div>
    <header class="page-header">
      <h1>Rechercher un joueur</h1>
      <p>Entrez l'identifiant du joueur pour voir ses quêtes</p>
    </header>

    <div class="search-card">
      <form @submit.prevent="handleSearch" class="search-form">
        <div class="form-group">
          <label for="playerId" class="label">Identifiant du joueur (GUID)</label>
          <input
            id="playerId"
            v-model="searchPlayerId"
            type="text"
            placeholder="ex: 123e4567-e89b-12d3-a456-426614174000"
            class="input"
          />
        </div>
        <button type="submit" class="btn btn-primary" :disabled="!searchPlayerId.trim()">
          Rechercher
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.page-header {
  margin-bottom: 24px;

  h1 {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-text);
    margin-bottom: 4px;
  }

  p {
    font-size: 0.875rem;
    color: var(--color-text-muted);
  }
}

.search-card {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 24px;

  .search-form {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: flex-end;

    .form-group {
      flex: 1;
      min-width: 280px;

      .label {
        display: block;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--color-text);
        margin-bottom: 6px;
      }

      .input {
        width: 100%;
        padding: 10px 14px;
        border: 1px solid var(--color-border);
        border-radius: var(--radius);
        font-size: 0.875rem;
        transition: border-color 0.2s, box-shadow 0.2s;

        &:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(0, 220, 130, 0.15);
        }
      }
    }
  }
}

.btn {
  padding: 10px 24px;
  font-size: 0.875rem;
  font-weight: 600;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  transition: transform 0.1s, opacity 0.2s;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &.btn-primary {
    background: linear-gradient(135deg, #00dc82 0%, #00b368 100%);
    color: white;
  }
}
</style>

