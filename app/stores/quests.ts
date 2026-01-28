import { defineStore } from 'pinia'
import type { Quest, CreateQuestRequest, UpdateQuestRequest } from '~/types'

interface QuestsState {
  quests: Quest[]
  currentQuest: Quest | null
  loading: boolean
  error: string | null
  filterActiveOnly: boolean
  searchQuery: string
}

export const useQuestsStore = defineStore('quests', {
  state: (): QuestsState => ({
    quests: [],
    currentQuest: null,
    loading: false,
    error: null,
    filterActiveOnly: false,
    searchQuery: ''
  }),

  getters: {
    filteredQuests: (state): Quest[] => {
      let result = state.quests

      if (state.filterActiveOnly) {
        result = result.filter(q => q.isActive)
      }

      if (state.searchQuery.trim()) {
        const query = state.searchQuery.toLowerCase()
        result = result.filter(q =>
          q.code.toLowerCase().includes(query) ||
          q.title.toLowerCase().includes(query)
        )
      }

      return result
    }
  },

  actions: {
    async fetchQuests() {
      this.loading = true
      this.error = null
      try {
        const api = useApi()
        this.quests = await api.getQuests()
        return this.quests
      } catch (e: any) {
        this.error = e.message || 'Erreur lors du chargement des quêtes'
        return []
      } finally {
        this.loading = false
      }
    },

    async fetchQuest(id: number) {
      this.loading = true
      this.error = null
      try {
        const api = useApi()
        this.currentQuest = await api.getQuest(id)
        return this.currentQuest
      } catch (e: any) {
        this.error = e.message || 'Erreur lors du chargement de la quête'
        return null
      } finally {
        this.loading = false
      }
    },

    async createQuest(data: CreateQuestRequest) {
      this.loading = true
      this.error = null
      try {
        const api = useApi()
        const quest = await api.createQuest(data)
        this.quests.push(quest)
        return quest
      } catch (e: any) {
        this.error = e.message || 'Erreur lors de la création'
        throw e
      } finally {
        this.loading = false
      }
    },

    async updateQuest(id: number, data: UpdateQuestRequest) {
      this.loading = true
      this.error = null
      try {
        const api = useApi()
        const quest = await api.updateQuest(id, data)
        const index = this.quests.findIndex(q => q.id === id)
        if (index !== -1) {
          this.quests[index] = quest
        }
        this.currentQuest = quest
        return quest
      } catch (e: any) {
        this.error = e.message || 'Erreur lors de la mise à jour'
        throw e
      } finally {
        this.loading = false
      }
    },

    async deleteQuest(id: number) {
      this.loading = true
      this.error = null
      try {
        const api = useApi()
        await api.deleteQuest(id)
        this.quests = this.quests.filter(q => q.id !== id)
      } catch (e: any) {
        this.error = e.message || 'Erreur lors de la suppression'
        throw e
      } finally {
        this.loading = false
      }
    },

    async toggleActive(id: number) {
      const quest = this.quests.find(q => q.id === id)
      if (!quest) return

      const data: UpdateQuestRequest = {
        ...quest,
        isActive: !quest.isActive
      }
      await this.updateQuest(id, data)
    },

    setFilterActiveOnly(value: boolean) {
      this.filterActiveOnly = value
    },

    setSearchQuery(value: string) {
      this.searchQuery = value
    }
  }
})

