import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { Card, Field, ListEditor, Switch, Textarea } from '@/components/ui'
import { CHAT_TEXT_MAX, type SettingsValues } from '@/features/settings/schemas'

export function ChatSection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<SettingsValues>()
  const [greeting, offlineMessage] = useWatch({ control, name: ['chat.greeting', 'chat.offlineMessage'] })
  const replyErrors = errors.chat?.quickReplies
  const replyError =
    replyErrors?.message ?? (Array.isArray(replyErrors) ? replyErrors.find((item) => item?.message)?.message : undefined)

  return (
    <Card id="chat" title="Live chat" description="The chat widget visitors see on your portfolio.">
      <div className="flex flex-col gap-5">
        <Controller
          control={control}
          name="chat.enabled"
          render={({ field }) => (
            <Switch
              checked={field.value}
              onCheckedChange={field.onChange}
              label="Chat enabled"
              description="Shows the chat button on your site."
            />
          )}
        />
        <Field
          label="Greeting"
          helper="Shown when a visitor opens the chat."
          counter={{ value: greeting.length, max: CHAT_TEXT_MAX }}
          error={errors.chat?.greeting?.message}
        >
          <Textarea rows={2} {...register('chat.greeting')} />
        </Field>
        <Field
          label="Offline message"
          helper="Shown when you’re not online in the dashboard."
          counter={{ value: offlineMessage.length, max: CHAT_TEXT_MAX }}
          error={errors.chat?.offlineMessage?.message}
        >
          <Textarea rows={2} {...register('chat.offlineMessage')} />
        </Field>
        <Field label="Quick replies" helper="Saved answers you can insert while chatting." error={replyError}>
          <Controller
            control={control}
            name="chat.quickReplies"
            render={({ field }) => (
              <ListEditor
                value={field.value}
                onChange={field.onChange}
                multiline
                itemName="Quick reply"
                addLabel="Add quick reply"
                placeholder="Thanks for reaching out! What are you working on?"
              />
            )}
          />
        </Field>
      </div>
    </Card>
  )
}
