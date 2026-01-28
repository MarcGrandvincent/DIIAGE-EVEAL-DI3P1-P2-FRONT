<script setup lang="ts">
const questsStore = useQuestsStore()

useHead({
  title: 'Liste des quêtes - Quest Backoffice',
  meta: [
    { name: 'description', content: 'Gérez toutes les quêtes du jeu : création, modification, activation et suppression.' },
    { name: 'robots', content: 'noindex, nofollow' }
  ],
  htmlAttrs: { lang: 'fr' }
})

const { pending, error } = await useAsyncData(
  'quests',
  () => questsStore.fetchQuests(),
  { getCachedData: () => undefined }
)

const searchQuery = computed({
  get: () => questsStore.searchQuery,
  set: (value: string) => questsStore.setSearchQuery(value)
})

const activeOnly = computed({
  get: () => questsStore.filterActiveOnly,
  set: (value: boolean) => questsStore.setFilterActiveOnly(value)
})

const router = useRouter()

const handleCreate = () => router.push('/quests/new')
const handleEdit = (id: number) => router.push(`/quests/${id}`)

const handleDelete = async (id: number) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette quête ?')) {
    await questsStore.deleteQuest(id)
  }
}

const handleToggleActive = async (id: number) => {
  await questsStore.toggleActive(id)
}
</script>

<template>
  <div>
    <header class="page-header">
      <div class="header-text">
        <h1>Liste des quêtes</h1>
        <p>Gérez les quêtes disponibles dans le jeu</p>
      </div>
      <button class="btn btn-primary" @click="handleCreate">
        + Créer une quête
      </button>
    </header>

    <div v-if="error || questsStore.error" class="alert alert-error" role="alert">
      {{ error?.message || questsStore.error }}
    </div>

    <section aria-label="Filtres de recherche">
      <QuestFilters
        v-model:search-query="searchQuery"
        v-model:active-only="activeOnly"
      />
    </section>

    <section aria-label="Liste des quêtes">
      <QuestTable
        :quests="questsStore.filteredQuests"
        :loading="pending"
        @edit="handleEdit"
        @delete="handleDelete"
        @toggle-active="handleToggleActive"
      />
    </section>

    <footer class="results-count">
      {{ questsStore.filteredQuests.length }} quête(s) affichée(s)
      <span v-if="questsStore.quests.length !== questsStore.filteredQuests.length">
        sur {{ questsStore.quests.length }} au total
      </span>
    </footer>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;

  .header-text {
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
}

.btn {
  padding: 10px 20px;
  font-size: 0.875rem;
  font-weight: 600;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  transition: transform 0.1s, box-shadow 0.2s;

  &:active {
    transform: scale(0.98);
  }

  &.btn-primary {
    background: linear-gradient(135deg, #00dc82 0%, #00b368 100%);
    color: white;
    box-shadow: 0 2px 8px rgba(0, 220, 130, 0.3);

    &:hover {
      box-shadow: 0 4px 12px rgba(0, 220, 130, 0.4);
    }
  }
}

.alert {
  padding: 16px;
  border-radius: var(--radius);
  margin-bottom: 24px;

  &.alert-error {
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.3);
    color: var(--color-danger);
  }
}

.results-count {
  margin-top: 16px;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}
</style>

