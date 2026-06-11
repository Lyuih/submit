import { useState, useCallback } from 'react'
import { requestNotificationPermission, sendNotification, isNotificationSupported, getNotificationPermission } from '@/lib/notification'

export function useNotification() {
  const [permission, setPermission] = useState<NotificationPermission>(getNotificationPermission)

  const request = useCallback(async () => {
    const result = await requestNotificationPermission()
    setPermission(result)
    return result
  }, [])

  const notify = useCallback((title: string, options?: NotificationOptions) => {
    return sendNotification(title, options)
  }, [])

  return {
    permission,
    requestPermission: request,
    sendNotification: notify,
    isSupported: isNotificationSupported(),
  }
}
