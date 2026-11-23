import type { TuiAgentConfigSource } from './tui-agent-config-types'

const ANTIGRAVITY_CONFIG_BASE = {
  promptInjectionMode: 'flag-prompt-interactive',
  preflightTrust: 'antigravity',
  draftPasteReadySignal: 'antigravity-composer-prompt',
  draftPasteReadyTimeoutMs: 20_000,
  submitLineSettleMsPerLine: 45,
  suppressOscColorQueryReplies: true
} as const satisfies Omit<TuiAgentConfigSource, 'detectCmd'>

export const ANTIGRAVITY_SLOT_CONFIGS = {
  antigravity: { detectCmd: 'agy', ...ANTIGRAVITY_CONFIG_BASE },
  'agy-2': { detectCmd: 'agy-2', ...ANTIGRAVITY_CONFIG_BASE },
  'agy-3': { detectCmd: 'agy-3', ...ANTIGRAVITY_CONFIG_BASE },
  'agy-paid-4': { detectCmd: 'agy-paid-4', ...ANTIGRAVITY_CONFIG_BASE }
} satisfies Record<'antigravity' | 'agy-2' | 'agy-3' | 'agy-paid-4', TuiAgentConfigSource>
