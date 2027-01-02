import type { RegistryItem } from 'shadcn/schema'

import { getBaseUrl } from '@tiesen/lib'

export default [
  {
    name: 'native-accordion',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-icon.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/accordion.tsx',
      },
    ],
  },
  {
    name: 'native-alert-dialog',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-button.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/alert-dialog.tsx',
      },
    ],
  },
  {
    name: 'native-avatar',
    type: 'registry:ui',
    registryDependencies: [`${getBaseUrl()}/r/native-typography.json`],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/avatar.tsx',
      },
    ],
  },
  {
    name: 'native-badge',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-icon.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/badge.tsx',
      },
    ],
  },
  {
    name: 'native-bottom-sheet',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-button.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/bottom-sheet.tsx',
      },
    ],
  },
  {
    name: 'native-button',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-icon.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/button.tsx',
      },
    ],
  },
  {
    name: 'native-card',
    type: 'registry:ui',
    registryDependencies: [`${getBaseUrl()}/r/native-typography.json`],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/card.tsx',
      },
    ],
  },
  {
    name: 'native-checkbox',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-icon.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/checkbox.tsx',
      },
    ],
  },
  {
    name: 'native-date-picker',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/lib-date-fns.json`,
      `${getBaseUrl()}/r/native-bottom-sheet.json`,
      `${getBaseUrl()}/r/native-button.json`,
      `${getBaseUrl()}/r/native-icon.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/date-picker.tsx',
      },
    ],
  },
  {
    name: 'native-fab-menu',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-fab.json`,
      `${getBaseUrl()}/r/native-icon.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/fab-menu.tsx',
      },
    ],
  },
  {
    name: 'native-fab',
    type: 'registry:ui',
    registryDependencies: [`${getBaseUrl()}/r/native-icon.json`],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/fab.tsx',
      },
    ],
  },
  {
    name: 'native-field',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-separator.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/field.tsx',
      },
    ],
  },
  {
    name: 'native-icon',
    type: 'registry:ui',
    registryDependencies: [`${getBaseUrl()}/r/native-typography.json`],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/icon.tsx',
      },
    ],
  },
  {
    name: 'native-input',
    type: 'registry:ui',
    registryDependencies: [`${getBaseUrl()}/r/native-typography.json`],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/input.tsx',
      },
    ],
  },
  {
    name: 'native-portal',
    type: 'registry:ui',
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/portal.tsx',
      },
    ],
  },
  {
    name: 'native-radio-group',
    type: 'registry:ui',
    registryDependencies: [`${getBaseUrl()}/r/native-typography.json`],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/radio-group.tsx',
      },
    ],
  },
  {
    name: 'native-select',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-bottom-sheet.json`,
      `${getBaseUrl()}/r/native-button.json`,
      `${getBaseUrl()}/r/native-icon.json`,
      `${getBaseUrl()}/r/native-separator.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/select.tsx',
      },
    ],
  },
  {
    name: 'native-separator',
    type: 'registry:ui',
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/separator.tsx',
      },
    ],
  },
  {
    name: 'native-switch',
    type: 'registry:ui',
    registryDependencies: [`${getBaseUrl()}/r/native-typography.json`],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/switch.tsx',
      },
    ],
  },
  {
    name: 'native-toast',
    type: 'registry:ui',
    registryDependencies: [
      `${getBaseUrl()}/r/native-icon.json`,
      `${getBaseUrl()}/r/native-portal.json`,
      `${getBaseUrl()}/r/native-typography.json`,
    ],
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/toast.tsx',
      },
    ],
  },
  {
    name: 'native-typography',
    type: 'registry:ui',
    files: [
      {
        type: 'registry:ui',
        path: '../../registries/native/src/components/typography.tsx',
      },
    ],
  },
] satisfies RegistryItem[]
