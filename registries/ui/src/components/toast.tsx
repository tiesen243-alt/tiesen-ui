'use client'

import type { ToastManagerAddOptions } from '@base-ui/react/toast'
import type { LucideIcon } from 'lucide-react'

import { Toast as ToastPrimitive } from '@base-ui/react/toast'
import {
  CircleCheckIcon,
  CircleExclamationPointIcon,
  CircleXIcon,
  InfoIcon,
  Loader2Icon,
  XIcon,
} from 'lucide-react'
import * as React from 'react'

import { cn } from '@/lib/utils'

type ToastPosition = `${'top' | 'bottom'}-${'left' | 'center' | 'right'}`
type ToastOptions = Omit<ToastManagerAddOptions<never>, 'title' | 'type'>

const toastManager = ToastPrimitive.createToastManager()

const icons: Partial<Record<string, LucideIcon>> = {
  loading: Loader2Icon,
  info: InfoIcon,
  warning: CircleExclamationPointIcon,
  success: CircleCheckIcon,
  error: CircleXIcon,
} as const

function ToastList({ position }: { position: ToastPosition }) {
  const { toasts } = ToastPrimitive.useToastManager()

  return toasts.map((toast) => {
    const Icon = toast.type ? icons[toast.type] : undefined

    return (
      <ToastPrimitive.Root
        key={toast.id}
        data-slot='toast'
        data-position={position}
        data-type={toast.type ?? 'default'}
        swipeDirection={
          [
            position.includes('top') && 'up',
            position.includes('bottom') && 'down',
            position.includes('left') && 'left',
            position.includes('right') && 'right',
          ].filter(Boolean) as never
        }
        toast={toast}
        className={cn(
          'group/toast z-[calc(1000-var(--toast-index))] [--gap:0.5rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))]',
          'absolute h-(--height) w-full rounded-md border bg-popover text-popover-foreground shadow-sm select-none [transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s,height_0.15s] data-expanded:h-(--toast-height)',
          "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] data-ending-style:opacity-0 data-limited:opacity-0",

          /* Global Base Transforms theo Top vs Bottom */
          'data-[position^=top]:transform-[translateX(calc(var(--toast-swipe-movement-x)+var(--x-offset,0px)))_translateY(calc(var(--toast-swipe-movement-y)+(var(--toast-index)*var(--peek))+(var(--shrink)*var(--height))))_scale(var(--scale))]',
          'data-[position^=bottom]:transform-[translateX(calc(var(--toast-swipe-movement-x)+var(--x-offset,0px)))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))]',

          'data-[position^=top]:top-0 data-[position^=top]:bottom-auto data-[position^=top]:origin-top',
          'data-[position^=bottom]:top-auto data-[position^=bottom]:bottom-0 data-[position^=bottom]:origin-bottom',
          'data-[position$=right]:right-0 data-[position$=right]:left-auto data-[position$=right]:mr-0',
          'data-[position$=left]:right-auto data-[position$=left]:left-0 data-[position$=left]:ml-0',

          /* Global Expanded Styles */
          'data-[position^=top]:data-expanded:transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)*-1))]',
          'data-[position^=bottom]:data-expanded:transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--offset-y)))]',

          /* Global Ending/Starting Styles */
          'data-[position^=top]:data-starting-style:transform-[translateY(-150%)]',
          'data-[position^=top]:[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:transform-[translateY(-150%)]',
          'data-[position^=bottom]:data-starting-style:transform-[translateY(150%)]',
          'data-[position^=bottom]:[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:transform-[translateY(150%)]',

          /* Global Swipe / Ending Directions */
          'data-[position^=top]:data-ending-style:transform-[translateY(calc(var(--toast-swipe-movement-y)-150%))]',
          'data-[position^=bottom]:data-ending-style:transform-[translateY(calc(var(--toast-swipe-movement-y)+150%))]',
          'data-[position$=left]:data-ending-style:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]',
          'data-[position$=right]:data-ending-style:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]'
        )}
      >
        <ToastPrimitive.Content
          data-slot='toast-content'
          className={cn(
            'flex items-center justify-between gap-2 overflow-hidden p-3',
            'group-data-[type=info]/toast:text-blue-600 dark:group-data-[type=info]/toast:text-blue-400',
            'group-data-[type=warning]/toast:text-yellow-600 dark:group-data-[type=warning]/toast:text-yellow-400',
            'group-data-[type=success]/toast:text-green-600 dark:group-data-[type=success]/toast:text-green-400',
            'group-data-[type=error]/toast:text-red-600 dark:group-data-[type=error]/toast:text-red-400',
            '[&:has([data-slot=toast-action])_[data-slot=toast-close]]:hidden [&:has([data-slot=toast-title])_[data-slot=toast-icon]]:mt-0.5 [&:has([data-slot=toast-title])_[data-slot=toast-icon]]:self-start'
          )}
        >
          {Icon && (
            <Icon
              data-slot='toast-icon'
              className='size-4 shrink-0 text-current group-data-[type=loading]/toast:animate-spin'
              aria-hidden='true'
            />
          )}

          <div
            data-slot='toast-content-container'
            className='flex flex-1 flex-col items-start gap-1'
          >
            <ToastPrimitive.Title
              data-slot='toast-title'
              className='text-sm leading-snug font-medium'
            />
            <ToastPrimitive.Description
              data-slot='toast-description'
              className='text-xs text-muted-foreground'
            />
          </div>

          <ToastPrimitive.Action
            data-slot='toast-action'
            className='inline-flex h-6 shrink-0 items-center justify-center self-center rounded-sm bg-transparent px-2 text-xs font-medium whitespace-nowrap transition-colors outline-none hover:bg-current/10'
          />

          <ToastPrimitive.Close
            data-slot='toast-close'
            className='inline-flex size-6 shrink-0 items-center justify-center rounded-sm transition-colors outline-none hover:bg-muted'
          >
            <XIcon className='size-3 text-muted-foreground' />
          </ToastPrimitive.Close>
        </ToastPrimitive.Content>
      </ToastPrimitive.Root>
    )
  })
}

function ToastProvider({
  position = 'bottom-right',
  children,
}: Readonly<{ position?: ToastPosition; children: React.ReactNode }>) {
  return (
    <ToastPrimitive.Provider toastManager={toastManager}>
      {children}

      <ToastPrimitive.Portal data-slot='toast-portal'>
        <ToastPrimitive.Viewport
          data-slot='toast-viewport'
          data-position={position}
          className={cn(
            'fixed z-9999 mx-auto w-[calc(100vw-var(--toast-inset)*2)] [--toast-inset:--spacing(4)] sm:w-90',
            'data-[position^=top]:top-(--toast-inset) data-[position^=top]:bottom-auto',
            'data-[position^=bottom]:top-auto data-[position^=bottom]:bottom-(--toast-inset)',
            'data-[position$=center]:inset-x-0 data-[position$=left]:left-(--toast-inset) data-[position$=right]:right-(--toast-inset)'
          )}
        >
          <ToastList position={position} />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  )
}

const toast = {
  ...toastManager,

  show: (title: string, opts: ToastOptions = {}) =>
    toastManager.add({ title, type: 'default', ...opts }),

  info: (title: string, opts: ToastOptions = {}) =>
    toastManager.add({ title, type: 'info', ...opts }),

  warn: (title: string, opts: ToastOptions = {}) =>
    toastManager.add({ title, type: 'warning', ...opts }),

  success: (title: string, opts: ToastOptions = {}) =>
    toastManager.add({ title, type: 'success', ...opts }),

  error: (title: string, opts: ToastOptions = {}) =>
    toastManager.add({ title, type: 'error', ...opts }),
}

export { ToastProvider, toast }
