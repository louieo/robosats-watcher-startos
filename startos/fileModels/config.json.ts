import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

export const defaultWatcherConfig = {
  baseUrl: 'https://my-start9box.local:57710',
  network: 'mainnet',
  coordinators: ['temple', 'lake', 'moon', 'bazaar', 'freedomsats', 'alice'],
  robotToken: '',
  tokenSha256Base91: '',
  rejectUnauthorized: false,
  timeoutMs: 20000,
  listenHost: '0.0.0.0',
  listenPort: 8787,
}

export const watcherConfig = FileHelper.json(
  { base: sdk.volumes.main, subpath: 'config.json' },
  z.object({
    baseUrl: z.string(),
    network: z.string(),
    coordinators: z.array(z.string()),
    robotToken: z.string(),
    tokenSha256Base91: z.string(),
    rejectUnauthorized: z.boolean(),
    timeoutMs: z.number(),
    listenHost: z.string(),
    listenPort: z.number(),
  }),
)

export type WatcherConfig = typeof defaultWatcherConfig
