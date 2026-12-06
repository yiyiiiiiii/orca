import { join } from 'node:path'
import type { TuiAgent } from '../../shared/agent-launch/catalog/tui-agent'
import type { AcpLaunchSpec } from '../acp/launch/acp-launch-contract'
import { directoryAccountBinding } from '../acp/launch/acp-account-binding'
import { ANTIGRAVITY_AGY_LAUNCH_SPEC } from './antigravity-acp-launch-spec'
import { agySessionModelDiscovery } from './agy-session-model-discovery'
import { antigravityUserHome } from './antigravity-chat-user-skills'
import {
  antigravityOwnPermissionGrantsFullAccess,
  resolveAntigravityUserLaunchArgs
} from './antigravity-cli-settings'

/** Build an isolated ACP launch spec for an agy wrapper script (e.g. agy-2, agy-paid-4). */
export function createAntigravityWrapperLaunchSpec(
  agent: TuiAgent,
  command: string,
  profileName: string
): AcpLaunchSpec {
  const profileHome = (env: Readonly<Record<string, string | undefined>>) =>
    env.ANTIGRAVITY_PROFILE_DIR || join(antigravityUserHome(env), '.gemini-profiles', profileName)
  return {
    ...ANTIGRAVITY_AGY_LAUNCH_SPEC,
    agent,
    command,
    ignoreAgentCommandSetting: undefined,
    launchGate: undefined,
    env: { ...ANTIGRAVITY_AGY_LAUNCH_SPEC.env, SSH_TTY: '1' },
    userLaunchArgs: (tokens, env, cwd) =>
      resolveAntigravityUserLaunchArgs(tokens, profileHome(env), process.platform, cwd),
    ownPermissionGrantsFullAccess: (env) => {
      const home = profileHome(env)
      return antigravityOwnPermissionGrantsFullAccess({ ...env, HOME: home, USERPROFILE: home })
    },
    modelDiscovery: agySessionModelDiscovery((env) => join(profileHome(env), '.gemini')),
    account: directoryAccountBinding('ANTIGRAVITY_PROFILE_DIR', (homePath) =>
      join(homePath, '.gemini-profiles', profileName)
    )
  }
}
