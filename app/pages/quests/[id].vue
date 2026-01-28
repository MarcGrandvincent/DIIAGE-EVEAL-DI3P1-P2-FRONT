<script setup lang="ts">
import type { UpdateQuestRequest } from '~/types'

const route = useRoute()
const router = useRouter()
const questsStore = useQuestsStore()

const questId = computed(() => Number(route.params.id))

useHead({
  title: computed(() =>
    questsStore.currentQuest
      ? `Éditer "${questsStore.currentQuest.title}" - Quest Backoffice`
      : 'Éditer une quête - Quest Backoffice'
  ),
  meta: [
    { name: 'description', content: 'Formulaire de modification d\'une quête existante.' },
    { name: 'robots', content: 'noindex, nofollow' }
  ],
  htmlAttrs: { lang: 'fr' }
})

const { pending, error } = await useAsyncData(
  `quest-${questId.value}`,
  () => questsStore.fetchQuest(questId.value)
)

const handleSubmit = async (data: UpdateQuestRequest) => {
  try {
    await questsStore.updateQuest(questId.value, data)
    router.push('/')
  } catch (e) {}
}

const handleCancel = () => router.push('/')
</script>

<template>
  <div>
    <header class="page-header">
      <NuxtLink to="/" class="back-link">← Retour à la liste</NuxtLink>
      <h1>Éditer une quête</h1>
      <p>Modifiez les informations de la quête</p>
    </header>

    <div v-if="pending" class="loading-state">
      Chargement de la quête...
    </div>

    <div v-else-if="error" class="alert alert-error" role="alert">
      Erreur lors du chargement : {{ error.message }}
    </div>

    <div v-else-if="!questsStore.currentQuest" class="alert alert-warning">
      Quête non trouvée.
    </div>

    <QuestForm
      v-else
      :quest="questsStore.currentQuest"
      :loading="questsStore.loading"
      :error="questsStore.error"
      @submit="handleSubmit"
      @cancel="handleCancel"
    />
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

  p {
    font-size: 0.875rem;
    color: var(--color-text-muted);
  }
}

.loading-state {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 48px;
  text-align: center;
  color: var(--color-text-muted);
}

.alert {
  padding: 16px;
  border-radius: var(--radius);

  &.alert-error {
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.3);
    color: var(--color-danger);
  }

  &.alert-warning {
    background: rgba(245, 158, 11, 0.1);
    border: 1px solid rgba(245, 158, 11, 0.3);
    color: var(--color-warning);
  }
}
</style>

