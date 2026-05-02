import { useCallback, useEffect, useMemo, useState } from "react";
import { Log } from "logging_middleware";
import { fetchNotifications } from "../api/notificationsApi";
import { sortByPriority } from "../utils/notificationUtils";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [priorityNotifications, setPriorityNotifications] = useState([]);
  const [notificationType, setNotificationType] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [topN, setTopN] = useState(10);
  const [viewedIds, setViewedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("viewed_notification_ids") || "[]");
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError("");

    await Log("frontend", "info", "hook", "Started notification loading flow");

    try {
      const data = await fetchNotifications({
        limit,
        page,
        notificationType,
      });

      const ranked = await sortByPriority(data);

      setNotifications(data);
      setPriorityNotifications(ranked.slice(0, topN));

      await Log("frontend", "info", "hook", `Notification state updated with ${data.length} records`);
    } catch (err) {
      setError(err.message || "Unable to load notifications");
      await Log("frontend", "error", "hook", `Notification state update failed: ${err.message}`);
    } finally {
      setLoading(false);
      await Log("frontend", "debug", "hook", "Notification loading flow completed");
    }
  }, [limit, page, notificationType, topN]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markAsViewed = useCallback(async (id) => {
    setViewedIds((previous) => {
      if (previous.includes(id)) return previous;

      const updated = [...previous, id];
      localStorage.setItem("viewed_notification_ids", JSON.stringify(updated));
      return updated;
    });

    await Log("frontend", "info", "state", `Notification marked as viewed: ${id}`);
  }, []);

  const stats = useMemo(() => {
    const placement = notifications.filter((item) => item.Type === "Placement").length;
    const result = notifications.filter((item) => item.Type === "Result").length;
    const event = notifications.filter((item) => item.Type === "Event").length;
    const unread = notifications.filter((item) => !viewedIds.includes(item.ID)).length;

    return {
      total: notifications.length,
      placement,
      result,
      event,
      unread,
    };
  }, [notifications, viewedIds]);

  return {
    notifications,
    priorityNotifications,
    notificationType,
    setNotificationType,
    limit,
    setLimit,
    page,
    setPage,
    topN,
    setTopN,
    viewedIds,
    markAsViewed,
    loading,
    error,
    stats,
    refresh: loadNotifications,
  };
}
