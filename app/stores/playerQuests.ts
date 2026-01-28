import { defineStore } from 'pinia'
import type { PlayerQuest } from '~/types'

interface PlayerQuestsState {
  playerQuests: PlayerQuest[]
  loading: boolean
  error: string | null
  currentPlayerId: string | null
}

export const usePlayerQuestsStore = defineStore('playerQuests', {
  state: (): PlayerQuestsState => ({
    playerQuests: [],
    loading: false,
    error: null,
    currentPlayerId: null
  }),

  getters: {
    questsByStatus: (state) => {
      return (status: number) => state.playerQuests.filter(pq => pq.status === status)
    }
  },

  actions: {
    async fetchPlayerQuests(playerId: string) {
      this.loading = true
      this.error = null
      this.currentPlayerId = playerId
      try {
        const api = useApi()
        this.playerQuests = await api.getPlayerQuests(playerId)
        return this.playerQuests
      } catch (e: any) {
        this.error = e.message || 'Erreur lors du chargement des quêtes du joueur'
        return []
      } finally {
        this.loading = false
      }
    }
  }
})

