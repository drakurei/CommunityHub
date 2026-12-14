import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { dismissNotification, selectNotifications } from '../../features/notifications/notificationsSlice'

const AUTO_DISMISS_DELAY = 5000

function Toast({ notification }) {
  const dispatch = useDispatch()

  useEffect(() => {
    const timer = setTimeout(() => dispatch(dismissNotification(notification.id)), AUTO_DISMISS_DELAY)
    return () => clearTimeout(timer)
  }, [dispatch, notification.id])

  return (
    <motion.div
      layout
      className={`toast-item toast-item--${notification.type}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="toast-item__message">{notification.message}</p>
      <button
        type="button"
        className="toast-item__close"
        onClick={() => dispatch(dismissNotification(notification.id))}
        aria-label="Fermer la notification"
      >
        <X size={16} strokeWidth={1.5} />
      </button>
    </motion.div>
  )
}

export default function ToastStack() {
  const notifications = useSelector(selectNotifications)

  return (
    <div className="toast-stack" aria-live="polite">
      <AnimatePresence initial={false}>
        {notifications.map((notification) => (
          <Toast key={notification.id} notification={notification} />
        ))}
      </AnimatePresence>
    </div>
  )
}
