import {
  ANTIGRAVITY_EFFORT_FLAGS,
  ANTIGRAVITY_MODEL_FLAGS
} from '../../agent-session/options/catalog-providers/agent-session-option-catalog-antigravity'
import { COPILOT_EFFORT_LEVELS } from '../../agent-session/options/catalog-providers/agent-session-option-catalog-copilot'
import { PI_THINKING_LEVELS } from '../../agent-session/options/reconciliation/structured-agent-session-effective-effort'
import type { TuiAgent } from '../catalog/tui-agent'

export type ExtraAgentArgKind = 'model' | 'effort' | 'repeatable'

export type ExtraAgentArgOption = {
  kind: ExtraAgentArgKind
  aliases: readonly string[]
  /** Accepts only values with this prefix, e.g. Codex's `-c model_reasoning_effort=`. */
  valuePrefix?: string
  /** Accepts only these values. */
  values?: readonly string[]
  /** The CLI reads only `--flag value`, so `--flag=value` is split. */
  separateValue?: true
}

const MODEL_OPTION = { kind: 'model', aliases: ['--model'] } as const
const MODEL_OR_M_OPTION = { kind: 'model', aliases: ['-m', '--model'] } as const

const ANTIGRAVITY_EXTRA_ARG_OPTIONS = [
  { kind: 'model', aliases: ANTIGRAVITY_MODEL_FLAGS },
  { kind: 'effort', aliases: ANTIGRAVITY_EFFORT_FLAGS }
] as const satisfies readonly ExtraAgentArgOption[]

// Allowlist paired-client extras so they cannot alter permissions or Orca-owned prompt/resume/cwd/print/config/MCP flags.
const EXTRA_AGENT_ARG_OPTIONS: Partial<Record<TuiAgent, readonly ExtraAgentArgOption[]>> = {
  claude: [
    MODEL_OPTION,
    { kind: 'effort', aliases: ['--effort'] },
    { kind: 'repeatable', aliases: ['--add-dir'] }
  ],
  codex: [
    MODEL_OR_M_OPTION,
    { kind: 'effort', aliases: ['-c', '--config'], valuePrefix: 'model_reasoning_effort=' }
  ],
  codebuddy: [MODEL_OPTION, { kind: 'effort', aliases: ['--effort'] }],
  copilot: [
    MODEL_OPTION,
    { kind: 'effort', aliases: ['--reasoning-effort'], values: COPILOT_EFFORT_LEVELS },
    { kind: 'repeatable', aliases: ['--context'], values: ['default', 'long_context'] }
  ],
  // Cursor composes effort into the model id, so only the model is a flag.
  cursor: [MODEL_OR_M_OPTION],
  grok: [MODEL_OR_M_OPTION, { kind: 'effort', aliases: ['--effort', '--reasoning-effort'] }],
  omp: [MODEL_OPTION],
  pi: [
    { ...MODEL_OPTION, separateValue: true },
    { kind: 'effort', aliases: ['--thinking'], values: PI_THINKING_LEVELS, separateValue: true }
  ]
}

export function extraAgentArgOptions(agent: TuiAgent): readonly ExtraAgentArgOption[] | undefined {
  return agent === 'antigravity' || agent.startsWith('agy-')
    ? ANTIGRAVITY_EXTRA_ARG_OPTIONS
    : EXTRA_AGENT_ARG_OPTIONS[agent]
}
