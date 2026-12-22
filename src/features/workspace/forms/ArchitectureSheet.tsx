import { useEffect } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { Sheet } from '@/components/ui/Dialog'
import { Field, Select, Textarea } from '@/components/ui/Field'
import { useStore } from '@/data/store'
import { ARCHITECTURE_CHOICES, architectureGaps, architectureIsAgreed, architectureNotes, cleanArchitecture } from '@/domain/architecture'
import type { ArchitectureRecord } from '@/domain/types'
import { useForm } from '@/lib/useForm'
import { useWorkspace } from '../context'
import { toastRefusal, withImpact } from '../feedback'

type Values = Pick<ArchitectureRecord, keyof ArchitectureRecord>

/** Records the four architecture choices and the trade-off. Any part can be left open until the Design gate. */
export function ArchitectureSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { solution } = useWorkspace().insight.bundle
  const updateSolution = useStore((s) => s.updateSolution)
  const from = (): ArchitectureRecord => ({ tradeoff: '', ...solution.architecture })
  const { values: v, set, reset } = useForm<Values>(from())

  useEffect(() => {
    if (open) reset(from())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const submit = () => {
    const architecture = cleanArchitecture(v)
    if (!toastRefusal(withImpact(solution.id, () => updateSolution(solution.id, { architecture })))) return
    const gaps = architectureGaps(architecture)
    toast.success('Architecture record saved', { description: gaps.length ? `Still open: ${gaps.join(', ')}.` : 'Every choice and the trade-off are recorded.' })
    onOpenChange(false)
  }

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      width={600}
      title="Architecture record"
      description={architectureIsAgreed(solution) ? 'Design is approved, so a new choice is logged as a change that needs approval.' : 'Four choices and the trade-off you accepted. The Design gate needs all five.'}
      footer={<><Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button><Button variant="primary" onClick={submit}>Save record</Button></>}
    >
      <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); submit() }} noValidate>
        {ARCHITECTURE_CHOICES.map((c) => (
          <Field key={c.key} label={c.label} hint={v[c.key] && (c.options as Record<string, { hint: string }>)[v[c.key]!]?.hint}>
            {(p) => (
              <Select {...p} value={v[c.key] ?? ''} onChange={(e) => set(c.key, (e.target.value || undefined) as never)}>
                <option value="">Not decided yet</option>
                {Object.entries(c.options).map(([id, o]) => <option key={id} value={id}>{o.label}</option>)}
              </Select>
            )}
          </Field>
        ))}
        <Field label="Trade-off accepted" hint="What you gave up, and the risk that remains.">{(p) => <Textarea {...p} rows={3} value={v.tradeoff} onChange={(e) => set('tradeoff', e.target.value)} />}</Field>
        {architectureNotes({ riskTier: solution.riskTier, architecture: v }).map((n) => <p key={n} className="text-[12.5px] text-warning-fg">{n}</p>)}
      </form>
    </Sheet>
  )
}
