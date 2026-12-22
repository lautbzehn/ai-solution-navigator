import { useEffect, useState } from 'react'
import { Check, ChevronDown, Lock, LockOpen } from 'lucide-react'
import { PHASES, phaseFor, stageDef, STAGES, stageOrder } from '@/config'
import type { GateResult } from '@/domain/gates'
import type { PhaseDef, StageId } from '@/domain/types'
import { cn } from '@/lib/cn'
import { pluralize } from '@/lib/format'
import { HoverCard } from '../ui/Tooltip'

type NodeState = 'complete' | 'current' | 'future'

const stateOfStage = (stage: StageId, current: StageId): NodeState =>
  stageOrder(stage) < stageOrder(current) ? 'complete' : stage === current ? 'current' : 'future'

const stateOfPhase = (phase: PhaseDef, current: StageId): NodeState => {
  const at = PHASES.indexOf(phaseFor(current))
  const i = PHASES.indexOf(phase)
  return i < at ? 'complete' : i === at ? 'current' : 'future'
}

/** The lifecycle, always visible: three phases, with the one in progress open
    to show its stages. Any phase can be opened, one at a time. The next gate
    shows whether it is open. Side by side on wide screens, stacked on phones. */
export function LifecycleRail({
  current,
  progress,
  gate,
  selected,
  onSelect,
  className,
}: {
  current: StageId
  progress: Record<StageId, number>
  gate?: GateResult
  selected?: StageId
  onSelect: (stage: StageId) => void
  className?: string
}) {
  const [open, setOpen] = useState(phaseFor(current).id)
  // Follow the solution when it moves on to the next stage.
  useEffect(() => setOpen(phaseFor(current).id), [current])

  return (
    <ol className={cn('flex flex-col gap-2 lg:flex-row lg:items-stretch', className)} aria-label="Lifecycle phases">
      {PHASES.map((phase) => (
        <PhasePanel
          key={phase.id}
          phase={phase}
          current={current}
          progress={progress}
          gate={gate}
          selected={selected}
          open={open === phase.id}
          onOpen={() => setOpen(phase.id)}
          onSelect={onSelect}
        />
      ))}
    </ol>
  )
}

function PhasePanel({ phase, current, progress, gate, selected, open, onOpen, onSelect }: {
  phase: PhaseDef
  current: StageId
  progress: Record<StageId, number>
  gate?: GateResult
  selected?: StageId
  open: boolean
  onOpen: () => void
  onSelect: (stage: StageId) => void
}) {
  const state = stateOfPhase(phase, current)
  const status = state === 'complete' ? 'Complete' : state === 'current' ? `${stageDef(current).name} · ${phase.stages.indexOf(current) + 1} of ${phase.stages.length}` : 'Not started'
  return (
    <li className={cn('min-w-0 rounded-2xl bg-surface ring-1 transition-[flex-grow] duration-200', state === 'current' ? 'ring-accent-line' : 'ring-border', open ? 'lg:flex-[3.2]' : 'lg:flex-1')}>
      <button
        type="button"
        onClick={onOpen}
        aria-expanded={open}
        aria-label={`${phase.name} phase: ${status}`}
        className={cn('flex w-full flex-col gap-2 rounded-2xl px-4 py-3 text-left', !open && 'h-full transition-colors hover:bg-surface-2')}
      >
        <span className="flex w-full items-center gap-2">
          <span className={cn('text-[14px] font-semibold', state === 'future' ? 'text-fg-muted' : 'text-fg')}>{phase.name}</span>
          <span className={cn('truncate text-[12px]', state === 'complete' ? 'text-success-fg' : state === 'current' ? 'text-accent-fg' : 'text-fg-subtle')}>{status}</span>
          {!open && <ChevronDown className="ml-auto size-3.5 shrink-0 text-fg-subtle lg:-rotate-90" aria-hidden />}
        </span>
        {!open && (
          <>
            <PhaseSegments phase={phase} current={current} />
            <span className="hidden text-[12px] leading-snug text-fg-subtle lg:block">{phase.summary}</span>
          </>
        )}
      </button>
      {open && (
        <ol className="flex flex-col gap-1 px-2 pb-2 sm:flex-row" aria-label={`${phase.name} stages`}>
          {phase.stages.map((id) => (
            <StageNode key={id} stage={id} state={stateOfStage(id, current)} pct={progress[id] ?? 0} gate={id === current && gate && !gate.isFinal ? gate : undefined} selected={selected === id} onSelect={onSelect} />
          ))}
        </ol>
      )}
    </li>
  )
}

function StageNode({ stage, state, pct, gate, selected, onSelect }: { stage: StageId; state: NodeState; pct: number; gate?: GateResult; selected: boolean; onSelect: (s: StageId) => void }) {
  const def = stageDef(stage)
  return (
    <li className="relative min-w-0 flex-1">
      <button
        type="button"
        onClick={() => onSelect(stage)}
        aria-pressed={selected}
        aria-current={state === 'current' ? 'step' : undefined}
        aria-label={`${def.name}: ${state === 'complete' ? 'complete' : state === 'current' ? `current stage, ${pct}% complete` : 'not started'}`}
        className={cn(
          'flex h-full w-full flex-col gap-2 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface-2',
          state === 'current' && 'bg-accent-soft ring-1 ring-accent-line hover:bg-accent-soft',
          selected && (state === 'current' ? 'ring-2' : 'bg-surface-2 ring-1 ring-border-strong'),
        )}
      >
        <span className={cn('flex w-full items-center gap-2', gate && 'pr-8')}>
          <span
            className={cn(
              'grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold',
              state === 'complete' && 'bg-success-soft text-success ring-1 ring-success/30',
              state === 'current' && 'pulse-ring bg-accent text-white',
              state === 'future' && 'text-fg-subtle ring-1 ring-border-strong',
            )}
            aria-hidden
          >
            {state === 'complete' ? <Check className="size-3" strokeWidth={3} /> : stageOrder(stage) + 1}
          </span>
          <span className={cn('text-[13px] font-medium', state === 'current' ? 'text-fg' : 'text-fg-muted')}>{def.name}</span>
        </span>
        <span className="h-1 w-full overflow-hidden rounded-full bg-surface-3">
          <span
            className={cn('block h-full rounded-full transition-[width] duration-700 ease-out', state === 'complete' ? 'bg-success/70' : state === 'current' ? 'bg-accent' : 'bg-fg-faint')}
            style={{ width: `${state === 'complete' ? 100 : pct}%` }}
          />
        </span>
        <span className={cn('text-[12px] tabular', state === 'current' ? 'text-accent-fg' : state === 'complete' ? 'text-success-fg' : 'text-fg-subtle')}>
          {state === 'complete' ? 'Complete' : state === 'current' ? `Current · ${pct}%` : pct > 0 ? `${pct}% early work` : 'Not started'}
        </span>
      </button>
      {gate && (
        <span className="absolute top-2 right-2.5">
          <HoverCard
            label={gate.canAdvance ? 'Gate open' : `Gate blocked: ${gate.unmet.length} requirements remaining`}
            side="bottom"
            width={260}
            triggerClassName={cn('grid size-6 place-items-center rounded-md ring-1', gate.canAdvance ? 'bg-success-soft text-success ring-success/40' : 'bg-warning-soft text-warning ring-warning/40')}
            trigger={gate.canAdvance ? <LockOpen className="size-3" strokeWidth={2.5} /> : <Lock className="size-3" strokeWidth={2.5} />}
          >
            <p className="mb-1 font-semibold text-fg">{gate.gate?.name ?? 'Stage gate'}</p>
            {gate.canAdvance ? (
              <p>All {gate.criteria.length} requirements are met. {gate.needsDecision ? 'The gate review can be requested.' : 'No formal decision is needed at this risk tier.'}</p>
            ) : (
              <p>{pluralize(gate.unmet.length, 'requirement')} still {gate.unmet.length === 1 ? 'blocks' : 'block'} advancement: {gate.unmet.slice(0, 3).map((u) => u.label).join(', ')}{gate.unmet.length > 3 ? '…' : '.'}</p>
            )}
          </HoverCard>
        </span>
      )}
    </li>
  )
}

/** One bar per stage in the phase. */
function PhaseSegments({ phase, current }: { phase: PhaseDef; current: StageId }) {
  return (
    <span className="flex w-full gap-[3px]" aria-hidden>
      {phase.stages.map((s) => {
        const state = stateOfStage(s, current)
        return <span key={s} className={cn('h-1.5 flex-1 rounded-full', state === 'complete' ? 'bg-success/60' : state === 'current' ? 'bg-accent' : 'bg-surface-3')} />
      })}
    </span>
  )
}

/** Mini lifecycle for rows and cards: a bar per stage, grouped into the three phases. */
export function MiniLifecycle({ current, className }: { current: StageId; className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)} role="img" aria-label={`${phaseFor(current).name} phase, stage ${stageOrder(current) + 1} of ${STAGES.length}: ${stageDef(current).name}`}>
      {PHASES.map((p) => (
        <span key={p.id} className="min-w-0" style={{ flex: p.stages.length }}>
          <PhaseSegments phase={p} current={current} />
        </span>
      ))}
    </div>
  )
}
