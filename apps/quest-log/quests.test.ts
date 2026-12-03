import { describe, expect, it } from 'vitest'
import {
  addQuest,
  buryQuest,
  createQuest,
  filterQuests,
  questProgress,
  SEED_QUESTS,
  banishQuest,
  type Quest,
} from './lib/quests'

const q = (id: string, title = 'Test quest'): Quest => createQuest(title, 'Minor Haunting', id, 1)

describe('createQuest', () => {
  it('trims the title and starts active', () => {
    const quest = createQuest('  Sweep the attic  ', 'Poltergeist', 'x', 5)
    expect(quest.title).toBe('Sweep the attic')
    expect(quest.status).toBe('active')
    expect(quest.difficulty).toBe('Poltergeist')
  })
})

describe('addQuest', () => {
  it('appends a quest', () => {
    expect(addQuest([], q('a'))).toHaveLength(1)
  })
  it('ignores a blank title', () => {
    expect(addQuest([], createQuest('   ', 'Minor Haunting', 'a', 1))).toHaveLength(0)
  })
  it('ignores a duplicate id', () => {
    const one = addQuest([], q('a'))
    expect(addQuest(one, q('a', 'Different title'))).toHaveLength(1)
  })
})

describe('banishQuest', () => {
  it('banishes an active quest and restores a banished one', () => {
    const list = [q('a')]
    expect(banishQuest(list, 'a')[0].status).toBe('banished')
    expect(banishQuest(banishQuest(list, 'a'), 'a')[0].status).toBe('active')
  })
  it('leaves the list unchanged for an unknown id', () => {
    const list = [q('a')]
    expect(banishQuest(list, 'zzz')).toEqual(list)
  })
})

describe('buryQuest', () => {
  it('removes the quest by id', () => {
    expect(buryQuest([q('a'), q('b')], 'a')).toHaveLength(1)
  })
  it('leaves the list unchanged for an unknown id', () => {
    expect(buryQuest([q('a')], 'zzz')).toHaveLength(1)
  })
})

describe('filterQuests', () => {
  it('filters by status', () => {
    const list = banishQuest([q('a'), q('b')], 'a')
    expect(filterQuests(list, 'banished')).toHaveLength(1)
    expect(filterQuests(list, 'active')).toHaveLength(1)
    expect(filterQuests(list, 'all')).toHaveLength(2)
  })
})

describe('questProgress', () => {
  it('computes banished percentage', () => {
    expect(questProgress([q('a'), q('b'), q('c'), q('d')])).toEqual({ total: 4, banished: 0, pct: 0 })
    const two = banishQuest(banishQuest([q('a'), q('b'), q('c'), q('d')], 'a'), 'b')
    expect(questProgress(two)).toEqual({ total: 4, banished: 2, pct: 50 })
  })
  it('is 0% for an empty list (no division by zero)', () => {
    expect(questProgress([])).toEqual({ total: 0, banished: 0, pct: 0 })
  })
})

describe('seed quests', () => {
  it('ships 4 quests with 1 already banished', () => {
    expect(SEED_QUESTS).toHaveLength(4)
    expect(questProgress(SEED_QUESTS)).toEqual({ total: 4, banished: 1, pct: 25 })
  })
})
