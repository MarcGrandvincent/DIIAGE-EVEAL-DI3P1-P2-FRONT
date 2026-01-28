<script setup lang="ts">
import type { Quest } from '~/types'
import { DungeonType } from '~/types'

const props = defineProps<{
  quests: Quest[]
  loading: boolean
}>()

const emit = defineEmits<{
  edit: [id: number]
  delete: [id: number]
  toggleActive: [id: number]
}>()

const dungeonTypeLabels: Record<DungeonType, string> = {
  [DungeonType.DungeonCompletion]: 'Complétion',
  [DungeonType.BossFight]: 'Boss',
  [DungeonType.Puzzle]: 'Puzzle',
  [DungeonType.Exploration]: 'Exploration'
}

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}
</script>

<template>
  <div class="table-container">
    <div v-if="loading" class="empty-state">
      Chargement des quêtes...
    </div>

    <div v-else-if="quests.length === 0" class="empty-state">
      Aucune quête trouvée.
    </div>

    <table v-else class="table">
      <thead>
        <tr>
          <th>Code</th>
          <th>Titre</th>
          <th>Type</th>
          <th>Statut</th>
          <th>Objectif</th>
          <th>Période</th>
          <th class="actions-col">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="quest in quests" :key="quest.id">
          <td class="code">{{ quest.code }}</td>
          <td>{{ quest.title }}</td>
          <td>{{ dungeonTypeLabels[quest.type] }}</td>
          <td>
            <span :class="['badge', quest.isActive ? 'badge-success' : 'badge-danger']">
              {{ quest.isActive ? 'Active' : 'Inactive' }}
            </span>
          </td>
          <td class="center">{{ quest.targetCount }}</td>
          <td>{{ formatDate(quest.startAt) }} - {{ formatDate(quest.endAt) }}</td>
          <td class="actions">
            <button class="btn btn-secondary" @click="emit('edit', quest.id)">
              Éditer
            </button>
            <button
              :class="['btn', quest.isActive ? 'btn-warning' : 'btn-success']"
              @click="emit('toggleActive', quest.id)"
            >
              {{ quest.isActive ? 'Désactiver' : 'Activer' }}
            </button>
            <button class="btn btn-danger" @click="emit('delete', quest.id)">
              Supprimer
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table-container {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;

  .empty-state {
    padding: 48px;
    text-align: center;
    color: var(--color-text-muted);
  }
}

.table {
  width: 100%;
  border-collapse: collapse;

  th {
    background: var(--color-bg);
    padding: 12px 16px;
    text-align: left;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-text-muted);
    border-bottom: 1px solid var(--color-border);

    &.actions-col {
      text-align: right;
    }
  }

  td {
    padding: 12px 16px;
    border-bottom: 1px solid var(--color-border);
    font-size: 0.875rem;

    &.code {
      font-family: monospace;
      font-weight: 500;
    }

    &.center {
      text-align: center;
    }

    &.actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
  }

  tbody tr {
    &:hover {
      background: var(--color-bg);
    }

    &:last-child td {
      border-bottom: none;
    }
  }
}

.badge {
  display: inline-block;
  padding: 4px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 20px;

  &.badge-success {
    background: rgba(34, 197, 94, 0.15);
    color: #16a34a;
  }

  &.badge-danger {
    background: rgba(239, 68, 68, 0.15);
    color: #dc2626;
  }
}

.btn {
  padding: 6px 12px;
  font-size: 0.75rem;
  font-weight: 500;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;

  &:hover {
    opacity: 0.85;
  }

  &:active {
    transform: scale(0.98);
  }

  &.btn-secondary {
    background: var(--color-bg);
    color: var(--color-text);
    border: 1px solid var(--color-border);
  }

  &.btn-success {
    background: var(--color-success);
    color: white;
  }

  &.btn-warning {
    background: var(--color-warning);
    color: white;
  }

  &.btn-danger {
    background: var(--color-danger);
    color: white;
  }
}
</style>

