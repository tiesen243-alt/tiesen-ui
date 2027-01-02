import type { StandardSchemaV1 } from '@tiesen/lib/standard-schema'

import * as React from 'react'

interface FormError {
  message: string | null
  issues?: StandardSchemaV1.Issue[]
}

class ValidationError extends Error {
  public constructor(
    public readonly issues: readonly StandardSchemaV1.Issue[]
  ) {
    super('Validation failed')
    this.name = 'ValidationError'
  }
}

type OnChangeParam<TValue> =
  | React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  | TValue

interface FormFieldProps<TName extends keyof TValues, TValues> {
  name: TName
  render: (props: {
    field: {
      id: string
      name: TName
      value: TValues[TName]
      onChange: (params: OnChangeParam<TValues[TName]>) => void
      onBlur: () => void
      form: string
      'aria-describedby': string
      'aria-invalid': boolean
    }
    meta: {
      descriptionId: string
      errorId: string
      errors: StandardSchemaV1.Issue[]
      isPending: boolean
    }
  }) => React.ReactNode
}

type FormFieldComponent<TValues> = <TName extends keyof TValues>(
  props: FormFieldProps<TName, TValues>
) => React.ReactNode

interface FormSnapshot<TValues, TData, TError extends FormError> {
  values: TValues
  data: TData | null
  error: TError | null
  isPending: boolean
}

interface FormStore<TValues, TData, TError extends FormError> {
  getSnapshot: () => FormSnapshot<TValues, TData, TError>
  subscribe: (listener: () => void) => () => void
  update: (
    updater: (
      snapshot: FormSnapshot<TValues, TData, TError>
    ) => FormSnapshot<TValues, TData, TError>
  ) => void
}

function createFormStore<TValues, TData, TError extends FormError>(
  initialValues: TValues
): FormStore<TValues, TData, TError> {
  let snapshot: FormSnapshot<TValues, TData, TError> = {
    values: initialValues,
    data: null,
    error: null,
    isPending: false,
  }

  const listeners = new Set<() => void>()

  return {
    getSnapshot: () => snapshot,

    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },

    update: (updater) => {
      const nextSnapshot = updater(snapshot)

      if (Object.is(snapshot, nextSnapshot)) return

      snapshot = nextSnapshot
      listeners.forEach((listener) => listener())
    },
  }
}

function isIssueForField(issue: StandardSchemaV1.Issue, name: string) {
  if (!issue.path || issue.path.length === 0) return false
  const [firstPath] = issue.path

  if (typeof firstPath === 'object' && 'key' in firstPath)
    return firstPath.key === name
  return firstPath === name
}

function extractError(errors: readonly StandardSchemaV1.Issue[], name: string) {
  return errors.filter((issue) => isIssueForField(issue, name))
}

interface FormFieldInternalProps<
  TName extends keyof TValues,
  TValues,
  TData,
  TError extends FormError,
> extends FormFieldProps<TName, TValues> {
  formId: string
  store: FormStore<TValues, TData, TError>
  validate: (values: TValues) => Promise<TValues>
}

function FormField<
  TName extends keyof TValues,
  TValues,
  TData,
  TError extends FormError,
>({
  name,
  render,
  formId,
  store,
  validate,
}: FormFieldInternalProps<TName, TValues, TData, TError>) {
  const id = React.useId()

  const snapshot = React.useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot
  )

  const value = snapshot.values[name]
  const errors = extractError(snapshot.error?.issues ?? [], name as string)

  const onChange = React.useCallback(
    (param: OnChangeParam<TValues[TName]>) => {
      if (param === null) return

      let newValue: TValues[TName]

      if (typeof param === 'object' && 'target' in param) {
        const target = param.target as HTMLInputElement

        if (target.type === 'checkbox') {
          newValue = target.checked as TValues[TName]
        } else if (target.type === 'number') {
          newValue = (
            Number.isNaN(target.valueAsNumber) ? 0 : target.valueAsNumber
          ) as TValues[TName]
        } else {
          newValue = target.value as TValues[TName]
        }
      } else {
        newValue = param
      }

      store.update((current) => {
        const issues = current.error?.issues?.filter(
          (issue) => !isIssueForField(issue, name as string)
        )

        return {
          ...current,
          values: {
            ...current.values,
            [name]: newValue,
          },
          error:
            current.error && issues
              ? {
                  ...current.error,
                  issues,
                }
              : current.error,
        }
      })
    },
    [name, store]
  )

  const onBlur = React.useCallback(() => {
    const validateField = async () => {
      try {
        const result = await validate({
          ...store.getSnapshot().values,
          [name]: value,
        })

        store.update((current) => ({
          ...current,
          values: {
            ...current.values,
            [name]: result[name],
          },
        }))
      } catch (error) {
        if (!(error instanceof ValidationError)) return

        store.update((current) => ({
          ...current,
          error: {
            message: error.message,
            issues: [...error.issues],
          } as TError,
        }))
      }
    }

    void validateField()
  }, [name, value, store, validate])

  const meta = {
    descriptionId: `form-${formId}-field-${id}-description`,
    errorId: `form-${formId}-field-${id}-error`,
    errors,
    isPending: snapshot.isPending,
  }

  return render({
    field: {
      id: `form-${formId}-field-${id}`,
      name,
      value,
      onChange,
      onBlur,
      form: `form-${formId}`,
      'aria-describedby':
        errors.length > 0
          ? `${meta.descriptionId} ${meta.errorId}`
          : meta.descriptionId,
      'aria-invalid': errors.length > 0,
    },
    meta,
  })
}

export function useForm<
  TValues,
  TData,
  TError extends FormError,
  TResults extends StandardSchemaV1.Result<TValues>,
>(props: {
  defaultValues: TValues
  schema?:
    | StandardSchemaV1
    | ((values: TValues) => TResults | Promise<TResults>)
  onSubmit: (data: TValues) => TData | Promise<TData>
  onSuccess?: (data: TData) => void | Promise<void>
  onError?: (error: TError) => void | Promise<void>
}): {
  id: string
  Field: FormFieldComponent<TValues>
  handleSubmit: (event?: React.SubmitEvent) => void
  state: FormSnapshot<TValues, TData, TError>
  reset: () => void
} {
  const { defaultValues, schema, onSubmit, onSuccess, onError } = props

  const formId = React.useId()

  // oxlint-disable-next-line react/hook-use-state
  const [store] = React.useState(() =>
    createFormStore<TValues, TData, TError>(defaultValues)
  )

  const state = React.useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot
  )

  const validate = React.useCallback(
    async (values: TValues): Promise<TValues> => {
      if (!schema) return values

      const result =
        '~standard' in schema
          ? await schema['~standard'].validate(values)
          : await schema(values)

      if ('issues' in result && result.issues) {
        throw new ValidationError(result.issues)
      }

      return ('value' in result ? result.value : result) as TValues
    },
    [schema]
  )

  const handleSubmit = React.useCallback(
    (event?: React.SubmitEvent) => {
      event?.preventDefault()
      event?.stopPropagation()

      store.update((current) => ({
        ...current,
        data: null,
        error: null,
        isPending: true,
      }))

      const submit = async () => {
        try {
          const { values } = store.getSnapshot()
          const validValues = await validate(values)

          store.update((current) => ({
            ...current,
            values: validValues,
          }))

          const result = await onSubmit(validValues)

          store.update((current) => ({
            ...current,
            data: result ?? null,
          }))

          await onSuccess?.(result)
        } catch (error) {
          const formError = {
            message:
              error instanceof Error ? error.message : 'Validation failed',
            issues:
              error instanceof ValidationError ? [...error.issues] : undefined,
          } as TError

          store.update((current) => ({
            ...current,
            error: formError,
          }))

          await onError?.(formError)
        }
      }

      void submit().finally(() =>
        store.update((current) => ({ ...current, isPending: false }))
      )
    },
    [store, validate, onSubmit, onSuccess, onError]
  )

  const Field = React.useCallback(
    <TName extends keyof TValues>(fieldProps: FormFieldProps<TName, TValues>) =>
      React.createElement(FormField<TName, TValues, TData, TError>, {
        ...fieldProps,
        formId: `form-${formId}`,
        store,
        validate,
      }),
    [formId, store, validate]
  ) as FormFieldComponent<TValues>

  const reset = React.useCallback(() => {
    store.update(() => ({
      values: defaultValues,
      data: null,
      error: null,
      isPending: false,
    }))
  }, [defaultValues, store])

  return React.useMemo(
    () => ({
      id: `form-${formId}`,
      Field,
      handleSubmit,
      state,
      reset,
    }),
    [formId, Field, handleSubmit, state, reset]
  )
}
