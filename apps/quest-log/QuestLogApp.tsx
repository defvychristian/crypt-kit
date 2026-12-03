import { useEffect, useState } from 'react'
import {
  EmptyCrypt,
  FogModal,
  Ghost,
  GhostButton,
  HauntedBadge,
  HauntedCard,
  CursedInput,
  CursedSelect,
  SpiritMeter,
} from '../../kit'
import {
  addQuest,
  buryQuest,
  createQuest,
  DIFFICULTIES,
  filterQuests,
  questProgress,
  SEED_QUESTS,
  banishQuest,
  type Difficulty,
  type Quest,
  type QuestFilter,
} from './lib/quests'

const STORAGE_KEY = 'crypt-kit-quests'

const DIFFICULTY_TONE: Record<Difficulty, 'blue' | 'amber' | 'pink'> = {
  'Minor Haunting': 'blue',
  Poltergeist: 'amber',
  'Full Possession': 'pink',
}

function loadQuests(): Quest[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_QUESTS
    const parsed = JSON.parse(raw) as Quest[]
    if (!Array.isArray(parsed)) return SEED_QUESTS
    return parsed
  } catch {
    return SEED_QUESTS
  }
}

/** App 1 — Quest Log: a haunted task manager built entirely on Crypt Kit. */
export default function QuestLogApp() {
  const [quests, setQuests] = useState<Quest[]>(loadQuests)
  const [filter, setFilter] = useState<QuestFilter>('all')
  const [title, setTitle] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty>('Minor Haunting')
  const [buryTarget, setBuryTarget] = useState<Quest | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quests))
    } catch {
      // Storage full or unavailable — the app still works in memory.
    }
  }, [quests])

  const progress = questProgress(quests)
  const visible = filterQuests(quests, filter)
  const counts = {
    all: quests.length,
    active: quests.filter((q) => q.status === 'active').length,
    banished: progress.banished,
  }

  const submitQuest = () => {
    const quest = createQuest(title, difficulty, `q-${Date.now()}`, Date.now())
    const next = addQuest(quests, quest)
    if (next !== quests) {
      setQuests(next)
      setTitle('')
    }
  }

  return (
    <div className="app-page">
      <header className="app-hero">
        <Ghost tone="pink" size={64} label="Quest Log ghost" float />
        <div>
          <h1>Quest Log</h1>
          <p className="app-hero__sub">
            Your chores, haunted. Summon a quest, banish it when it is done — and bury
            the ones that refuse to die.
          </p>
        </div>
      </header>

      <div className="app-panel">
        <SpiritMeter
          value={progress.pct}
          label="Banishing progress"
          text={`${progress.banished} of ${progress.total} banished`}
        />
      </div>

      <form
        className="app-form"
        onSubmit={(e) => {
          e.preventDefault()
          submitQuest()
        }}
      >
        <CursedInput
          label="New quest"
          placeholder="e.g. Feed the vampire plants"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <CursedSelect
          label="Difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
        >
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </CursedSelect>
        <div className="app-form__btn">
          <GhostButton type="submit" disabled={!title.trim()}>
            Summon quest
          </GhostButton>
        </div>
      </form>

      <div className="app-filters" role="group" aria-label="Filter quests">
        {(['all', 'active', 'banished'] as QuestFilter[]).map((f) => (
          <GhostButton
            key={f}
            small
            variant={filter === f ? 'primary' : 'ghost'}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? `All (${counts.all})` : f === 'active' ? `Active (${counts.active})` : `Banished (${counts.banished})`}
          </GhostButton>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyCrypt
          title={quests.length === 0 ? 'The crypt is empty' : 'No quests here'}
          message={
            quests.length === 0
              ? 'Summon your first quest above and the haunting begins.'
              : 'Try another filter — the ghosts are hiding elsewhere.'
          }
        />
      ) : (
        <div className="app-list">
          {visible.map((quest) => {
            const banished = quest.status === 'banished'
            return (
              <HauntedCard
                key={quest.id}
                title={quest.title}
                sub={quest.difficulty}
                footer={
                  <>
                    <GhostButton
                      small
                      variant={banished ? 'ghost' : 'primary'}
                      onClick={() => setQuests(banishQuest(quests, quest.id))}
                    >
                      {banished ? 'Restore quest' : 'Banish it'}
                    </GhostButton>
                    <GhostButton small variant="danger" onClick={() => setBuryTarget(quest)}>
                      Bury
                    </GhostButton>
                  </>
                }
              >
                <div className="quest-row">
                  <Ghost
                    tone={banished ? 'green' : DIFFICULTY_TONE[quest.difficulty]}
                    size={40}
                    label={banished ? 'Banished ghost' : 'Quest ghost'}
                  />
                  <HauntedBadge tone={banished ? 'banished' : 'cursed'}>
                    {banished ? 'Banished' : 'Haunting'}
                  </HauntedBadge>
                </div>
              </HauntedCard>
            )
          })}
        </div>
      )}

      <FogModal
        open={buryTarget !== null}
        onClose={() => setBuryTarget(null)}
        title="Bury this quest?"
        actions={
          <>
            <GhostButton variant="ghost" onClick={() => setBuryTarget(null)}>
              Keep it
            </GhostButton>
            <GhostButton
              variant="danger"
              onClick={() => {
                if (buryTarget) setQuests(buryQuest(quests, buryTarget.id))
                setBuryTarget(null)
              }}
            >
              Bury forever
            </GhostButton>
          </>
        }
      >
        <p>
          “{buryTarget?.title}” will be buried six feet under and removed from the log.
          This cannot be undone.
        </p>
      </FogModal>
    </div>
  )
}
