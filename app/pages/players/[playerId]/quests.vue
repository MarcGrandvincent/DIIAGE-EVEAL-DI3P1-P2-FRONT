<script setup lang="ts">
const route = useRoute()
const playerQuestsStore = usePlayerQuestsStore()

const playerId = computed(() => route.params.playerId as string)

useHead({
  title: computed(() => `Quêtes du joueur ${playerId.value} - Quest Backoffice`),
  meta: [
    { name: 'description', content: 'Visualisez l\'état des quêtes d\'un joueur.' },
    { name: 'robots', content: 'noindex, nofollow' }
  ],
  htmlAttrs: { lang: 'fr' }
})

const { pending, error } = await useAsyncData(
  `player-quests-${playerId.value}`,
  () => playerQuestsStore.fetchPlayerQuests(playerId.value)
)
</script>

<template>
  <div>
    <header class="page-header">
      <NuxtLink to="/players" class="back-link">← Retour à la recherche</NuxtLink>
      <h1>Quêtes du joueur</h1>
      <p class="player-id">ID: {{ playerId }}</p>
    </header>

    <div v-if="error || playerQuestsStore.error" class="alert alert-error" role="alert">
      {{ error?.message || playerQuestsStore.error }}
    </div>

    <section aria-label="Quêtes du joueur">
      <PlayerQuestList
        :player-quests="playerQuestsStore.playerQuests"
        :loading="pending"
      />
    </section>

    <footer v-if="!pending && playerQuestsStore.playerQuests.length > 0" class="results-count">
      {{ playerQuestsStore.playerQuests.length }} quête(s) assignée(s)
    </footer>
  </div>
</template>

<style scoped>
.page-header {
  margin-bottom: 24px;

  .back-link {
    display: inline-block;
    font-size: 0.875rem;
    color: var(--color-primary-dark);
    margin-bottom: 8px;
  }

  h1 {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-text);
    margin-bottom: 4px;
  }

  .player-id {
    font-size: 0.875rem;
    font-family: monospace;
    color: var(--color-text-muted);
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

