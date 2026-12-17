import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import notificationService from "../services/notificationService";
import { getAuthToken } from "../services/api";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [loading, setLoading] = useState(false);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message, type = "info", duration = 3600) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);

      if (duration > 0) {
        setTimeout(() => dismissToast(id), duration);
      }
      return id;
    },
    [dismissToast]
  );

  const fetchNotifications = useCallback(async () => {
    if (!getAuthToken()) {
      setNotifications([]);
      return [];
    }

    setLoading(true);
    try {
      const res = await notificationService.getAll();
      const list = Array.isArray(res)
        ? res
        : res?.notifications || res?.data || [];
      setNotifications(list);
      return list;
    } catch {
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const markAsRead = useCallback(async (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        String(n._id || n.id) === String(id) ? { ...n, read: true, isRead: true } : n
      )
    );
    try {
      await notificationService.markAsRead(id);
    } catch {
      // Optimistic state kept for UI responsiveness
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true, isRead: true }))
    );
    try {
      await notificationService.markAllAsRead();
    } catch {
      // Optimistic state kept
    }
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !(n.read || n.isRead)).length,
    [notifications]
  );

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      loading,
      toasts,
      pushToast,
      dismissToast,
      fetchNotifications,
      markAsRead,
      markAllAsRead,
    }),
    [
      notifications,
      unreadCount,
      loading,
      toasts,
      pushToast,
      dismissToast,
      fetchNotifications,
      markAsRead,
      markAllAsRead,
    ]
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
      {toasts.length > 0 && (
        <div className="tn-toast-stack" role="status" aria-live="polite">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`tn-toast tn-toast--${toast.type || "info"}`}
            >
              <span>{toast.message}</span>
              <button
                type="button"
                className="tn-toast-close"
                onClick={() => dismissToast(toast.id)}
                aria-label="Close notification"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error(
      "useNotifications must be used inside a NotificationProvider."
    );
  }
  return ctx;
}

export default NotificationContext;