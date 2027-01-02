'use client'

import { useState } from 'react'

export function Copyright() {
  // oxlint-disable-next-line react/hook-use-state
  const [year] = useState(() => new Date().getFullYear())

  return (
    <p className='py-4 text-center text-xs leading-7 tracking-wide text-muted-foreground'>
      ©{year}{' '}
      <a
        href='https://tiesen.id.vn'
        target='_blank'
        rel='noopener noreferrer'
        className='hover:underline'
      >
        tiesen243
      </a>
      . All Rights Reserved.
    </p>
  )
}
