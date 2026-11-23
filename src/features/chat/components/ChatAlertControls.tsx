import { BellRing, Volume2, VolumeX } from 'lucide-react'
import { Button, IconButton, StatusChip } from '@/components/ui'
import { useChatSocket } from '@/features/chat/socket/chat-socket-context'
import { useChatSoundSetting } from '@/features/chat/socket/chat-sound'
import {
  requestDesktopNotifications,
  useDesktopNotificationPermission,
} from '@/features/chat/socket/desktop-notifications'

const CONNECTION = {
  connected: { tone: 'success', label: 'Live' },
  connecting: { tone: 'warning', label: 'Connecting…' },
  disconnected: { tone: 'danger', label: 'Offline' },
} as const

export function ChatAlertControls() {
  const { state } = useChatSocket()
  const [soundOn, setSoundOn] = useChatSoundSetting()
  const permission = useDesktopNotificationPermission()
  const connection = CONNECTION[state]

  return (
    <>
      <span role="status" aria-live="polite">
        <StatusChip tone={connection.tone}>
          <span className="sr-only">Chat connection: </span>
          {connection.label}
        </StatusChip>
      </span>
      {permission === 'default' && (
        <Button icon={<BellRing className="size-4" />} onClick={() => void requestDesktopNotifications()}>
          <span className="sr-only xl:not-sr-only">Enable desktop notifications</span>
        </Button>
      )}
      <IconButton
        label={soundOn ? 'Mute new chat sound' : 'Turn on new chat sound'}
        aria-pressed={soundOn}
        icon={soundOn ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
        onClick={() => setSoundOn(!soundOn)}
      />
    </>
  )
}
