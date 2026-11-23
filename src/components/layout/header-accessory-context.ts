import { createContext, useContext, type ReactNode } from 'react'

export const HeaderAccessoryContext = createContext<ReactNode>(null)

export const useHeaderAccessory = () => useContext(HeaderAccessoryContext)
