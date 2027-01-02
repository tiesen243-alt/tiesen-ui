import { useForm } from '@tiesen/hook/use-form'
import { toast } from '@tiesen/ui/components/toast'
import { Button } from '@tiesen/ui/shadcn/button'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@tiesen/ui/shadcn/field'
import { Input } from '@tiesen/ui/shadcn/input'
import { LoaderCircleIcon } from 'lucide-react'
import * as z from 'zod'

const signInSchema = z.object({
  email: z.email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  rememberMe: z.boolean(),
})

function simulateSignIn(values: z.infer<typeof signInSchema>) {
  // oxlint-disable-next-line promise/avoid-new
  return new Promise<{ email: string; rememberMe: boolean }>(
    (resolve, reject) => {
      window.setTimeout(() => {
        if (values.email === 'error@example.com') {
          reject(
            new Error('Invalid email or password. Try a different email.')
          )
          return
        }

        resolve({
          email: values.email,
          rememberMe: values.rememberMe,
        })
      }, 1000)
    }
  )
}

export default function UseFormShowcase() {
  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
    schema: signInSchema,
    onSubmit: simulateSignIn,
    onSuccess: (data) => {
      toast.success('Signed in', {
        description: (
          <pre className='mt-1 w-full overflow-x-auto rounded-sm bg-background p-2 font-mono text-xs'>
            {JSON.stringify(data, null, 2)}
          </pre>
        ),
      })
    },
    onError: (error) => {
      if (error.issues) return

      toast.error('Unable to sign in', {
        description: error.message ?? 'Please try again.',
      })
    },
  })

  return (
    <div className='mx-auto w-full max-w-md p-4'>
      <form
        id={form.id}
        onSubmit={form.handleSubmit}
        noValidate
        className='rounded-xl border border-border bg-card p-6 shadow-xs'
      >
        <FieldSet disabled={form.state.isPending}>
          <FieldLegend>Sign in</FieldLegend>
          <FieldDescription>
            Enter your account credentials. Use{' '}
            <code className='font-mono text-xs'>error@example.com</code> to
            simulate a failed request.
          </FieldDescription>

          <FieldGroup>
            <form.Field
              name='email'
              render={({ field, meta }) => (
                <Field data-invalid={meta.errors.length > 0}>
                  <FieldLabel htmlFor={field.id}>Email</FieldLabel>
                  <Input
                    {...field}
                    type='email'
                    autoComplete='email'
                    placeholder='you@example.com'
                  />
                  <FieldDescription id={meta.descriptionId}>
                    We&apos;ll use this email to identify your account.
                  </FieldDescription>
                  <FieldError id={meta.errorId} errors={meta.errors} />
                </Field>
              )}
            />

            <form.Field
              name='password'
              render={({ field, meta }) => (
                <Field data-invalid={meta.errors.length > 0}>
                  <FieldLabel htmlFor={field.id}>Password</FieldLabel>
                  <Input
                    {...field}
                    type='password'
                    autoComplete='current-password'
                    placeholder='••••••••'
                  />
                  <FieldDescription id={meta.descriptionId}>
                    Must be at least 8 characters.
                  </FieldDescription>
                  <FieldError id={meta.errorId} errors={meta.errors} />
                </Field>
              )}
            />

            <form.Field
              name='rememberMe'
              render={({ field, meta }) => (
                <Field
                  orientation='horizontal'
                  data-invalid={meta.errors.length > 0}
                >
                  <input
                    type='checkbox'
                    id={field.id}
                    name={field.name}
                    form={field.form}
                    checked={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    aria-describedby={field['aria-describedby']}
                    aria-invalid={field['aria-invalid']}
                    className='size-4 shrink-0 rounded border border-input accent-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50'
                  />
                  <FieldContent>
                    <FieldLabel htmlFor={field.id}>Remember me</FieldLabel>
                    <FieldDescription id={meta.descriptionId}>
                      Keep this device signed in for 30 days.
                    </FieldDescription>
                    <FieldError id={meta.errorId} errors={meta.errors} />
                  </FieldContent>
                </Field>
              )}
            />

            {form.state.error && !form.state.error.issues && (
              <FieldError>{form.state.error.message}</FieldError>
            )}

            <Field orientation='horizontal'>
              <Button type='submit' className='flex-1'>
                {form.state.isPending ? (
                  <>
                    <LoaderCircleIcon
                      className='animate-spin'
                      data-icon='inline-start'
                    />
                    Signing in...
                  </>
                ) : (
                  'Sign in'
                )}
              </Button>
              <Button type='button' variant='outline' onClick={form.reset}>
                Reset
              </Button>
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>
    </div>
  )
}
