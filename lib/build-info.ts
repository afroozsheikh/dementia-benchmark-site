import { execSync } from 'child_process'

export function getLastCommitDate(): string {
  try {
    return execSync('git log -1 --format=%cs', { encoding: 'utf-8' }).trim()
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
}
