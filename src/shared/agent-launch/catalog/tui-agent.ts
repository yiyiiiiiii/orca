export type TuiAgent =
  | 'claude'
  | 'claude-agent-teams' // Claude Code Agent Teams via Orca native panes
  | 'codebuddy'
  | 'openclaude'
  | 'codex'
  | 'autohand'
  | 'opencode'
  | 'opencode2' // OpenCode 2 beta
  | 'mimo-code'
  | 'minimax-code' // MiniMax Code
  | 'pi' // Pi (pi.dev)
  | 'omp' // OMP (omp.sh)
  | 'qoder'
  | 'qoder-cn' // Qoder CLI China
  | 'gemini'
  | 'antigravity'
  | 'agy-2'
  | 'agy-3'
  | 'agy-paid-4'
  | 'agy-5'
  | 'agy-6'
  | 'agy-7'
  | 'agy-8'
  | 'aider'
  | 'goose'
  | 'amp'
  | 'kilo' // Kilocode
  | 'kiro'
  | 'crush' // Charm/Crush
  | 'aug' // Augment/Auggie
  | 'cline' // Cline
  | 'codebuff'
  | 'freebuff'
  | 'command-code'
  | 'continue'
  | 'cursor'
  | 'droid' // Factory Droid
  | 'kimi'
  | 'mistral-vibe'
  | 'qwen-code'
  | 'rovo' // Rovo Dev
  | 'hermes' // Hermes Agent
  | 'openclaw'
  | 'copilot'
  | 'grok'
  | 'devin'
  | 'ante' // Ante (Antigma Labs)
  | 'trae'
  | 'muse' // Muse (Meta `muse` CLI)
  | 'zcode' // ZCode (Z.ai `zcode` CLI)
  | 'prime-agent' // Prime Agent (Prime Intellect)
  | 'dsh' // DeepSeek Harness (`dsh`, launched through its `dsh-tui` terminal profile)
  | 'reasonix' // Reasonix (DeepSeek-native, `reasonix` CLI)
  | 'jcode'

export const AGY_WRAPPER_AGENTS = [
  'agy-2',
  'agy-3',
  'agy-paid-4',
  'agy-5',
  'agy-6',
  'agy-7',
  'agy-8'
] as const
export type AgyWrapperAgent = (typeof AGY_WRAPPER_AGENTS)[number]
