'use client'

import { toast } from '@tiesen/ui/components/toast'
import { Button } from '@tiesen/ui/shadcn/button'

const variants = [
  {
    label: 'Default',
    action: () => toast.show('Default notification'),
  },
  {
    label: 'Info',
    action: () =>
      toast.info('New update available', {
        description: 'A new version is ready to install.',
      }),
  },
  {
    label: 'Warning',
    action: () =>
      toast.warn('Storage almost full', {
        description: 'You are running out of available storage.',
      }),
  },
  {
    label: 'Success',
    action: () =>
      toast.success('Changes saved', {
        description: 'Your changes have been saved successfully.',
      }),
  },
  {
    label: 'Error',
    action: () =>
      toast.error('Something went wrong', {
        description: 'Please try again later.',
      }),
  },
] as const

function simulateUpload(shouldFail = false) {
  // oxlint-disable-next-line promise/avoid-new
  return new Promise<void>((resolve, reject) => {
    window.setTimeout(() => {
      if (shouldFail) reject(new Error('Upload failed'))
      else resolve()
    }, 2500)
  })
}

export default function ToastShowcase() {
  const startUpload = (shouldFail = false) => {
    void toast
      .promise(simulateUpload(shouldFail), {
        loading: 'Uploading file...',
        success: 'Upload completed',
        error: 'Upload failed',
      })
      .catch(() => undefined)
  }

  const showStack = () => {
    variants.forEach(({ action }, index) => {
      window.setTimeout(action, index * 150)
    })
  }

  return (
    <div className='flex w-full flex-col gap-8 p-4'>
      {/* Variants */}
      <section className='flex flex-col gap-3'>
        <div>
          <h2 className='text-lg font-semibold'>Variants</h2>
          <p className='text-sm text-muted-foreground'>
            Different toast types and appearances.
          </p>
        </div>

        <div className='flex flex-wrap gap-2'>
          {variants.map(({ label, action }) => (
            <Button key={label} onClick={action}>
              {label}
            </Button>
          ))}
        </div>
      </section>

      {/* Action */}
      <section className='flex flex-col gap-3'>
        <div>
          <h2 className='text-lg font-semibold'>Actions</h2>
          <p className='text-sm text-muted-foreground'>
            Toasts with optional actions and close buttons.
          </p>
        </div>

        <div className='flex flex-wrap gap-2'>
          <Button
            onClick={() =>
              toast.info('Item archived', {
                description: 'The item has been moved to archive.',
                actionProps: {
                  children: 'Undo',
                  onClick: () => toast.success('Item restored'),
                },
              })
            }
          >
            With action
          </Button>

          <Button
            variant='outline'
            onClick={() =>
              toast.info('Item archived', {
                description: 'The item has been moved to archive.',
              })
            }
          >
            Without action
          </Button>
        </div>
      </section>

      {/* Loading */}
      <section className='flex flex-col gap-3'>
        <div>
          <h2 className='text-lg font-semibold'>Loading</h2>
          <p className='text-sm text-muted-foreground'>
            Loading indicators and asynchronous operations.
          </p>
        </div>

        <div className='flex flex-wrap gap-2'>
          <Button onClick={() => startUpload()}>Simulate success</Button>

          <Button variant='outline' onClick={() => startUpload(true)}>
            Simulate failure
          </Button>

          <Button
            variant='outline'
            onClick={() =>
              toast.add({
                title: 'Processing...',
                description: 'Please wait while we process your request.',
                type: 'loading',
                timeout: 3000,
              })
            }
          >
            Loading state
          </Button>
        </div>
      </section>

      {/* Stacking */}
      <section className='flex flex-col gap-3'>
        <div>
          <h2 className='text-lg font-semibold'>Stacking</h2>
          <p className='text-sm text-muted-foreground'>
            Multiple notifications displayed simultaneously.
          </p>
        </div>

        <div className='flex flex-wrap gap-2'>
          <Button onClick={showStack}>Show multiple toasts</Button>

          <Button
            variant='outline'
            onClick={() => {
              for (let i = 1; i <= 5; i++) {
                window.setTimeout(
                  () => toast.show(`Notification #${i}`),
                  i * 100
                )
              }
            }}
          >
            Show numbered toasts
          </Button>
        </div>
      </section>
    </div>
  )
}
