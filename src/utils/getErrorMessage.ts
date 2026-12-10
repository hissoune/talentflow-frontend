function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string {
  if (!isRecord(error)) return fallback;

  if ("data" in error) {
    const data = error.data;

    if (typeof data === "string" && data.trim()) {
      return data;
    }

    if (isRecord(data) && "message" in data) {
      const message = data.message;

      if (typeof message === "string") {
        return message;
      }

      if (Array.isArray(message)) {
        const messages = message.filter(
          (item): item is string => typeof item === "string"
        );

        if (messages.length) {
          return messages.join(", ");
        }
      }
    }
  }

  if ("error" in error && typeof error.error === "string") {
    return error.error;
  }

  if ("message" in error && typeof error.message === "string") {
    return error.message;
  }

  return fallback;
}