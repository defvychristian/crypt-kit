/**
 * Quest Log — pure quest logic. No DOM, no storage, no I/O.
 * The React app owns persistence (localStorage) and IDs; this module only
 * transforms quest lists, so it runs identically in the browser and in tests.
 */

export type Difficulty = 'Minor Haunting' | 'Poltergeist' | 'Full Possession'
export type QuestStatus = 'active' | 'banished'
export type QuestFilter = 'all' | 'active' | 'banished'

export interface Quest {
  id: string
  title: string
  difficulty: Difficulty
  status: QuestStatus
  createdAt: number
}

export const DIFFICULTIES: Difficulty[] = ['Minor Haunting', 'Poltergeist', 'Full Possession']

export const SEED_QUESTS: Quest[] = [
  { id: 'q-cobwebs', title: 'Sweep the cobwebs from the attic', difficulty: 'Minor Haunting', status: 'active', createdAt: 1 },
  { id: 'q-mirror', title: 'Convince the ghost in the mirror to stop waving', difficulty: 'Poltergeist', status: 'active', createdAt: 2 },
  { id: 'q-plants', title: 'Water the carnivorous plants', difficulty: 'Minor Haunting', status: 'active', createdAt: 3 },
  { id: 'q-router', title: 'Exorcise the Wi-Fi router', difficulty: 'Full Possession', status: 'banished', createdAt: 4 },
]

export function createQuest(title: string, difficulty: Difficulty, id: string, createdAt: number): Quest {
  return { id, title: title.trim(), difficulty, status: 'active', createdAt }
}

/** Adds a quest. Blank titles are ignored (returns the list unchanged). */
export function addQuest(quests: Quest[], quest: Quest): Quest[] {
  if (!quest.title) return quests
  if (quests.some((q) => q.id === quest.id)) return quests
  return [...quests, quest]
}

/** Banishes an active quest, or restores a banished one. Unknown id = no change. */
export function banishQuest(quests: Quest[], id: string): Quest[] {
  return quests.map((q) =>
    q.id === id ? { ...q, status: q.status === 'active' ? 'banished' : 'active' } : q,
  )
}

/** Buries (deletes) a quest. Unknown id = no change. */
export function buryQuest(quests: Quest[], id: string): Quest[] {
  return quests.filter((q) => q.id !== id)
}

export function filterQuests(quests: Quest[], filter: QuestFilter): Quest[] {
  if (filter === 'all') return quests
  return quests.filter((q) => q.status === filter)
}

export function questProgress(quests: Quest[]): { total: number; banished: number; pct: number } {
  const total = quests.length
  const banished = quests.filter((q) => q.status === 'banished').length
  return { total, banished, pct: total === 0 ? 0 : Math.round((banished / total) * 100) }
}
