<script setup lang="ts">
import type { Quest, CreateQuestRequest } from '~/types'
import { DungeonType } from '~/types'

const props = defineProps<{
  quest?: Quest | null
  loading: boolean
  error: string | null
}>()

const emit = defineEmits<{
  submit: [data: CreateQuestRequest]
  cancel: []
}>()

const isEditing = computed(() => !!props.quest)

const form = reactive<CreateQuestRequest>({
  code: '',
  title: '',
  description: '',
  type: DungeonType.DungeonCompletion,
  targetCount: 1,
  isActive: true,
  startAt: '',
  endAt: '',
  reward: ''
})

watch(() => props.quest, (quest) => {
  if (quest) {
    form.code = quest.code
    form.title = quest.title
    form.description = quest.description
    form.type = quest.type
    form.targetCount = quest.targetCount
    form.isActive = quest.isActive
    form.startAt = quest.startAt?.split('T')[0] || ''
    form.endAt = quest.endAt?.split('T')[0] || ''
    form.reward = quest.reward
  }
}, { immediate: true })

const dungeonTypeOptions = [
  { value: DungeonType.DungeonCompletion, label: 'Complétion de donjon' },
  { value: DungeonType.BossFight, label: 'Combat de boss' },
  { value: DungeonType.Puzzle, label: 'Puzzle' },
  { value: DungeonType.Exploration, label: 'Exploration' }
]

const errors = reactive<Record<string, string>>({})

const validate = (): boolean => {
  Object.keys(errors).forEach(key => errors[key] = '')
  let isValid = true

  if (!form.code.trim()) { errors.code = 'Le code est requis'; isValid = false }
  if (!form.title.trim()) { errors.title = 'Le titre est requis'; isValid = false }
  if (form.targetCount < 1) { errors.targetCount = 'L\'objectif doit être au moins 1'; isValid = false }
  if (!form.startAt) { errors.startAt = 'La date de début est requise'; isValid = false }
  if (!form.endAt) { errors.endAt = 'La date de fin est requise'; isValid = false }
  if (form.startAt && form.endAt && form.startAt > form.endAt) { errors.endAt = 'La date de fin doit être après la date de début'; isValid = false }
  if (!form.reward.trim()) { errors.reward = 'La récompense est requise'; isValid = false }

  return isValid
}

const handleSubmit = () => {
  if (!validate()) return

  const data: CreateQuestRequest = {
    ...form,
    startAt: new Date(form.startAt).toISOString(),
    endAt: new Date(form.endAt).toISOString()
  }
  emit('submit', data)
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="form-card">
    <div v-if="props.error" class="alert alert-error" role="alert">
      {{ props.error }}
    </div>

    <div class="form-grid">
      <div class="form-group">
        <label for="code" class="label">Code <span class="required">*</span></label>
        <input id="code" v-model="form.code" type="text" placeholder="QUEST_001" :class="['input', { 'input-error': errors.code }]" />
        <span v-if="errors.code" class="error-text">{{ errors.code }}</span>
      </div>

      <div class="form-group">
        <label for="title" class="label">Titre <span class="required">*</span></label>
        <input id="title" v-model="form.title" type="text" placeholder="Titre de la quête" :class="['input', { 'input-error': errors.title }]" />
        <span v-if="errors.title" class="error-text">{{ errors.title }}</span>
      </div>

      <div class="form-group">
        <label for="type" class="label">Type</label>
        <select id="type" v-model.number="form.type" class="input">
          <option v-for="option in dungeonTypeOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </div>

      <div class="form-group">
        <label for="targetCount" class="label">Objectif <span class="required">*</span></label>
        <input id="targetCount" v-model.number="form.targetCount" type="number" min="1" :class="['input', { 'input-error': errors.targetCount }]" />
        <span v-if="errors.targetCount" class="error-text">{{ errors.targetCount }}</span>
      </div>

      <div class="form-group">
        <label for="startAt" class="label">Date de début <span class="required">*</span></label>
        <input id="startAt" v-model="form.startAt" type="date" :class="['input', { 'input-error': errors.startAt }]" />
        <span v-if="errors.startAt" class="error-text">{{ errors.startAt }}</span>
      </div>

      <div class="form-group">
        <label for="endAt" class="label">Date de fin <span class="required">*</span></label>
        <input id="endAt" v-model="form.endAt" type="date" :class="['input', { 'input-error': errors.endAt }]" />
        <span v-if="errors.endAt" class="error-text">{{ errors.endAt }}</span>
      </div>

      <div class="form-group">
        <label for="reward" class="label">Récompense <span class="required">*</span></label>
        <input id="reward" v-model="form.reward" type="text" placeholder="100 pièces d'or" :class="['input', { 'input-error': errors.reward }]" />
        <span v-if="errors.reward" class="error-text">{{ errors.reward }}</span>
      </div>

      <div class="form-group checkbox-group">
        <label class="checkbox-label">
          <input v-model="form.isActive" type="checkbox" class="checkbox" />
          <span>Quête active</span>
        </label>
      </div>
    </div>

    <div class="form-group full-width">
      <label for="description" class="label">Description</label>
      <textarea id="description" v-model="form.description" rows="4" placeholder="Description de la quête..." class="input textarea"></textarea>
    </div>

    <div class="form-actions">
      <button type="button" class="btn btn-secondary" @click="emit('cancel')">Annuler</button>
      <button type="submit" class="btn btn-primary" :disabled="props.loading">
        {{ props.loading ? 'Enregistrement...' : (isEditing ? 'Modifier' : 'Créer') }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.form-card {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 24px;

  .alert {
    padding: 16px;
    border-radius: var(--radius);
    margin-bottom: 20px;

    &.alert-error {
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.3);
      color: var(--color-danger);
    }
  }

  .form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 20px;
  }

  .form-group {
    display: flex;
    flex-direction: column;

    &.full-width {
      grid-column: 1 / -1;
    }

    &.checkbox-group {
      justify-content: center;
    }

    .label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--color-text);
      margin-bottom: 6px;

      .required {
        color: var(--color-danger);
      }
    }

    .input {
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

      &.input-error {
        border-color: var(--color-danger);
      }

      &.textarea {
        resize: vertical;
        min-height: 100px;
      }
    }

    .error-text {
      font-size: 0.75rem;
      color: var(--color-danger);
      margin-top: 4px;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      font-size: 0.875rem;
      font-weight: 500;

      .checkbox {
        width: 18px;
        height: 18px;
        accent-color: var(--color-primary);
      }
    }
  }

  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    padding-top: 20px;
    border-top: 1px solid var(--color-border);
    margin-top: 20px;

    .btn {
      padding: 10px 20px;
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

      &.btn-secondary {
        background: var(--color-bg);
        color: var(--color-text);
        border: 1px solid var(--color-border);
      }
    }
  }
}
</style>

