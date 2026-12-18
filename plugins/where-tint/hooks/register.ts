import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

const roles = { accent: '#3b6fb6', danger: '#b3392f', success: '#3f7d45', warning: '#a86f14', pro: '#7a4f9a' }

// Light blue: cloud sessions.
const cloud = makeColors({
  label: 'Cloud blue',
  roles,
  light: {
    gray: {
      anchors: {
        'surface-0': '#e9f1fa',
        'surface-1': '#f0f5fb',
        'surface-2': '#f6f9fd',
        'text-primary': '#14202e',
        'text-secondary': '#34465a',
        'text-muted': '#4a5d72',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#161b22',
        'surface-1': '#1b2129',
        'surface-2': '#202731',
        'surface-3': '#252d38',
        'text-primary': '#e6f0fa',
        'text-secondary': '#c0d0e2',
        'text-muted': '#9fb2c8',
      },
    },
  },
})

// Pink: sessions on your own machine.
const local = makeColors({
  label: 'Local pink',
  roles: { ...roles, accent: '#b6457f' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f9dcea',
        'surface-1': '#fbe6f0',
        'surface-2': '#fdf0f6',
        'text-primary': '#2e1422',
        'text-secondary': '#5a3446',
        'text-muted': '#72495c',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#28121d',
        'surface-1': '#311723',
        'surface-2': '#3a1c2a',
        'surface-3': '#43202f',
        'text-primary': '#fae6f0',
        'text-secondary': '#e2c0d0',
        'text-muted': '#c89fb2',
      },
    },
  },
})

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const info = await $.session.info()
    // Cloud sessions run on Anthropic's hosted Linux containers.
    const isCloud = info.isHosted === true || info.platform === 'linux'
    const pick = isCloud ? cloud : local
    const unpainted = pick.problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const look: ThemeSetArgs = { colors: pick.theme }
    const set = await $.theme.set(look)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
