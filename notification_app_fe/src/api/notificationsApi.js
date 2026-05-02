import { Log } from "logging_middleware";

const BASE_URL = "/evaluation-service";

export async function fetchNotifications({ limit = 10, page = 1, notificationType = "" } = {}) {
  await Log("frontend", "info", "api", `Fetching notifications: limit=${limit}, page=${page}, type=${notificationType || "all"}`);

  const params = new URLSearchParams();

  if (limit) params.append("limit", String(limit));
  if (page) params.append("page", String(page));
  if (notificationType) params.append("notification_type", notificationType);

  const token = localStorage.getItem("access_token") || "";

  try {
    const response = await fetch(`${BASE_URL}/notifications?${params.toString()}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    await Log("frontend", response.ok ? "info" : "error", "api", `Notifications API responded with status ${response.status}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch notifications. Status: ${response.status}`);
    }

    const data = await response.json();

    await Log("frontend", "debug", "api", `Fetched ${data?.notifications?.length || 0} notifications successfully`);

    return data?.notifications || [];
  } catch (error) {
    await Log("frontend", "error", "api", `Notification fetch failed: ${error.message}`);
    throw error;
  }
}
