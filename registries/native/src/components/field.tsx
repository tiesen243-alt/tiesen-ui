import type { VariantProps } from 'cva'

import { cva } from 'cva'
import * as React from 'react'
import { View } from 'react-native'

import { Separator } from '@/components/ui/separator'
import { Typography, TypographyContext } from '@/components/ui/typography'
import { cn } from '@/lib/utils'

interface FieldContextValue {
  disabled: boolean
  invalid: boolean
}

const FieldContext = React.createContext<FieldContextValue>({
  disabled: false,
  invalid: false,
})

interface FieldSetProps extends React.ComponentProps<typeof View> {
  disabled?: boolean
}

function FieldSet({
  className,
  disabled = false,
  accessibilityState,
  ...props
}: FieldSetProps) {
  const contextValue = React.useMemo(
    () => ({ disabled, invalid: false }),
    [disabled]
  )

  return (
    <FieldContext value={contextValue}>
      <View
        data-slot='field-set'
        pointerEvents={disabled ? 'none' : undefined}
        accessibilityState={{
          ...accessibilityState,
          ...(disabled ? { disabled: true } : {}),
        }}
        className={cn('gap-4', disabled && 'opacity-50', className)}
        {...props}
      />
    </FieldContext>
  )
}

interface FieldLegendProps extends Omit<
  React.ComponentProps<typeof Typography>,
  'variant'
> {
  variant?: 'legend' | 'label'
}

function FieldLegend({
  className,
  variant = 'legend',
  ...props
}: FieldLegendProps) {
  return (
    <Typography
      data-slot='field-legend'
      variant={variant === 'label' ? 'titleSmall' : 'titleMedium'}
      accessibilityRole='header'
      className={cn(
        'mb-1.5',
        variant === 'label' ? 'text-sm' : 'text-base',
        className
      )}
      {...props}
    />
  )
}

function FieldGroup({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='field-group'
      className={cn('w-full gap-5', className)}
      {...props}
    />
  )
}

const fieldVariants = cva({
  base: 'w-full gap-2',
  variants: {
    orientation: {
      vertical: 'flex-col',
      horizontal: 'flex-row items-center',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
})

interface FieldProps
  extends
    React.ComponentProps<typeof View>,
    VariantProps<typeof fieldVariants> {
  disabled?: boolean
  invalid?: boolean
}

function Field({
  className,
  orientation = 'vertical',
  invalid = false,
  disabled,
  accessibilityState,
  ...props
}: FieldProps) {
  const parentContext = React.use(FieldContext)
  const isDisabled = disabled ?? parentContext.disabled
  const contextValue = React.useMemo(
    () => ({ disabled: isDisabled, invalid }),
    [isDisabled, invalid]
  )

  return (
    <FieldContext value={contextValue}>
      <View
        data-slot='field'
        pointerEvents={disabled ? 'none' : undefined}
        accessibilityState={{
          ...accessibilityState,
          ...(isDisabled ? { disabled: true } : {}),
          ...(invalid ? { invalid: true } : {}),
        }}
        className={cn(
          fieldVariants({ orientation }),
          disabled && !parentContext.disabled && 'opacity-50',
          className
        )}
        {...props}
      />
    </FieldContext>
  )
}

function FieldContent({
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  return (
    <View
      data-slot='field-content'
      className={cn('flex-1 gap-0.5', className)}
      {...props}
    />
  )
}

function FieldLabel({
  className,
  variant = 'labelLarge',
  ...props
}: React.ComponentProps<typeof Typography>) {
  const { invalid } = React.use(FieldContext)

  return (
    <Typography
      data-slot='field-label'
      variant={variant}
      className={cn('leading-snug', invalid && 'text-destructive', className)}
      {...props}
    />
  )
}

function FieldTitle({
  className,
  children,
  ...props
}: React.ComponentProps<typeof View>) {
  const { invalid } = React.use(FieldContext)

  return (
    <View
      data-slot='field-title'
      className={cn('flex-row items-center gap-2', className)}
      {...props}
    >
      <TypographyContext
        value={cn('text-sm font-medium', invalid && 'text-destructive')}
      >
        {children}
      </TypographyContext>
    </View>
  )
}

function FieldDescription({
  className,
  variant = 'bodySmall',
  ...props
}: React.ComponentProps<typeof Typography>) {
  return (
    <Typography
      data-slot='field-description'
      variant={variant}
      className={cn('leading-normal text-muted-foreground', className)}
      {...props}
    />
  )
}

function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<typeof View>) {
  if (!children) {
    return (
      <View
        data-slot='field-separator'
        className={cn('py-1', className)}
        {...props}
      >
        <Separator />
      </View>
    )
  }

  return (
    <View
      data-slot='field-separator'
      className={cn('flex-row items-center gap-3', className)}
      {...props}
    >
      <Separator className='flex-1' />
      {typeof children === 'string' || typeof children === 'number' ? (
        <Typography variant='bodySmall' className='text-muted-foreground'>
          {children}
        </Typography>
      ) : (
        children
      )}
      <Separator className='flex-1' />
    </View>
  )
}

interface FieldErrorProps extends React.ComponentProps<typeof View> {
  errors?: ({ message?: string } | undefined)[]
}

function FieldError({
  className,
  children,
  errors,
  ...props
}: FieldErrorProps) {
  const content = React.useMemo(() => {
    if (children) {
      if (typeof children === 'string' || typeof children === 'number') {
        return (
          <Typography variant='bodySmall' className='text-destructive'>
            {children}
          </Typography>
        )
      }
      return children
    }

    if (!errors?.length) return null

    const uniqueErrors = [
      ...new Map(
        errors
          .filter((error): error is { message: string } =>
            Boolean(error?.message)
          )
          .map((error) => [error.message, error])
      ).values(),
    ]

    if (uniqueErrors.length === 0) return null
    if (uniqueErrors.length === 1) {
      return (
        <Typography variant='bodySmall' className='text-destructive'>
          {uniqueErrors[0]?.message}
        </Typography>
      )
    }

    return (
      <View className='gap-1'>
        {uniqueErrors.map((error) => (
          <View key={error.message} className='flex-row items-start gap-2'>
            <Typography variant='bodySmall' className='text-destructive'>
              •
            </Typography>
            <Typography variant='bodySmall' className='flex-1 text-destructive'>
              {error.message}
            </Typography>
          </View>
        ))}
      </View>
    )
  }, [children, errors])

  if (!content) return null

  return (
    <View
      data-slot='field-error'
      accessibilityRole='alert'
      accessibilityLiveRegion='polite'
      className={cn(className)}
      {...props}
    >
      {content}
    </View>
  )
}

export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  fieldVariants,
}
