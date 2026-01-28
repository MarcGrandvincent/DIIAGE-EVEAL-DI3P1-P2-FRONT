import type { DungeonType } from './enums'

export interface Quest {
  id: number
  code: string
  title: string
  description: string
  type: DungeonType
  targetCount: number
  isActive: boolean
  startAt: string
  endAt: string
  reward: string
}

export interface CreateQuestRequest {
  code: string
  title: string
  description: string
  type: DungeonType
  targetCount: number
  isActive: boolean
  startAt: string
  endAt: string
  reward: string
}

export interface UpdateQuestRequest {
  code: string
  title: string
  description: string
  type: DungeonType
  targetCount: number
  isActive: boolean
  startAt: string
  endAt: string
  reward: string
}

