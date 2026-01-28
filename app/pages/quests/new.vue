<script setup lang="ts">
import type { CreateQuestRequest } from '~/types'

const questsStore = useQuestsStore()
const router = useRouter()

useHead({
  title: 'Créer une quête - Quest Backoffice',
  meta: [
    { name: 'description', content: 'Formulaire de création d\'une nouvelle quête.' },
    { name: 'robots', content: 'noindex, nofollow' }
  ],
  htmlAttrs: { lang: 'fr' }
})

const handleSubmit = async (data: CreateQuestRequest) => {
  try {
    await questsStore.createQuest(data)
    router.push('/')
  } catch (e) {}
}

const handleCancel = () => router.push('/')
</script>

<template>
  <div>
    <header class="page-header">
      <NuxtLink to="/" class="back-link">← Retour à la liste</NuxtLink>
      <h1>Créer une quête</h1>
      <p>Remplissez le formulaire pour créer une nouvelle quête</p>
    </header>

    <QuestForm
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
</style>

