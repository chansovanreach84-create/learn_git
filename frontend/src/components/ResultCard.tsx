import type { AnalyzeResult } from "@/types/token";

interface ResultCardProps {
  result: AnalyzeResult | null;
}

export function ResultCard({ result }: ResultCardProps) {
  if (!result) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-8 text-center">
        <p className="text-sm font-medium text-slate-600">
          Ready to inspect your prompt
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Enter a prompt above and click <span className="font-medium text-slate-500">Analyze Prompt</span> to check token count and cost.
        </p>
      </div>
    );
  }

  if (!result.ok && result.kind === "api_error") {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-amber-900 shadow-sm"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Connection Error</h2>
            <p className="mt-1 text-sm text-amber-800">{result.message}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!result.ok && result.kind === "limit_exceeded") {
    const { message, current_tokens, max_tokens, excess_tokens } = result.error;

    return (
      <div
        role="alert"
        className="rounded-2xl border border-rose-200 bg-rose-50/90 p-6 shadow-sm shadow-rose-100"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <div>
              <h2 className="text-base font-semibold text-rose-950">
                Token Limit Exceeded
              </h2>
              <p className="mt-0.5 text-sm text-rose-700">{message}</p>
            </div>
          </div>
          <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
            Blocked
          </span>
        </div>

        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-rose-200/70">
            <div className="h-full w-full rounded-full bg-rose-500" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <MetricTile
            label="Current Tokens"
            value={current_tokens.toString()}
            tone="danger"
          />
          <MetricTile
            label="Max Limit"
            value={max_tokens.toString()}
            tone="danger"
          />
          <MetricTile
            label="Over By"
            value={`+${excess_tokens}`}
            tone="danger"
          />
        </div>
      </div>
    );
  }

  const { current_tokens, max_tokens, estimated_cost, status } = result.data;
  const usagePercent = Math.min(
    100,
    Math.round((current_tokens / Math.max(1, max_tokens)) * 100)
  );

  return (
    <div className="rounded-2xl border border-emerald-200/90 bg-white p-6 shadow-sm shadow-emerald-100/60">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Prompt Within Limit
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Using {usagePercent}% of your {max_tokens}-token budget.
            </p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold capitalize text-emerald-700 ring-1 ring-emerald-200">
          {status}
        </span>
      </div>

      <div className="mt-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${usagePercent}%` }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <MetricTile
          label="Tokens Used"
          value={current_tokens.toString()}
          tone="success"
        />
        <MetricTile
          label="Max Limit"
          value={max_tokens.toString()}
          tone="neutral"
        />
        <MetricTile
          label="Estimated Cost"
          value={`$${estimated_cost.toFixed(4)}`}
          tone="success"
        />
      </div>
    </div>
  );
}

interface MetricTileProps {
  label: string;
  value: string;
  tone: "success" | "danger" | "neutral";
}

function MetricTile({ label, value, tone }: MetricTileProps) {
  const styles =
    tone === "danger"
      ? "border-rose-200/80 bg-white/80 text-rose-950"
      : tone === "success"
        ? "border-emerald-100 bg-emerald-50/40 text-slate-900"
        : "border-slate-200/80 bg-slate-50/70 text-slate-900";

  const labelColor =
    tone === "danger" ? "text-rose-600" : "text-slate-500";

  return (
    <div className={`rounded-xl border px-4 py-3 ${styles}`}>
      <p className={`text-xs font-medium ${labelColor}`}>{label}</p>
      <p className="mt-1 font-mono text-xl font-semibold tracking-tight">
        {value}
      </p>
    </div>
  );
}
