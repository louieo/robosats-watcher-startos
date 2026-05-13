import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'robosats-watcher',
  title: 'RoboSats Watcher',
  license: 'MIT',
  packageRepo: 'https://github.com/local/robosats-watcher-startos',
  upstreamRepo: 'https://github.com/RoboSats/robosats',
  marketingUrl: 'https://robosats.com/',
  donationUrl: null,
  docsUrls: ['https://github.com/RoboSats/robosats'],
  description: { short, long },
  volumes: ['main'],
  images: {
    'robosats-watcher': {
      source: {
        dockerBuild: {
          dockerfile: 'app/Dockerfile',
          workdir: '.',
        },
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
  alerts: {
    install: null,
    update: null,
    uninstall: null,
    restore: null,
    start: null,
    stop: null,
  },
  dependencies: {},
})
