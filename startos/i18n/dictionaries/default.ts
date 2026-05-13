export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting RoboSats Watcher': 0,
  'Watcher Endpoint': 1,
  'The watcher endpoint is ready': 2,
  'The watcher endpoint is not ready': 3,

  // interfaces.ts
  'Watcher Status': 4,
  'The status endpoint for RoboSats Watcher': 5,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
