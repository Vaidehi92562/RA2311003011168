const LOG_API_URL = "/evaluation-service/logs";

const VALID_STACKS = ["frontend", "backend"];

const VALID_LEVELS = ["debug", "info", "warn", "error", "fatal"];

const VALID_PACKAGES = [
  "api",
  "component",
  "hook",
  "page",
  "state",
  "style",
  "auth",
  "config",
  "middleware",
  "utils",
];

function isBrowser() {
  return typeof window !== "undefined";
}

function getToken() {
  if (!isBrowser()) return "";
  return localStorage.getItem("access_token") || "";
}

export async function Log(stack, level, packageName, message) {
  try {
    const normalizedStack = String(stack || "").toLowerCase();
    const normalizedLevel = String(level || "").toLowerCase();
    const normalizedPackage = String(packageName || "").toLowerCase();

    if (!VALID_STACKS.includes(normalizedStack)) {
      throw new Error(`Invalid stack: ${stack}`);
    }

    if (!VALID_LEVELS.includes(normalizedLevel)) {
      throw new Error(`Invalid level: ${level}`);
    }

    if (!VALID_PACKAGES.includes(normalizedPackage)) {
      throw new Error(`Invalid package: ${packageName}`);
    }

    const token = getToken();

    if (!token) {
      return {
        success: false,
        skipped: true,
        reason: "Missing access token",
      };
    }

    const response = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        stack: normalizedStack,
        level: normalizedLevel,
        package: normalizedPackage,
        message: String(message || "No message provided"),
      }),
    });

    const data = await response.json().catch(() => ({}));

    return {
      success: response.ok,
      status: response.status,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Logging failed",
    };
  }
}
