import { create } from 'zustand'

export const useNotificationStore = create((set) => ({
  notification: { message: null, type: 'success' },
  notify: (message, type = 'success') => {
    set({ notification: { message, type } })
    setTimeout(() => {
      set({ notification: { message: null, type: 'success' } })
    }, 5000)
  },
  clearNotification: () =>
    set({ notification: { message: null, type: 'success' } }),
}))

export default useNotificationStore
