import type {
  AnalyzeResult,
  PromptRequest,
  TokenLimitErrorDetail,
  TokenSuccessResponse,
} from "@/types/token";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

function isTokenLimitDetail(value: unknown): value is TokenLimitErrorDetail {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.message === "string" &&
    typeof record.current_tokens === "number" &&
    typeof record.max_tokens === "number" &&
    typeof record.excess_tokens === "number"
  );
}

export async function analyzePrompt(
  payload: PromptRequest
): Promise<AnalyzeResult> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = (await response.json()) as TokenSuccessResponse;
      return { ok: true, data };
    }

    const errorBody = (await response.json().catch(() => null)) as {
      detail?: unknown;
    } | null;

    if (response.status === 400 && isTokenLimitDetail(errorBody?.detail)) {
      return {
        ok: false,
        kind: "limit_exceeded",
        error: errorBody.detail,
      };
    }

    const fallbackMessage =
      typeof errorBody?.detail === "string"
        ? errorBody.detail
        : `Request failed with status ${response.status}.`;

    return {
      ok: false,
      kind: "api_error",
      message: fallbackMessage,
    };
  } catch {
    return {
      ok: false,
      kind: "api_error",
      message: `Unable to reach the backend at ${API_BASE_URL}. Make sure FastAPI is running on port 8000.`,
    };
  }
}
