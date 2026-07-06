import { execSync } from 'child_process'

export function getLastCommitDate(): string {
  try {
    return execSync('git log -1 --format=%cs', { encoding: 'utf-8' }).trim()
  } catch {
    return 'unknown'
  }
}
