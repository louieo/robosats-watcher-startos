import { i18n } from './i18n'
import { sdk } from './sdk'
import { uiPort } from './utils'
import { defaultWatcherConfig, watcherConfig } from './fileModels/config.json'

export const main = sdk.setupMain(async ({ effects }) => {
  /**
   * ======================== Setup (optional) ========================
   *
   * In this section, we fetch any resources or run any desired preliminary commands.
   */
  console.info(i18n('Starting RoboSats Watcher'))

  const existingConfig = await watcherConfig.read().once()
  if (!existingConfig) {
    await watcherConfig.write(effects, defaultWatcherConfig, {
      allowWriteAfterConst: true,
    })
  }

  /**
   * ======================== Daemons ========================
   *
   * In this section, we create one or more daemons that define the service runtime.
   *
   * Each daemon defines its own health check, which can optionally be exposed to the user.
   */
  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: await sdk.SubContainer.of(
      effects,
      { imageId: 'robosats-watcher' },
      sdk.Mounts.of().mountVolume({
        volumeId: 'main',
        subpath: null,
        mountpoint: '/data',
        readonly: false,
      }),
      'robosats-watcher-sub',
    ),
    exec: {
      command: ['node', 'server.js'],
      env: {
        CONFIG_PATH: '/data/config.json',
        PORT: String(uiPort),
        LISTEN_HOST: '0.0.0.0',
      },
    },
    ready: {
      display: i18n('Watcher Endpoint'),
      fn: () =>
        sdk.healthCheck.checkPortListening(effects, uiPort, {
          successMessage: i18n('The watcher endpoint is ready'),
          errorMessage: i18n('The watcher endpoint is not ready'),
        }),
    },
    requires: [],
  })
})
