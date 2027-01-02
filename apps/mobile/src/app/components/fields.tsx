import {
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
} from '@tiesen/native/components/field'
import { Icon } from '@tiesen/native/components/icon'
import { Input } from '@tiesen/native/components/input'
import { Switch } from '@tiesen/native/components/switch'
import { Typography } from '@tiesen/native/components/typography'
import { BellIcon } from 'lucide-react-native'
import * as React from 'react'

import { Showcase, ShowcaseSection } from '@/components/showcase'

export default function FieldsScreen() {
  const [notifications, setNotifications] = React.useState(true)

  return (
    <Showcase
      title='Fields'
      description='Compose accessible form labels, descriptions, errors, and groupings around any input control.'
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps='handled'
      scrollsChildToFocus
    >
      <ShowcaseSection
        title='Field set and vertical fields'
        description='Group related inputs with a shared legend and description.'
      >
        <FieldSet>
          <FieldLegend>Profile</FieldLegend>
          <FieldDescription>
            Update the details shown to your workspace.
          </FieldDescription>

          <FieldGroup>
            <Field>
              <FieldLabel>Display name</FieldLabel>
              <Input variant='outlined' placeholder='Ada Lovelace' />
              <FieldDescription>
                This is your public name across projects.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input
                variant='outlined'
                placeholder='ada@example.com'
                keyboardType='email-address'
                autoCapitalize='none'
              />
            </Field>

            <FieldSeparator>Preferences</FieldSeparator>

            <Field orientation='horizontal'>
              <FieldContent>
                <FieldTitle>
                  <Icon as={BellIcon} size={16} />
                  <Typography>Notifications</Typography>
                </FieldTitle>
                <FieldDescription>
                  Receive updates when teammates mention you.
                </FieldDescription>
              </FieldContent>
              <Switch value={notifications} onValueChange={setNotifications} />
            </Field>
          </FieldGroup>
        </FieldSet>
      </ShowcaseSection>

      <ShowcaseSection
        title='Validation errors'
        description='Highlight invalid fields and display single or multiple deduplicated error messages.'
      >
        <FieldGroup>
          <Field invalid>
            <FieldLabel>Email</FieldLabel>
            <Input variant='outlined' defaultValue='not-an-email' />
            <FieldError
              errors={[{ message: 'Enter a valid email address.' }]}
            />
          </Field>

          <Field invalid>
            <FieldLabel>Password</FieldLabel>
            <Input variant='outlined' defaultValue='abc' secureTextEntry />
            <FieldError
              errors={[
                { message: 'Password must be at least 8 characters.' },
                { message: 'Include at least one number.' },
                { message: 'Password must be at least 8 characters.' },
              ]}
            />
          </Field>
        </FieldGroup>
      </ShowcaseSection>

      <ShowcaseSection
        title='Disabled field set'
        description='Disable an entire group of fields from a single FieldSet.'
      >
        <FieldSet disabled>
          <FieldLegend variant='label'>Billing details</FieldLegend>
          <Field>
            <FieldLabel>Company</FieldLabel>
            <Input variant='outlined' defaultValue='Analytical Engines Inc.' />
            <FieldDescription>
              Contact an owner to edit billing information.
            </FieldDescription>
          </Field>
        </FieldSet>
      </ShowcaseSection>
    </Showcase>
  )
}
