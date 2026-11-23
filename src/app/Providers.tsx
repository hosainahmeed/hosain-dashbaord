import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import { router } from '@/app/router'
import { store } from '@/app/store'
import { ToastProvider } from '@/components/ui'

export function Providers() {
  return (
    <Provider store={store}>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </Provider>
  )
}
