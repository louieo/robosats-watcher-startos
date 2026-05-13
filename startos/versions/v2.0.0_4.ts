import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const v_2_0_0_4 = VersionInfo.of({
  version: '0.0.1:1',
  releaseNotes: {
    en_US: 'Initial RoboSats Watcher package',
    es_ES: 'Initial RoboSats Watcher package',
    de_DE: 'Initial RoboSats Watcher package',
    pl_PL: 'Initial RoboSats Watcher package',
    fr_FR: 'Initial RoboSats Watcher package',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
