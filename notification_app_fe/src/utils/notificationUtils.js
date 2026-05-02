import { Log } from "logging_middleware";

const TYPE_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function getPriorityScore(notification) {
  const typeWeight = TYPE_WEIGHT[notification.Type] || 0;
  const timestamp = new Date(notification.Timestamp).getTime() || 0;
  return typeWeight * 10000000000000 + timestamp;
}

export async function sortByPriority(notifications) {
  await Log("frontend", "debug", "utils", `Sorting ${notifications.length} notifications by priority`);

  return [...notifications].sort((a, b) => getPriorityScore(b) - getPriorityScore(a));
}

export function getTypeColor(type) {
  if (type === "Placement") return "success";
  if (type === "Result") return "primary";
  if (type === "Event") return "warning";
  return "default";
}

export function formatDateTime(value) {
  if (!value) return "Unknown time";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
