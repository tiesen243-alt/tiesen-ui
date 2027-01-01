import type { ConfigContext, ExpoConfig } from 'expo/config'

import ExpoSplashScreen from 'expo-splash-screen/plugin'

import { name, version } from './package.json' with { type: 'json' }

const appName = /^@(?<appName>[^/]+)\//u.exec(name)?.groups?.appName ?? ''

export default ({ config }: ConfigContext) =>
  ({
    ...config,
    name: appName,
    slug: appName,
    scheme: appName,
    version,
    icon: './assets/icon-light.png',

    orientation: 'portrait',
    userInterfaceStyle: 'automatic',
    updates: {
      fallbackToCacheTimeout: 0,
    },

    extra: {
      eas: {
        projectId: 'c5ddc3ba-b525-4db9-9af7-56ba43fa6a93',
      },
    },

    android: {
      package: `com.${appName}.mobile`,
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        monochromeImage: './assets/adaptive-icon-monochrome.png',
        backgroundColor: '#FFFFFF',
      },
      predictiveBackGestureEnabled: true,
    },

    ios: {
      bundleIdentifier: `com.${appName}.mobile`,
      icon: {
        light: './assets/icon-light.png',
        dark: './assets/icon-dark.png',
        tinted: './assets/icon-tinted.png',
      },
      supportsTablet: true,
    },

    plugins: [
      'expo-router',
      'expo-secure-store',
      ExpoSplashScreen({
        backgroundColor: '#FFFFFF',
        image: './assets/icon-light.png',
        imageWidth: 80,
        dark: {
          backgroundColor: '#000000',
          image: './assets/icon-dark.png',
        },
      }),
    ],

    experiments: {
      reactCompiler: true,
      tsconfigPaths: true,
      typedRoutes: true,
    },
  }) satisfies ExpoConfig
