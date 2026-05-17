import { sdk } from '../sdk'
import { defaultWatcherConfig, watcherConfig } from '../fileModels/config.json'

const { InputSpec, Value } = sdk

const coordinatorValues = {
  temple: 'Temple of Sats',
  lake: 'TheBigLake',
  moon: 'Over the Moon',
  bazaar: 'Libre Bazaar',
  freedomsats: 'FreedomSats',
  alice: 'Alice',
} as const

type Network = 'mainnet' | 'testnet'
type Coordinator = keyof typeof coordinatorValues

const defaultInput = {
  baseUrl: defaultWatcherConfig.baseUrl,
  network: defaultWatcherConfig.network as Network,
  coordinators: defaultWatcherConfig.coordinators as Coordinator[],
  robotToken: defaultWatcherConfig.robotToken,
  tokenSha256Base91: defaultWatcherConfig.tokenSha256Base91,
  rejectUnauthorized: defaultWatcherConfig.rejectUnauthorized,
  timeoutMs: defaultWatcherConfig.timeoutMs,
}

const inputSpec = InputSpec.of({
  baseUrl: Value.text({
    name: 'RoboSats Base URL',
    description:
      'The local StartOS RoboSats frontend URL. .local hostnames are resolved using mDNS inside the watcher.',
    required: true,
    default: defaultWatcherConfig.baseUrl,
    placeholder: 'https://my-start9box.local:57710',
    inputmode: 'url',
  }),
  network: Value.select({
    name: 'Network',
    description: 'The RoboSats coordinator network path to query.',
    default: 'mainnet',
    values: {
      mainnet: 'Mainnet',
      testnet: 'Testnet',
    },
  }),
  coordinators: Value.multiselect({
    name: 'Coordinators',
    description: 'Coordinators to check for this robot.',
    default: defaultInput.coordinators,
    values: coordinatorValues,
    minLength: 1,
  }),
  robotToken: Value.text({
    name: 'Robot Token',
    description:
      'Preferred. The watcher derives the RoboSats Base91 API token from this value.',
    required: false,
    default: '',
    masked: true,
  }),
  tokenSha256Base91: Value.text({
    name: 'Base91 API Token',
    description:
      'Optional fallback. Paste the 39 or 40 character API token from RoboSats DevTools if you do not want to store the robot token.',
    required: false,
    default: '',
    masked: true,
  }),
  rejectUnauthorized: Value.toggle({
    name: 'Verify TLS Certificates',
    description:
      'Disable this when your StartOS RoboSats URL uses a self-signed certificate.',
    default: false,
  }),
  timeoutMs: Value.number({
    name: 'Request Timeout',
    description: 'How long to wait for each coordinator API request.',
    required: true,
    default: defaultWatcherConfig.timeoutMs,
    integer: true,
    min: 1000,
    max: 120000,
    step: 1000,
    units: 'ms',
  }),
})

export const configure = sdk.Action.withInput(
  'configure',
  async () => ({
    name: 'Configure Watcher',
    description: 'Edit the RoboSats watcher settings.',
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  inputSpec,
  async () => {
    const current = await watcherConfig.read().once()
    if (!current) return defaultInput

    return {
      baseUrl: current.baseUrl,
      network: current.network as Network,
      coordinators: current.coordinators as Coordinator[],
      robotToken: current.robotToken,
      tokenSha256Base91: current.tokenSha256Base91,
      rejectUnauthorized: current.rejectUnauthorized,
      timeoutMs: current.timeoutMs,
    }
  },
  async ({ effects, input }) => {
    const robotToken = input.robotToken?.trim() ?? ''
    const tokenSha256Base91 = input.tokenSha256Base91?.trim() ?? ''

    if (!robotToken && !tokenSha256Base91) {
      throw new Error('Set either Robot Token or Base91 API Token.')
    }

    await watcherConfig.write(
      effects,
      {
        ...defaultWatcherConfig,
        baseUrl: input.baseUrl.replace(/\/+$/, ''),
        network: input.network,
        coordinators: input.coordinators,
        robotToken,
        tokenSha256Base91,
        rejectUnauthorized: input.rejectUnauthorized,
        timeoutMs: input.timeoutMs,
      },
      { allowWriteAfterConst: true },
    )

    return {
      version: '1',
      title: 'RoboSats Watcher Configured',
      message:
        'The watcher configuration was saved. Restart the service if it is already running.',
      result: null,
    }
  },
)
