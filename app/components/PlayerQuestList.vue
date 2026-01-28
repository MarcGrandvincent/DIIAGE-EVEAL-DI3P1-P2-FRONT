<script setup lang="ts">
import type { PlayerQuest } from '~/types'
import { QuestStatus } from '~/types'

const props = defineProps<{
  playerQuests: PlayerQuest[]
  loading: boolean
}>()

const statusLabels: Record<QuestStatus, string> = {
  [QuestStatus.NotStarted]: 'Non démarrée',
  [QuestStatus.InProgress]: 'En cours',
  [QuestStatus.Completed]: 'Terminée',
  [QuestStatus.Claimed]: 'Réclamée'
}

const statusClasses: Record<QuestStatus, string> = {
  [QuestStatus.NotStarted]: 'badge-gray',
  [QuestStatus.InProgress]: 'badge-blue',
  [QuestStatus.Completed]: 'badge-green',
  [QuestStatus.Claimed]: 'badge-purple'
}

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getProgressPercent = (pq: PlayerQuest): number => {
  if (!pq.quest?.targetCount) return 0
  return Math.min(100, Math.round((pq.progressCount / pq.quest.targetCount) * 100))
}
</script>

<template>
  <div class="list-container">
    <div v-if="loading" class="empty-state">
      Chargement des quêtes du joueur...
    </div>

    <div v-else-if="playerQuests.length === 0" class="empty-state">
      Aucune quête assignée à ce joueur.
    </div>

    <ul v-else class="quest-list">
      <li v-for="pq in playerQuests" :key="pq.questId" class="quest-item">
        <div class="quest-info">
          <div class="quest-header">
            <h3 class="quest-title">{{ pq.quest?.title || 'Quête inconnue' }}</h3>
            <span :class="['badge', statusClasses[pq.status]]">
              {{ statusLabels[pq.status] }}
            </span>
          </div>
          <p class="quest-code">{{ pq.quest?.code || '-' }}</p>
        </div>

        <div class="progress-section">
          <div class="progress-header">
            <span>Progression</span>
            <span class="progress-count">{{ pq.progressCount }} / {{ pq.quest?.targetCount || '?' }}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: `${getProgressPercent(pq)}%` }"></div>
          </div>
        </div>

        <div class="date-section">
          <span class="date-label">Mis à jour</span>
          <span class="date-value">{{ formatDate(pq.updatedAt) }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.list-container {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;

  .empty-state {
    padding: 48px;
    text-align: center;
    color: var(--color-text-muted);
  }

  .quest-list {
    list-style: none;

    .quest-item {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 20px;
      padding: 16px 20px;
      border-bottom: 1px solid var(--color-border);
      transition: background 0.2s;

      &:hover {
        background: var(--color-bg);
      }

      &:last-child {
        border-bottom: none;
      }

      .quest-info {
        flex: 1;
        min-width: 200px;

        .quest-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 4px;

          .quest-title {
            font-size: 1rem;
            font-weight: 600;
            color: var(--color-text);
          }
        }

        .quest-code {
          font-size: 0.8rem;
          font-family: monospace;
          color: var(--color-text-muted);
        }
      }

      .progress-section {
        width: 180px;

        .progress-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          margin-bottom: 6px;

          .progress-count {
            font-weight: 600;
            color: var(--color-text);
          }
        }

        .progress-bar {
          height: 8px;
          background: var(--color-border);
          border-radius: 4px;
          overflow: hidden;

          .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #00dc82 0%, #00b368 100%);
            border-radius: 4px;
            transition: width 0.3s ease;
          }
        }
      }

      .date-section {
        text-align: right;
        min-width: 140px;

        .date-label {
          display: block;
          font-size: 0.7rem;
          color: var(--color-text-muted);
          margin-bottom: 2px;
        }

        .date-value {
          font-size: 0.8rem;
          color: var(--color-text);
        }
      }
    }
  }
}

.badge {
  display: inline-block;
  padding: 4px 10px;
  font-size: 0.7rem;
  font-weight: 600;
  border-radius: 20px;

  &.badge-gray {
    background: rgba(107, 114, 128, 0.15);
    color: #6b7280;
  }

  &.badge-blue {
    background: rgba(59, 130, 246, 0.15);
    color: #2563eb;
  }

  &.badge-green {
    background: rgba(34, 197, 94, 0.15);
    color: #16a34a;
  }

  &.badge-purple {
    background: rgba(139, 92, 246, 0.15);
    color: #7c3aed;
  }
}
</style>

