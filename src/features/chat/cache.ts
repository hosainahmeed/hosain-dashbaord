import type { InfiniteData } from '@reduxjs/toolkit/query'
import type { AppDispatch, RootState } from '@/app/store'
import { chatApi, CONVERSATION_COUNT_TAG } from '@/features/chat/api'
import type {
  ChatMessage,
  Conversation,
  ConversationListArgs,
  ConversationPage,
  MessageReadEvent,
} from '@/features/chat/types'

type ChatThunk = (dispatch: AppDispatch, getState: () => RootState) => void
type ListData = InfiniteData<ConversationPage, number>

const sortKey = (conversation: Conversation) => conversation.lastMessage?.at ?? conversation.createdAt

const isLocal = (message: ChatMessage) => Boolean(message.sendState)

function matchesList(args: ConversationListArgs, conversation: Conversation): boolean {
  if (args.status !== 'all' && conversation.status !== args.status) return false
  return !(args.unread && conversation.unreadForAdmin === 0)
}

function placeConversation(draft: ListData, conversation: Conversation, args: ConversationListArgs) {
  let found = false
  for (const page of draft.pages) {
    const index = page.items.findIndex((item) => item._id === conversation._id)
    if (index >= 0) {
      page.items.splice(index, 1)
      found = true
    }
  }
  if (!matchesList(args, conversation) || (args.q && !found)) return
  const key = sortKey(conversation)
  for (const page of draft.pages) {
    const index = page.items.findIndex((item) => sortKey(item) < key)
    if (index >= 0) {
      page.items.splice(index, 0, conversation)
      return
    }
  }
  const last = draft.pages.at(-1)
  if (last && last.meta.page >= last.meta.totalPages) last.items.push(conversation)
}

const cachedListArgs = (state: RootState) => chatApi.util.selectCachedArgsForQuery(state, 'getConversations')

export function findCachedConversation(state: RootState, id: string): Conversation | undefined {
  const detail = chatApi.endpoints.getConversation.select(id)(state).data
  if (detail) return detail.conversation
  for (const args of cachedListArgs(state)) {
    const data = chatApi.endpoints.getConversations.select(args)(state).data
    for (const page of data?.pages ?? []) {
      const match = page.items.find((item) => item._id === id)
      if (match) return match
    }
  }
  return undefined
}

function adjustUnreadCount(dispatch: AppDispatch, previous: Conversation | undefined, next: Conversation | null) {
  const wasUnread = previous ? previous.unreadForAdmin > 0 : undefined
  const isUnread = next ? next.unreadForAdmin > 0 : false
  if (wasUnread === undefined) {
    if (isUnread) dispatch(chatApi.util.invalidateTags([CONVERSATION_COUNT_TAG]))
    return
  }
  if (wasUnread === isUnread) return
  dispatch(
    chatApi.util.updateQueryData('getChatUnreadCount', undefined, (count) => Math.max(0, count + (isUnread ? 1 : -1))),
  )
}

export function conversationUpserted(conversation: Conversation): ChatThunk {
  return (dispatch, getState) => {
    const state = getState()
    const previous = findCachedConversation(state, conversation._id)
    for (const args of cachedListArgs(state)) {
      dispatch(
        chatApi.util.updateQueryData('getConversations', args, (draft) => placeConversation(draft, conversation, args)),
      )
    }
    dispatch(
      chatApi.util.updateQueryData('getConversation', conversation._id, (draft) => {
        draft.conversation = conversation
      }),
    )
    adjustUnreadCount(dispatch, previous, conversation)
  }
}

export function conversationRemoved(id: string): ChatThunk {
  return (dispatch, getState) => {
    const state = getState()
    const previous = findCachedConversation(state, id)
    for (const args of cachedListArgs(state)) {
      dispatch(
        chatApi.util.updateQueryData('getConversations', args, (draft) => {
          for (const page of draft.pages) page.items = page.items.filter((item) => item._id !== id)
        }),
      )
    }
    adjustUnreadCount(dispatch, previous, null)
  }
}

export function conversationReadLocally(id: string): ChatThunk {
  return (dispatch, getState) => {
    const previous = findCachedConversation(getState(), id)
    if (previous) dispatch(conversationUpserted({ ...previous, unreadForAdmin: 0 }))
    const now = new Date().toISOString()
    dispatch(
      chatApi.util.updateQueryData('getConversation', id, (draft) => {
        for (const message of draft.messages) if (message.from === 'visitor' && !message.readAt) message.readAt = now
      }),
    )
  }
}

export function visitorPresenceChanged(conversationId: string, online: boolean): ChatThunk {
  return (dispatch, getState) => {
    const previous = findCachedConversation(getState(), conversationId)
    if (!previous || previous.visitorOnline === online) return
    dispatch(conversationUpserted({ ...previous, visitorOnline: online, lastVisitorSeenAt: new Date().toISOString() }))
  }
}

export function messageUpserted(message: ChatMessage): ChatThunk {
  const sameMessage = (item: ChatMessage) =>
    item._id === message._id || (message.clientId !== undefined && item.clientId === message.clientId)
  return (dispatch) => {
    dispatch(
      chatApi.util.updateQueryData('getConversation', message.conversationId, (draft) => {
        if (isLocal(message)) {
          const index = draft.messages.findIndex(sameMessage)
          if (index >= 0) draft.messages[index] = message
          else draft.messages.push(message)
          return
        }
        const kept = draft.messages.filter((item) => !sameMessage(item))
        const at = kept.findIndex((item) => isLocal(item) || item.createdAt > message.createdAt)
        kept.splice(at >= 0 ? at : kept.length, 0, message)
        draft.messages = kept
      }),
    )
  }
}

export function messageSendFailed(conversationId: string, clientId: string): ChatThunk {
  return (dispatch) => {
    dispatch(
      chatApi.util.updateQueryData('getConversation', conversationId, (draft) => {
        const message = draft.messages.find((item) => item.clientId === clientId && item.sendState)
        if (message) message.sendState = 'failed'
      }),
    )
  }
}

export function messagesReadByVisitor({ conversationId, upTo, readAt }: MessageReadEvent): ChatThunk {
  return (dispatch) => {
    dispatch(
      chatApi.util.updateQueryData('getConversation', conversationId, (draft) => {
        const limit = draft.messages.findIndex((message) => message._id === upTo)
        const end = limit >= 0 ? limit : draft.messages.length - 1
        for (let index = 0; index <= end; index += 1) {
          const message = draft.messages[index]
          if (message.from === 'admin' && !message.readAt && !message.sendState) message.readAt = readAt
        }
      }),
    )
  }
}
