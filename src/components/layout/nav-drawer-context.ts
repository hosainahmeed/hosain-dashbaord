import { createContext, useContext } from 'react'

export const NavDrawerContext = createContext<() => void>(() => {})

export const useOpenNavDrawer = () => useContext(NavDrawerContext)
