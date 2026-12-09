'use client'

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

// Styled notifications via React context (exercises 16-17).
// Any client component can call useNotification().notify(message, type).

export type NotificationType = 'success' | 'error' | 'info'

export type NotificationItem = {
  id: number
  message: string
  type: NotificationType
}

type NotificationContextValue = {
  notify: (message: string, type?: NotificationType) => void
}

const NotificationContext = createContext<NotificationContextValue>({
  notify: () => {},
})

export function useNotification() {
  return useContext(NotificationContext)
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const nextId = useRef(0)

  const notify = useCallback((message: string, type: NotificationType = 'info') => {
    const id = ++nextId.current
    setNotifications((prev) => [...prev, { id, message, type }])
    window.setTimeout(() => {
      setNotifications((prev) => prev.filter((notification) => notification.id !== id))
    }, 5000)
  }, [])

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <div className="notification-stack" role="status" aria-live="polite">
        {notifications.map((notification) => (
          <div key={notification.id} className={`notification notification-${notification.type}`}>
            {notification.message}
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  )
}
