import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
import { useAuth } from '../hooks/useAuth'
import io from 'socket.io-client'
import { addNotification } from '../components/Notification'

const SocketContext = createContext()

export function useSocket() {
  const context = useContext(SocketContext)
  if (!context) {
    throw new Error('useSocket must be used within SocketProvider')
  }
  return context
}

export function SocketProvider({ children }) {
  const [socket, setSocket] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const { user, accessToken, isAuthenticated } = useAuth()
  const reconnectAttempts = useRef(0)
  const maxReconnectAttempts = 5

  const connectSocket = useCallback(() => {
    if (!isAuthenticated || !accessToken || !user) return

    const newSocket = io('http://localhost:3000', {
      auth: { token: accessToken },
      reconnection: true,
      reconnectionAttempts: maxReconnectAttempts,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000
    })

    newSocket.on('connect', () => {
      console.log('Socket connected:', newSocket.id)
      setSocket(newSocket)
      setIsConnected(true)
      reconnectAttempts.current = 0
      addNotification({
        type: 'success',
        title: 'Kết nối realtime',
        message: 'Đã kết nối thành công'
      })
    })

    newSocket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason)
      setIsConnected(false)
      if (reason === 'io server disconnect') {
        newSocket.connect()
      }
    })

    newSocket.on('connect_error', (error) => {
      console.error('Socket connection error:', error)
      reconnectAttempts.current += 1
      if (reconnectAttempts.current >= maxReconnectAttempts) {
        addNotification({
          type: 'error',
          title: 'Mất kết nối realtime',
          message: 'Không thể kết nối lại sau 5 lần thử'
        })
      }
    })

    // Realtime events
    newSocket.on('ticket.purchased', (data) => {
      addNotification({
        type: 'info',
        title: 'Vé mới',
        message: `Vé ${data.ticketCode} đã được mua`
      })
    })

    newSocket.on('ticket.validated', (data) => {
      addNotification({
        type: data.status === 'ALLOW' ? 'success' : 'warning',
        title: 'Vé validate',
        message: `Vé ${data.ticketCode}: ${data.status}`
      })
    })

    newSocket.on('system.alert', (data) => {
      addNotification({
        type: 'warning',
        title: 'Cảnh báo hệ thống',
        message: data.message
      })
    })

    return () => {
      newSocket.close()
    }
  }, [isAuthenticated, accessToken, user])

  useEffect(() => {
    let disconnectSocket = null

    if (isAuthenticated && accessToken && user) {
      disconnectSocket = connectSocket()
    } else if (socket) {
      socket.disconnect()
      setSocket(null)
      setIsConnected(false)
    }

    return disconnectSocket
  }, [connectSocket])

  const sendEvent = useCallback((event, data) => {
    if (socket) {
      socket.emit(event, data)
      return true
    }
    return false
  }, [socket])

  const value = {
    socket,
    isConnected,
    sendEvent
  }

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  )
}

